import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { spawn } from "node:child_process";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "mcp-r-local", version: "0.6.0" });
const inputRoot = path.resolve(process.env.MCP_R_LOCAL_INPUT || path.join(os.homedir(), "mcp-r-local", "entrada"));
const outputRoot = path.resolve(process.env.MCP_R_LOCAL_OUTPUT || path.join(inputRoot, "..", "salidas"));
const rLibrary = path.resolve(process.env.MCP_R_LOCAL_R_LIBRARY || path.join(inputRoot, "..", "R-library"));
const rscriptCommand = process.env.RSCRIPT || "Rscript";
const packageRoot = path.resolve(inputRoot, "..");
const runtimeRoot = path.resolve(process.env.MCP_R_LOCAL_RUNTIME || path.join(packageRoot, "runtime"));
const rstudioRoot = path.join(runtimeRoot, "rstudio");
const rstudioRequestRoot = path.join(rstudioRoot, "requests");
const rstudioStateFile = path.join(rstudioRoot, "bridge-state.json");
const rstudioProject = path.join(packageRoot, "MCP-R-Local.Rproj");
const rstudioProfile = path.join(packageRoot, ".Rprofile.mcp-r-local");
const rstudioBridgeScript = path.join(packageRoot, "rstudio_bridge.R");
const cranCapabilityProfiles = Object.freeze({
  mcp: ["mcp", "rjags", "coda", "posterior", "loo", "bayesplot", "tidybayes", "MASS", "segmented"],
  mcptools: ["mcptools"]
});
const jagsDownloadUrl = "https://sourceforge.net/projects/mcmc-jags/files/JAGS/4.x/Windows/";


function csvRows(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (ch === '"' && quoted && next === '"') { cell += '"'; i++; continue; }
    if (ch === '"') { quoted = !quoted; continue; }
    if (ch === ',' && !quoted) { row.push(cell); cell = ""; continue; }
    if ((ch === '\n' || ch === '\r') && !quoted) {
      if (ch === '\r' && next === '\n') i++;
      row.push(cell); cell = "";
      if (row.some(x => x.length > 0)) rows.push(row);
      row = [];
      continue;
    }
    cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

function resolveWithin(root, value) {
  const base = path.resolve(root);
  const candidate = path.isAbsolute(value) ? path.resolve(value) : path.resolve(base, value);
  if (candidate !== base && !candidate.startsWith(base + path.sep)) {
    throw new Error("La ruta solicitada está fuera de la carpeta autorizada.");
  }
  return candidate;
}

function resolveInputFile(value) {
  return resolveWithin(inputRoot, value || "data.csv");
}

function resolveInputDirectory(value) {
  return resolveWithin(inputRoot, value || inputRoot);
}

async function sha256(file) {
  const data = await fs.readFile(file);
  return crypto.createHash("sha256").update(data).digest("hex");
}

function runProcess(command, args, options = {}) {
  const { cwd, env, timeoutMs =  tenMinutes } = options;
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      windowsHide: true,
      env: { ...process.env, ...(env || {}) }
    });
    let stdout = "", stderr = "";
    let finished = false;
    const timer = setTimeout(() => {
      if (finished) return;
      finished = true;
      child.kill();
      reject(new Error("El proceso superó el tiempo máximo permitido."));
    }, timeoutMs);
    child.stdout.on("data", chunk => { stdout += chunk; });
    child.stderr.on("data", chunk => { stderr += chunk; });
    child.on("error", error => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      reject(new Error("No se pudo iniciar el proceso: " + error.message));
    });
    child.on("close", (code, signal) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      if (code === 0) resolve({ stdout: stdout.trim(), stderr: stderr.trim() });
      else reject(new Error(stderr.trim() || ("El proceso terminó con código " + code + (signal ? " (" + signal + ")" : ""))));
    });
  });
}


const tenMinutes = 10 * 60 * 1000;

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runPowerShell(script, timeoutMs = 20 * 1000) {
  const command = process.platform === "win32" ? "powershell.exe" : "pwsh";
  return runProcess(command, ["-NoProfile", "-NonInteractive", "-Command", script], { timeoutMs });
}

function parseJsonArray(text) {
  if (!text || !text.trim()) return [];
  const value = JSON.parse(text);
  return Array.isArray(value) ? value : [value];
}

async function getRStudioProcessState() {
  if (process.platform !== "win32") {
    return { supported: false, any_running: false, visible: false, visible_pids: [], hidden_pids: [], rsession_pids: [], processes: [] };
  }
  const script = "$items = @(Get-Process -Name rstudio,rsession -ErrorAction SilentlyContinue | ForEach-Object { [pscustomobject]@{ id = $_.Id; name = $_.ProcessName; main_window_handle = [int64]$_.MainWindowHandle; responding = $_.Responding } }); $items | ConvertTo-Json -Compress";
  try {
    const result = await runPowerShell(script);
    const processes = parseJsonArray(result.stdout);
    const rstudio = processes.filter(item => String(item.name).toLowerCase() === "rstudio");
    const rsession = processes.filter(item => String(item.name).toLowerCase() === "rsession");
    const visible = rstudio.filter(item => Number(item.main_window_handle) > 0);
    const hidden = rstudio.filter(item => Number(item.main_window_handle) === 0);
    return {
      supported: true,
      any_running: processes.length > 0,
      visible: visible.length > 0,
      visible_pids: visible.map(item => Number(item.id)),
      hidden_pids: [...hidden, ...rsession].map(item => Number(item.id)),
      rsession_pids: rsession.map(item => Number(item.id)),
      processes
    };
  } catch (error) {
    return { supported: true, any_running: false, visible: false, visible_pids: [], hidden_pids: [], rsession_pids: [], processes: [], error: error.message };
  }
}

async function findRStudioExecutable() {
  const candidates = [];
  if (process.env.RSTUDIO) candidates.push(process.env.RSTUDIO);
  if (process.env.RSTUDIO_EXE) candidates.push(process.env.RSTUDIO_EXE);
  if (process.platform === "win32") {
    const programFiles = process.env.ProgramFiles || "C:\\Program Files";
    const programFilesX86 = process.env["ProgramFiles(x86)"] || "C:\\Program Files (x86)";
    const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local");
    candidates.push(
      path.join(programFiles, "RStudio", "bin", "rstudio.exe"),
      path.join(programFiles, "RStudio", "rstudio.exe"),
      path.join(programFilesX86, "RStudio", "bin", "rstudio.exe"),
      path.join(localAppData, "RStudio", "bin", "rstudio.exe")
    );
  }
  for (const candidate of candidates) {
    try { await fs.access(candidate); return candidate; } catch {}
  }
  return null;
}

async function readCodexConfiguration() {
  const configPath = path.join(os.homedir(), ".codex", "config.toml");
  try {
    const content = await fs.readFile(configPath, "utf8");
    return {
      path: configPath,
      exists: true,
      configured: content.includes("[mcp_servers.mcp-r-local]")
    };
  } catch {
    return { path: configPath, exists: false, configured: false };
  }
}

async function readRStudioBridgeState() {
  try {
    const stat = await fs.stat(rstudioStateFile);
    const state = JSON.parse(await fs.readFile(rstudioStateFile, "utf8"));
    const ageMs = Date.now() - stat.mtimeMs;
    return { ...state, active: ["ready", "command_received"].includes(state.status) && ageMs < 15000, age_ms: Math.round(ageMs) };
  } catch {
    return { active: false, status: "not_connected", path: rstudioStateFile };
  }
}

async function getRStudioHealth() {
  const processState = await getRStudioProcessState();
  const bridge = await readRStudioBridgeState();
  const visible = processState.visible;
  const bridgeActive = Boolean(visible && bridge.active);
  return {
    ok: true,
    stage: "health_check",
    server_name: "mcp-r-local",
    package_name: "mcp-r-local",
    package_root: packageRoot,
    rstudio: {
      executable: await findRStudioExecutable(),
      process_state: processState,
      bridge,
      visible,
      bridge_active: bridgeActive
    },
    integration_active: bridgeActive,
    next_action: bridgeActive
      ? "RStudio visible y conectado; puede ejecutarse analizar_rstudio."
      : processState.any_running
        ? "RStudio o una sesión R está abierta sin puente activo. Solicita confirmación antes de cerrarla y abrir una sesión administrada."
        : "RStudio no está abierto. Invoca rstudio_start_visible_session."
  };
}

async function stopRStudioProcesses(processState) {
  const pids = [...new Set([...processState.visible_pids, ...processState.hidden_pids])].filter(pid => Number.isInteger(pid) && pid > 0);
  const results = [];
  for (const pid of pids) {
    try {
      const result = await runProcess("taskkill.exe", ["/PID", String(pid), "/T", "/F"], { timeoutMs: 20 * 1000 });
      results.push({ pid, ok: true, stdout: result.stdout });
    } catch (error) {
      results.push({ pid, ok: false, error: error.message });
    }
  }
  await delay(1000);
  return { requested_pids: pids, results, process_state: await getRStudioProcessState() };
}

async function waitForBridge(timeoutMs = 90 * 1000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const health = await getRStudioHealth();
    if (health.rstudio.visible && health.rstudio.bridge_active) return health;
    await delay(500);
  }
  return getRStudioHealth();
}

function rString(value) {
  return JSON.stringify(String(value).replaceAll("\\", "/"));
}

function buildRStudioAnalysisCode({ code, inputFiles, stagedInput, analysisOutput, responseFile, logFile, marker, analysisId }) {
  const inputFilesR = inputFiles.map(file => rString(file)).join(", ");
  return [
    "options(warn=1)",
    "mcp_marker <- " + rString(marker),
    "input_dir <- " + rString(stagedInput),
    "output_dir <- " + rString(analysisOutput),
    "input_files <- c(" + inputFilesR + ")",
    "mcp_response_file <- " + rString(responseFile),
    "mcp_log_file <- " + rString(logFile),
    "dir.create(output_dir, recursive=TRUE, showWarnings=FALSE)",
    "mcp_result <- tryCatch({",
    "  if (file.exists(file.path(input_dir, 'data.csv'))) data <- read.csv(file.path(input_dir, 'data.csv'), check.names=FALSE)",
    code,
    "  list(ok=TRUE, error=NULL)",
    "}, error=function(e) list(ok=FALSE, error=conditionMessage(e)))",
    "mcp_history <- tryCatch(capture.output(utils::history(max.show=1000)), error=function(e) character())",
    "mcp_result$history_verified <- any(grepl(mcp_marker, mcp_history, fixed=TRUE))",
    "mcp_result$analysis_id <- " + rString(analysisId),
    "mcp_result$input_files <- input_files",
    "mcp_result$output_dir <- output_dir",
    "mcp_result$completed_at <- as.character(Sys.time())",
    "if (requireNamespace('jsonlite', quietly=TRUE)) jsonlite::write_json(mcp_result, mcp_response_file, auto_unbox=TRUE, pretty=TRUE)",
    "writeLines(capture.output(str(mcp_result)), mcp_log_file)"
  ].join("\n");
}

async function waitForJsonFile(file, timeoutMs = tenMinutes) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const stat = await fs.stat(file);
      if (stat.isFile() && stat.size > 0) return JSON.parse(await fs.readFile(file, "utf8"));
    } catch {}
    await delay(500);
  }
  throw new Error("RStudio no entregó respuesta antes del timeout. Revisa los logs y no repitas automáticamente la escritura.");
}

async function runRStudioAnalysis(code, inputFiles) {
  assertSafeAnalysisCode(code);
  await fs.mkdir(outputRoot, { recursive: true });
  await fs.mkdir(rLibrary, { recursive: true });
  await fs.mkdir(rstudioRequestRoot, { recursive: true });
  const analysisId = Date.now().toString(36) + "-" + crypto.randomBytes(4).toString("hex");
  const analysisOutput = path.join(outputRoot, analysisId);
  await fs.mkdir(analysisOutput, { recursive: true });
  const staged = await stageInputFiles(inputFiles);
  const responseFile = path.join(analysisOutput, "rstudio-response.json");
  const logFile = path.join(analysisOutput, "rstudio.log");
  const marker = "MCP_R_LOCAL_" + analysisId;
  const requestFile = path.join(rstudioRequestRoot, analysisId + ".json");
  const script = buildRStudioAnalysisCode({ code, inputFiles, stagedInput: staged.stagedInput, analysisOutput, responseFile, logFile, marker, analysisId });
  try {
    const health = await getRStudioHealth();
    if (!health.rstudio.visible || !health.rstudio.bridge_active) {
      throw new Error("RStudio no está visible o el puente no está activo. Ejecuta primero rstudio_health_check y rstudio_start_visible_session.");
    }
    await fs.writeFile(requestFile, JSON.stringify({ id: analysisId, marker, code: script }, null, 2), "utf8");
    const response = await waitForJsonFile(responseFile);
    for (const source of staged.sources) {
      if (await sha256(source.source) !== source.hash) throw new Error("La entrada original cambió durante el análisis: " + source.inputFile);
    }
    if (!response.history_verified) throw new Error("No se pudo verificar que el comando quedara en el historial de RStudio. El resultado queda en: " + analysisOutput);
    return { ...response, mode: "rstudio_visible", request_id: analysisId, output_dir: analysisOutput, original_integrity: "verified" };
  } finally {
    try { await fs.rm(requestFile, { force: true }); } catch {}
    await fs.rm(staged.workDir, { recursive: true, force: true });
  }
}

async function readCsv(inputFile = "data.csv") {
  const file = resolveInputFile(inputFile);
  const text = await fs.readFile(file, "utf8");
  const rows = csvRows(text);
  if (rows.length < 2) throw new Error("data.csv debe incluir encabezado y al menos una fila.");
  return { file, headers: rows[0], data: rows.slice(1) };
}

function asNumber(value) {
  const number = Number(String(value ?? "").replace(",", "."));
  return Number.isFinite(number) ? number : null;
}

async function listFiles(root, relative = "", result = []) {
  if (result.length >= 500) return result;
  const directory = path.join(root, relative);
  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (result.length >= 500) break;
    const childRelative = path.join(relative, entry.name);
    if (entry.isDirectory()) await listFiles(root, childRelative, result);
    else result.push(childRelative);
  }
  return result;
}

async function stageInputFiles(inputFiles) {
  const workDir = await fs.mkdtemp(path.join(os.tmpdir(), "mcp-r-local-analysis-"));
  const stagedInput = path.join(workDir, "input");
  await fs.mkdir(stagedInput, { recursive: true });
  const sources = [];
  try {
    for (const inputFile of inputFiles) {
      const source = resolveInputFile(inputFile);
      const stat = await fs.stat(source);
      if (!stat.isFile()) throw new Error("La entrada no es un archivo: " + inputFile);
      const relative = path.relative(inputRoot, source);
      const destination = path.join(stagedInput, relative);
      await fs.mkdir(path.dirname(destination), { recursive: true });
      await fs.copyFile(source, destination);
      try { await fs.chmod(destination, 0o444); } catch {}
      sources.push({ inputFile, source, hash: await sha256(source) });
    }
    return { workDir, stagedInput, sources };
  } catch (error) {
    await fs.rm(workDir, { recursive: true, force: true });
    throw error;
  }
}

function assertSafeAnalysisCode(code) {
  const forbidden = /\b(file\.remove|file\.rename|file\.copy|file\.create|unlink|system|system2|shell|setwd|download\.file|install\.packages|source|rstudioapi::restartSession|rstudioapi::sendToConsole|quit|q)\s*\(/i;
  if (forbidden.test(code)) {
    throw new Error("El código contiene una operación bloqueada. Usa instalar_paquetes_r para paquetes y escribe resultados únicamente en output_dir.");
  }
  if (/[A-Za-z]:[\\/]|\\\\/.test(code)) {
    throw new Error("El código no puede usar rutas absolutas. Usa input_dir, input_files y output_dir.");
  }
}

async function runAnalysis(code, inputFiles) {
  assertSafeAnalysisCode(code);
  await fs.mkdir(outputRoot, { recursive: true });
  await fs.mkdir(rLibrary, { recursive: true });
  const analysisId = Date.now().toString(36) + "-" + crypto.randomBytes(4).toString("hex");
  const analysisOutput = path.join(outputRoot, analysisId);
  const logFile = path.join(analysisOutput, "run.log");
  const manifestFile = path.join(analysisOutput, "manifest.json");
  await fs.mkdir(analysisOutput, { recursive: true });
  const staged = await stageInputFiles(inputFiles);
  const scriptFile = path.join(staged.workDir, "analysis.R");
  const wrapper = [
    "options(warn=1)",
    "input_dir <- Sys.getenv('MCP_ANALYSIS_INPUT_DIR')",
    "output_dir <- Sys.getenv('MCP_ANALYSIS_OUTPUT_DIR')",
    "input_files <- strsplit(Sys.getenv('MCP_ANALYSIS_INPUT_FILES'), '\\n', fixed=TRUE)[[1]]",
    "if (file.exists(file.path(input_dir, 'data.csv'))) data <- read.csv(file.path(input_dir, 'data.csv'), check.names=FALSE)",
    code
  ].join("\n");
  await fs.writeFile(scriptFile, wrapper, "utf8");
  try {
    let result;
    try {
      result = await runProcess(rscriptCommand, ["--vanilla", scriptFile], {
        cwd: staged.workDir,
        env: {
          R_LIBS_USER: rLibrary,
          MCP_R_LOCAL_INPUT: staged.stagedInput,
          MCP_R_LOCAL_OUTPUT: analysisOutput,
          MCP_R_LOCAL_R_LIBRARY: rLibrary,
          MCP_ANALYSIS_INPUT_DIR: staged.stagedInput,
          MCP_ANALYSIS_OUTPUT_DIR: analysisOutput,
          MCP_ANALYSIS_INPUT_FILES: inputFiles.join("\n")
        }
      });
      await fs.writeFile(logFile, "STDOUT\n" + result.stdout + "\n\nSTDERR\n" + result.stderr, "utf8");
    } catch (error) {
      await fs.writeFile(logFile, "ERROR\n" + error.message, "utf8");
      throw error;
    }
    for (const source of staged.sources) {
      if (await sha256(source.source) !== source.hash) {
        throw new Error("La entrada original cambió durante el análisis: " + source.inputFile);
      }
    }
    const manifest = {
      analysis_id: analysisId,
      mode: "headless_rscript",
      status: "completed",
      input_files: staged.sources.map(source => ({ file: source.inputFile, sha256: source.hash })),
      output_dir: analysisOutput,
      rscript: rscriptCommand,
      completed_at: new Date().toISOString()
    };
    await fs.writeFile(manifestFile, JSON.stringify(manifest, null, 2), "utf8");
    return {
      ...manifest,
      log_file: logFile,
      manifest_file: manifestFile,
      stdout: result.stdout,
      stderr: result.stderr,
      original_integrity: "verified"
    };
  } finally {
    await fs.rm(staged.workDir, { recursive: true, force: true });
  }
}

async function installRPackages(packages) {
  await fs.mkdir(rLibrary, { recursive: true });
  const script = "args <- commandArgs(trailingOnly=TRUE); dir.create(Sys.getenv('R_LIBS_USER'), recursive=TRUE, showWarnings=FALSE); install.packages(args, lib=Sys.getenv('R_LIBS_USER'), repos='https://cloud.r-project.org', dependencies=NA)";
  const result = await runProcess(rscriptCommand, ["--vanilla", "-e", script, ...packages], {
    env: { R_LIBS_USER: rLibrary, MCP_R_LOCAL_INPUT: "" },
    timeoutMs: 30 * 60 * 1000
  });
  return { library: rLibrary, packages, stdout: result.stdout, stderr: result.stderr };
}

async function checkRPackages(packages) {
  const script = "args <- commandArgs(trailingOnly=TRUE); ok <- vapply(args, function(pkg) tryCatch(requireNamespace(pkg, quietly=TRUE), error=function(e) FALSE), logical(1)); cat(paste(paste(args, as.character(ok), sep='='), collapse='|'))";
  try {
    const result = await runProcess(rscriptCommand, ["--vanilla", "-e", script, ...packages], {
      env: { R_LIBS_USER: rLibrary },
      timeoutMs: 30 * 1000
    });
    const installed = {};
    for (const item of result.stdout.split("|").filter(Boolean)) {
      const separator = item.lastIndexOf("=");
      if (separator > 0) installed[item.slice(0, separator)] = item.slice(separator + 1) === "TRUE";
    }
    const missing = packages.filter(pkg => installed[pkg] !== true);
    return { ok: missing.length === 0, packages, installed, missing, error: null };
  } catch (error) {
    return { ok: false, packages, installed: {}, missing: [...packages], error: error.message };
  }
}

async function detectJags() {
  const candidates = [];
  if (process.env.JAGS_HOME) candidates.push(process.env.JAGS_HOME);
  if (process.platform === "win32") {
    candidates.push(
      "C:\\Program Files\\JAGS\\JAGS-4.3.2",
      "C:\\Program Files\\JAGS\\JAGS-4.3.1",
      "C:\\Program Files\\JAGS\\JAGS-5.0.2",
      "C:\\Program Files (x86)\\JAGS\\JAGS-4.3.1"
    );
  }
  const executableNames = [
    ["bin", "jags-terminal.exe"],
    ["bin", "x64", "jags-terminal.exe"],
    ["bin", "jags.exe"],
    ["bin", "x64", "jags.exe"]
  ];
  for (const candidate of candidates.filter(Boolean)) {
    for (const parts of executableNames) {
      const executable = path.join(candidate, ...parts);
      try {
        await fs.access(executable);
        return { available: true, home: candidate, executable };
      } catch {}
    }
  }
  if (process.platform !== "win32") {
    try {
      const result = await runProcess("which", ["jags"], { timeoutMs: 10 * 1000 });
      if (result.stdout.trim()) return { available: true, home: null, executable: result.stdout.trim() };
    } catch {}
  }
  return { available: false, home: process.env.JAGS_HOME || null, executable: null };
}

async function getCranCapabilitiesHealth() {
  const jags = await detectJags();
  const mcpPackages = await checkRPackages(cranCapabilityProfiles.mcp);
  const mcptoolsPackages = await checkRPackages(cranCapabilityProfiles.mcptools);
  const mcpReady = jags.available && mcpPackages.ok;
  const mcptoolsReady = mcptoolsPackages.ok;
  return {
    checked_at: new Date().toISOString(),
    profiles: {
      cran_mcp_change_points: {
        ready: mcpReady,
        packages: mcpPackages,
        system_requirements: { jags: jags, required: true },
        next_action: mcpReady
          ? "La capacidad CRAN mcp está lista."
          : "Instala JAGS y después usa mcp_r_local_install_cran_capabilities con profile=mcp y confirm=true."
      },
      cran_mcptools: {
        ready: mcptoolsReady,
        packages: mcptoolsPackages,
        system_requirements: { required: false },
        next_action: mcptoolsReady
          ? "La integración R de mcptools está disponible."
          : "Usa mcp_r_local_install_cran_capabilities con profile=mcptools y confirm=true si necesitas servidores MCP escritos en R."
      }
    },
    jags_download_url: jagsDownloadUrl
  };
}

async function runRCheck(inputDir) {
  const file = path.join(resolveInputDirectory(inputDir), "data.csv");
  const script = "args <- commandArgs(trailingOnly=TRUE); x <- read.csv(args[1], check.names=FALSE); v <- suppressWarnings(as.numeric(x[[1]])); v <- v[!is.na(v)]; cat(paste0('R_VERSION=', as.character(getRversion()), '\\nROWS=', nrow(x), '\\nSUM=', sum(v), '\\nMEDIAN=', median(v), '\\n'))";
  const result = await runProcess(rscriptCommand, ["--vanilla", "-e", script, file], {
    env: { R_LIBS_USER: rLibrary }
  });
  return result.stdout;
}



function parseVersion(value) {
  const match = String(value || "").match(/(\\d+(?:\\.\\d+){1,3})/);
  if (!match) return null;
  return match[1].split(".").map(part => Number(part));
}

function compareVersions(left, right) {
  const a = parseVersion(left), b = parseVersion(right);
  if (!a || !b) return null;
  const length = Math.max(a.length, b.length);
  for (let i = 0; i < length; i++) {
    const av = a[i] || 0, bv = b[i] || 0;
    if (av !== bv) return av < bv ? -1 : 1;
  }
  return 0;
}

async function fetchOfficialText(url, headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "mcp-r-local/0.6.0", ...headers },
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.text();
  } finally {
    clearTimeout(timer);
  }
}

async function getOfficialStableVersions() {
  const checks = await Promise.allSettled([
    fetchOfficialText("https://cran.r-project.org/bin/windows/base/VERSION").then(text => {
      const match = text.match(/R-(\\d+(?:\\.\\d+){1,3})/i);
      if (!match) throw new Error("CRAN no devolvió una versión reconocible.");
      return match[1];
    }),
    fetchOfficialText("https://docs.posit.co/ide/user/download.html").then(text => {
      const match = text.match(/Installers\\s+for\\s+RStudio\\s+(\\d+(?:\\.\\d+){1,3})/i);
      if (!match) throw new Error("La página de Posit no devolvió una versión estable reconocible.");
      return match[1];
    }),
    fetchOfficialText("https://api.github.com/repos/quarto-dev/quarto-cli/releases/latest", {
      Accept: "application/vnd.github+json"
    }).then(text => {
      const release = JSON.parse(text);
      const match = String(release.tag_name || "").match(/v?(\\d+(?:\\.\\d+){1,3})/);
      if (!match || release.prerelease) throw new Error("La API de Quarto no devolvió una versión estable.");
      return match[1];
    }),
    fetchOfficialText("https://julialang-s3.julialang.org/bin/versions.json").then(text => {
      const versions = JSON.parse(text);
      const stable = Object.entries(versions)
        .filter(([version, info]) => info?.stable === true && parseVersion(version))
        .map(([version]) => version)
        .sort((a, b) => compareVersions(a, b));
      if (!stable.length) throw new Error("Julia no devolvió versiones estables.");
      return stable.at(-1);
    })
  ]);
  return [
    { product: "R", url: "https://cran.r-project.org/bin/windows/base/VERSION", result: checks[0] },
    { product: "RStudio Desktop", url: "https://docs.posit.co/ide/user/download.html", result: checks[1] },
    { product: "Quarto", url: "https://github.com/quarto-dev/quarto-cli/releases/latest", result: checks[2] },
    { product: "Julia", url: "https://julialang.org/downloads/", result: checks[3] }
  ];
}

async function getInstalledRStudioVersion() {
  if (process.platform !== "win32") return { version: null, path: null, note: "La detección de RStudio Desktop se implementó para Windows." };
  const script = [
    "$ErrorActionPreference='SilentlyContinue'",
    "$candidates=@()",
    "if($env:ProgramFiles){$candidates+=Join-Path $env:ProgramFiles 'RStudio\\bin\\rstudio.exe';$candidates+=Join-Path $env:ProgramFiles 'RStudio\\rstudio.exe'}",
    "if($env:LOCALAPPDATA){$candidates+=Join-Path $env:LOCALAPPDATA 'Programs\\RStudio\\bin\\rstudio.exe'}",
    "$keys=@('HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*','HKLM:\\SOFTWARE\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*','HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*')",
    "$apps=foreach($key in $keys){Get-ItemProperty $key | Where-Object {$_.DisplayName -match '^RStudio'}}",
    "foreach($app in $apps){if($app.InstallLocation){$candidates+=Join-Path $app.InstallLocation 'bin\\rstudio.exe';$candidates+=Join-Path $app.InstallLocation 'rstudio.exe'}}",
    "$exe=$candidates | Where-Object {$_ -and (Test-Path -LiteralPath $_ -PathType Leaf)} | Select-Object -First 1",
    "if($exe){$item=Get-Item -LiteralPath $exe;[pscustomobject]@{version=$item.VersionInfo.ProductVersion;path=$item.FullName}|ConvertTo-Json -Compress}else{[pscustomobject]@{version=$null;path=$null}|ConvertTo-Json -Compress}"
  ].join("; ");
  try {
    const result = await runPowerShell(script, 20000);
    const parsed = JSON.parse(result.stdout);
    const match = String(parsed.version || "").match(/(\\d+(?:\\.\\d+){1,3})/);
    return { version: match?.[1] || null, path: parsed.path || null, note: match ? null : "No se pudo leer la versión del ejecutable." };
  } catch (error) {
    return { version: null, path: null, note: error.message };
  }
}

async function getCliVersion(command, args, pattern) {
  try {
    const result = await runProcess(command, args, { timeoutMs: 15000 });
    const output = [result.stdout, result.stderr].filter(Boolean).join("\\n");
    const match = output.match(pattern);
    return { version: match?.[1] || null, output: output || null, path: command };
  } catch (error) {
    return { version: null, output: null, path: command, note: error.message };
  }
}

async function getEnvironmentVersionReport() {
  const [r, rstudio, quarto, julia, official] = await Promise.all([
    getCliVersion(rscriptCommand, ["--version"], /version\\s+(\\d+(?:\\.\\d+){1,3})/i),
    getInstalledRStudioVersion(),
    getCliVersion("quarto", ["--version"], /(?:Quarto\\s+)?(\\d+\\.\\d+\\.\\d+)/i),
    getCliVersion("julia", ["--version"], /version\\s+(\\d+(?:\\.\\d+){1,3})/i),
    getOfficialStableVersions()
  ]);
  const installed = { R: r, "RStudio Desktop": rstudio, Quarto: quarto, Julia: julia };
  const rows = official.map(item => {
    const current = installed[item.product];
    const latest = item.result.status === "fulfilled" ? item.result.value : null;
    const comparison = current.version && latest ? compareVersions(current.version, latest) : null;
    return {
      product: item.product,
      installed_version: current.version || null,
      installed_path: current.path || null,
      stable_official_version: latest,
      update_available: comparison === null ? null : comparison < 0,
      official_source: item.url,
      check_error: item.result.status === "rejected" ? item.result.reason?.message || String(item.result.reason) : current.note || null,
      installed_note: current.note || current.output || null
    };
  });
  return {
    ok: true,
    stage: "environment_health_check",
    server_name: "mcp-r-local",
    checked_at: new Date().toISOString(),
    complete: rows.every(row => row.stable_official_version !== null),
    products: rows,
    next_action: rows.every(row => row.stable_official_version !== null)
      ? "Las versiones oficiales estables se consultaron. Este diagnóstico no instala ni actualiza programas."
      : "No fue posible consultar todas las fuentes oficiales. Revisa check_error y vuelve a intentarlo más tarde."
  };
}

server.tool("mcp_r_local_health_check", "Diagnóstico de instalación, runtime y conexión con RStudio. No modifica datos ni inicia procesos.", {}, async () => {
  try {
    await fs.mkdir(runtimeRoot, { recursive: true });
    const rVersion = await runProcess(rscriptCommand, ["--version"], { timeoutMs: 20 * 1000 }).catch(error => ({ stdout: "", stderr: error.message }));
    const rstudio = await getRStudioHealth();
    const cran_capabilities = await getCranCapabilitiesHealth();
    const codex = await readCodexConfiguration();
    const installationOk = await Promise.all([
      fs.access(path.join(packageRoot, "server.js")),
      fs.access(path.join(packageRoot, "package.json")),
      fs.access(inputRoot),
      fs.access(outputRoot),
      fs.access(rLibrary)
    ]).then(() => true).catch(() => false);
    return { content: [{ type: "text", text: JSON.stringify({
      ok: true,
      stage: "health_check",
      server_name: "mcp-r-local",
      package_name: "mcp-r-local",
      release: "0.6.0",
      package_root: packageRoot,
      server_module: path.join(packageRoot, "server.js"),
      rscript: rscriptCommand,
      r_version: (rVersion.stdout || rVersion.stderr || "").trim(),
      installation_ok: installationOk,
      configured: codex.configured,
      codex_configuration: codex,
      runtime_ready: true,
      integration_active: rstudio.integration_active,
      rstudio: rstudio.rstudio,
      next_action: rstudio.next_action,
      cran_capabilities
    }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "health_check", message: error.message, next_action: "Revisa doctor.ps1 -CheckOnly." }, null, 2) }] };
  }
});


server.tool("r_environment_health_check", "Muestra las versiones instaladas y estables oficiales de R, RStudio Desktop, Quarto y Julia, e indica si hay actualizaciones disponibles. Solo consulta; no instala ni actualiza programas.", {}, async () => {
  try {
    return { content: [{ type: "text", text: JSON.stringify(await getEnvironmentVersionReport(), null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "environment_health_check", server_name: "mcp-r-local", message: error.message, next_action: "Revisa conexión a Internet y vuelve a ejecutar r_environment_health_check." }, null, 2) }] };
  }
});

server.tool("mcp_r_local_cran_health_check", "Comprueba la disponibilidad de los paquetes CRAN mcp y mcptools, sus dependencias y JAGS. No instala ni modifica nada.", {}, async () => {
  try {
    return { content: [{ type: "text", text: JSON.stringify({
      ok: true,
      stage: "cran_capabilities_health_check",
      ...await getCranCapabilitiesHealth()
    }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "cran_capabilities_health_check", message: error.message, next_action: "Revisa Rscript y doctor.ps1 -CheckOnly." }, null, 2) }] };
  }
});

server.tool("mcp_r_local_install_cran_capabilities", "Prepara paquetes CRAN avanzados en la biblioteca privada del MCP. Requiere confirmación; JAGS debe instalarse aparte.", {
  profile: z.enum(["mcp", "mcptools", "all"]).default("all").describe("Perfil: mcp para puntos de cambio, mcptools para MCP escrito en R o all para ambos."),
  confirm: z.boolean().default(false).describe("Debe ser true después de revisar paquetes, biblioteca y requisitos.")
}, async ({ profile, confirm }) => {
  const profiles = profile === "all" ? ["mcp", "mcptools"] : [profile];
  const packages = [...new Set(profiles.flatMap(name => cranCapabilityProfiles[name]))];
  const requiresJags = profiles.includes("mcp");
  const jags = await detectJags();
  if (!confirm) {
    return { content: [{ type: "text", text: JSON.stringify({
      ok: false,
      stage: "confirmation_required",
      requires_confirmation: true,
      profile,
      packages,
      library: rLibrary,
      system_requirements: requiresJags ? { jags_required: true, jags_available: jags.available, download_url: jagsDownloadUrl } : { jags_required: false },
      consequence: "Se instalarán los paquetes en la biblioteca privada R-library. No se modificarán datos originales ni la biblioteca global de R.",
      next_action: "Revisa la lista y vuelve a invocar con confirm=true."
    }, null, 2) }] };
  }
  if (requiresJags && !jags.available) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({
      ok: false,
      stage: "jags_required",
      profile,
      packages,
      jags,
      download_url: jagsDownloadUrl,
      message: "JAGS no está disponible. No se instalaron paquetes.",
      next_action: "Instala JAGS desde la URL oficial, reinicia Codex si fue necesario y vuelve a ejecutar mcp_r_local_cran_health_check."
    }, null, 2) }] };
  }
  try {
    const installation = await installRPackages(packages);
    const health = await getCranCapabilitiesHealth();
    return { content: [{ type: "text", text: JSON.stringify({
      ok: true,
      stage: "cran_capabilities_installed",
      profile,
      installation,
      health,
      next_action: "Usa mcp_r_local_cran_health_check y después analiza_rstudio para una prueba visible."
    }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({
      ok: false,
      stage: "cran_capabilities_install",
      profile,
      packages,
      library: rLibrary,
      message: error.message,
      next_action: "Revisa JAGS, R-library y el log completo antes de reintentar."
    }, null, 2) }] };
  }
});

server.tool("mcp_r_local_capabilities", "Devuelve las capacidades analíticas y los paquetes base disponibles para el agente.", {}, async () => {
  try {
    const file = path.join(packageRoot, "paquetes-base-r.txt");
    const lines = (await fs.readFile(file, "utf8")).split(/\r?\n/);
    const categories = {};
    let category = "Otros";
    for (const line of lines) {
      const value = line.trim();
      if (!value) continue;
      if (value.startsWith("#")) {
        category = value.replace(/^#+\s*/, "");
        categories[category] ||= [];
      } else {
        categories[category] ||= [];
        categories[category].push(value);
      }
    }
    return { content: [{ type: "text", text: JSON.stringify({
      ok: true,
      server_name: "mcp-r-local",
      release: "0.6.0",
      modes: ["headless_rscript", "rstudio_visible"],
      capabilities: ["descriptive", "inferential", "regression", "distributions", "correlations", "doe", "visualization", "dashboards", "reports", "change_points", "r_mcp_integration"],
      cran_capabilities: await getCranCapabilitiesHealth(),
      package_categories: categories
    }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "capabilities", message: error.message, next_action: "Reinstala el paquete desde GitHub." }, null, 2) }] };
  }
});

server.tool("rstudio_health_check", "Detecta RStudio Desktop visible, sesiones ocultas y estado del puente administrado. Nunca cierra procesos.", {}, async () => {
  try {
    return { content: [{ type: "text", text: JSON.stringify(await getRStudioHealth(), null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "rstudio_health_check", message: error.message, next_action: "Revisa la instalación de RStudio Desktop." }, null, 2) }] };
  }
});

server.tool("rstudio_start_visible_session", "Abre una sesión administrada y visible de RStudio. Si detecta una sesión existente sin puente, primero devuelve una solicitud de confirmación; nunca cierra una sesión silenciosamente.", {
  confirm: z.boolean().default(false).describe("Usa true solo después de confirmar que se puede cerrar la sesión detectada.")
}, async ({ confirm }) => {
  try {
    const current = await getRStudioHealth();
    if (current.rstudio.visible && current.rstudio.bridge_active) {
      return { content: [{ type: "text", text: JSON.stringify({ ok: true, stage: "ready", already_ready: true, next_action: "Usa analizar_rstudio." }, null, 2) }] };
    }
    if (current.rstudio.process_state.any_running && !confirm) {
      return { content: [{ type: "text", text: JSON.stringify({
        ok: false,
        stage: "confirmation_required",
        requires_confirmation: true,
        process_state: current.rstudio.process_state,
        message: "Se detectó RStudio o una sesión R abierta sin el puente administrado.",
        consequence: "Se cerrarán los procesos detectados y se abrirá una sesión administrada nueva. Guarda cualquier trabajo antes de confirmar.",
        next_action: "Vuelve a invocar rstudio_start_visible_session con confirm=true después de confirmar."
      }, null, 2) }] };
    }
    const executable = await findRStudioExecutable();
    if (!executable) {
      return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "locate_rstudio", message: "No se encontró RStudio Desktop.", next_action: "Instala RStudio Desktop o define RSTUDIO_EXE." }, null, 2) }] };
    }
    let closed = null;
    if (current.rstudio.process_state.any_running && confirm) {
      closed = await stopRStudioProcesses(current.rstudio.process_state);
    }
    await fs.mkdir(rstudioRequestRoot, { recursive: true });
    const env = {
      ...process.env,
      MCP_R_LOCAL_BRIDGE_DIR: rstudioRoot,
      MCP_R_LOCAL_BRIDGE_SCRIPT: rstudioBridgeScript,
      R_PROFILE_USER: rstudioProfile,
      R_LIBS_USER: rLibrary
    };
    const child = spawn(executable, [rstudioProject], { detached: true, windowsHide: false, stdio: "ignore", env });
    child.unref();
    const ready = await waitForBridge();
    return { content: [{ type: "text", text: JSON.stringify({
      ok: ready.rstudio.bridge_active,
      stage: ready.rstudio.bridge_active ? "ready" : "start_timeout",
      closed,
      process_state: ready.rstudio.process_state,
      bridge: ready.rstudio.bridge,
      next_action: ready.rstudio.bridge_active
        ? "RStudio está listo; usa analizar_rstudio."
        : "RStudio se abrió, pero el puente no respondió. Revisa el log y no repitas automáticamente."
    }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "start_rstudio", message: error.message, next_action: "Ejecuta rstudio_health_check y revisa el estado antes de reintentar." }, null, 2) }] };
  }
});

server.tool("rstudio_reset_stale_session", "Cierra solo procesos ocultos de RStudio/R que el diagnóstico considere huérfanos. Nunca cierra una ventana visible.", {
  confirm: z.boolean().default(false).describe("Debe ser true después de revisar los PID informados por rstudio_health_check.")
}, async ({ confirm }) => {
  try {
    const health = await getRStudioHealth();
    if (health.rstudio.process_state.visible) {
      return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "reset_blocked", message: "Existe una ventana visible; usa rstudio_start_visible_session y confirma explícitamente si deseas reemplazarla.", next_action: "No se cerró ningún proceso." }, null, 2) }] };
    }
    if (!health.rstudio.process_state.any_running) {
      return { content: [{ type: "text", text: JSON.stringify({ ok: true, stage: "reset_not_needed", message: "No se detectaron procesos ocultos de RStudio.", next_action: "Usa rstudio_start_visible_session." }, null, 2) }] };
    }
    if (!confirm) {
      return { content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "confirmation_required", requires_confirmation: true, process_state: health.rstudio.process_state, next_action: "Vuelve a llamar con confirm=true después de confirmar." }, null, 2) }] };
    }
    return { content: [{ type: "text", text: JSON.stringify({ ok: true, stage: "reset", reset: await stopRStudioProcesses(health.rstudio.process_state), next_action: "Usa rstudio_start_visible_session." }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "reset", message: error.message, next_action: "No reintentes hasta revisar el estado." }, null, 2) }] };
  }
});

server.tool("analizar_rstudio", "Ejecuta R mediante la consola visible de RStudio, usando copias temporales, y verifica el historial de la consola y la integridad del original.", {
  code: z.string().min(1).max(100000).describe("Código R del análisis. Usa input_dir, input_files, data y output_dir; no uses rutas absolutas ni operaciones del sistema."),
  input_files: z.array(z.string().min(1)).max(50).default(["data.csv"]).describe("Archivos relativos dentro de la entrada configurada.")
}, async ({ code, input_files }) => {
  try {
    const result = await runRStudioAnalysis(code, input_files);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "analizar_rstudio", message: error.message, next_action: "Revisa rstudio_health_check, la carpeta de salida y los logs antes de reintentar." }, null, 2) }] };
  }
});


server.tool("mcp_r_local_update_status", "Consulta el estado y el registro de la última actualización de mcp-r-local sin modificar archivos.", {}, async () => {
  try {
    const statePath = path.join(runtimeRoot, "update-state.json");
    let state;
    try {
      const stateText = await fs.readFile(statePath, "utf8");
      state = JSON.parse(stateText.charCodeAt(0) === 0xfeff ? stateText.slice(1) : stateText);
    } catch (error) {
      if (error.code === "ENOENT") {
        return { content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "not_started", complete: false, message: "No hay una actualización registrada." }, null, 2) }] };
      }
      throw error;
    }
    let logTail = null;
    let logError = null;
    if (typeof state.log_file === "string") {
      const logPath = path.resolve(state.log_file);
      if (logPath !== runtimeRoot && !logPath.startsWith(runtimeRoot + path.sep)) {
        logError = "La ruta de registro está fuera de runtime.";
      } else {
        try {
          const contents = await fs.readFile(logPath, "utf8");
          logTail = contents.split(/\r?\n/).slice(-60).join("\n");
        } catch (error) {
          logError = error.message;
        }
      }
    }
    let backupPathExists = false;
    if (typeof state.backup_root === "string") {
      try { backupPathExists = (await fs.stat(state.backup_root)).isDirectory(); } catch {}
    }
    let logPathExists = false;
    if (typeof state.log_file === "string") {
      try { logPathExists = (await fs.stat(state.log_file)).isFile(); } catch {}
    }
    const finalStage = state.stage === "mcp_reload_required";
    const complete = state.ok === true && finalStage && state.backup_verified === true &&
      Number(state.backup_file_count) > 0 && backupPathExists && logPathExists;
    const failed = state.ok === false || state.stage === "failed" || state.stage === "updater_launch_failed" ||
      (finalStage && !complete);
    return { content: [{ type: "text", text: JSON.stringify({
      ...state,
      complete,
      failed,
      backup_path_exists: backupPathExists,
      log_path_exists: logPathExists,
      log_tail: logTail,
      log_error: logError,
      next_action: complete
        ? "Actualización, respaldo y registro verificados. Recarga el servidor mcp-r-local; reinicia RStudio solo si rstudio_was_running=true."
        : failed
          ? "No declares la actualización completada. Conserva el respaldo y el registro; revisa el error o el archivo faltante antes de reintentar."
          : "La actualización sigue en curso o aún no llegó al estado final. Vuelve a consultar mcp_r_local_update_status; no repitas la actualización."
    }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "status_check_failed", message: error.message }, null, 2) }] };
  }
});

server.tool("mcp_r_local_update_from_github", "Actualiza este MCP desde GitHub usando un bootstrap que descarga y verifica primero el actualizador más reciente. Requiere confirmación explícita.", {
  repository_url: z.string().url().default("https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git"),
  backup_path: z.string().optional().describe("Ruta exacta del respaldo mostrada por la llamada de confirmación previa."),
  confirm: z.boolean().default(false).describe("Debe ser true después de confirmar la instalación y la ruta exacta del respaldo.")
}, async ({ repository_url, backup_path, confirm }) => {
  const allowed = [
    "https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git",
    "https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia.git"
  ];
  const normalized = repository_url.replace(/\/$/, "");
  if (!allowed.includes(normalized)) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "validation", message: "Repositorio no autorizado.", allowed_repositories: allowed, next_action: "Usa el repositorio autorizado." }, null, 2) }] };
  }
  const stampDigits = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  const previewBackup = packageRoot + "-backup-" + stampDigits.slice(0, 8) + "-" + stampDigits.slice(8, 14);
  if (!confirm) {
    return { content: [{ type: "text", text: JSON.stringify({
      ok: false,
      stage: "confirmation_required",
      requires_confirmation: true,
      repository: normalized,
      target_root: packageRoot,
      backup_root: previewBackup,
      consequence: "Se descargará el actualizador más reciente fuera de la instalación, verificará que coincide con GitHub, creará y comprobará el respaldo, instalará dependencias Node y solo los paquetes R base faltantes, y ejecutará los diagnósticos. Los perfiles CRAN opcionales mcp/rjags y mcptools se informarán por separado.",
      next_action: "Tras confirmar instalación y respaldo, vuelve a invocar mcp_r_local_update_from_github con confirm=true y backup_path igual a la ruta mostrada."
    }, null, 2) }] };
  }
  if (!backup_path) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({
      ok: false, stage: "backup_path_required", requires_confirmation: true,
      target_root: packageRoot, backup_root: previewBackup,
      next_action: "Informa esta ruta exacta y solicita confirmación; después pasa backup_path y confirm=true."
    }, null, 2) }] };
  }
  const candidateBackup = path.resolve(backup_path);
  const expectedBackupPrefix = packageRoot + "-backup-";
  if (path.dirname(candidateBackup) !== path.dirname(packageRoot) || !path.basename(candidateBackup).startsWith(path.basename(expectedBackupPrefix))) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "backup_path_invalid", target_root: packageRoot, backup_path: candidateBackup }, null, 2) }] };
  }
  try {
    try {
      await fs.access(candidateBackup);
      throw new Error("El respaldo indicado ya existe; no se sobrescribirá.");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    const bootstrap = path.join(packageRoot, "actualizar-desde-github.ps1");
    await fs.access(bootstrap);
    await fs.mkdir(runtimeRoot, { recursive: true });
    await fs.writeFile(path.join(runtimeRoot, "update-state.json"), JSON.stringify({
      ok: true,
      stage: "launching",
      repository: normalized,
      target_root: packageRoot,
      backup_root: candidateBackup,
      backup_verified: false,
      log_file: null,
      updated_at: new Date().toISOString()
    }, null, 2), "utf8");
    const args = [
      "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", bootstrap,
      "-RepositoryUrl", normalized,
      "-TargetRoot", packageRoot,
      "-BackupRoot", candidateBackup
    ];
    const child = spawn("powershell.exe", args, {
      cwd: packageRoot,
      detached: true,
      windowsHide: false,
      stdio: "ignore"
    });
    child.unref();
    child.once("error", async error => {
      try {
        await fs.mkdir(runtimeRoot, { recursive: true });
        await fs.writeFile(path.join(runtimeRoot, "update-state.json"), JSON.stringify({
          ok: false,
          stage: "updater_launch_failed",
          message: error.message,
          repository: normalized,
          target_root: packageRoot,
          updated_at: new Date().toISOString()
        }, null, 2), "utf8");
      } catch {}
    });
    return { content: [{ type: "text", text: JSON.stringify({
      ok: true,
      started: true,
      stage: "update_started",
      repository: normalized,
      target_root: packageRoot,
      updater_pid: child.pid || null,
      state_file: path.join(runtimeRoot, "update-state.json"),
      backup_root: candidateBackup,
      window_visibility: "El bootstrap descarga el actualizador actual y solicita una ventana PowerShell visible (windowsHide=false); si no aparece, verifica el estado y el registro.",
      message: "El bootstrap inició la descarga del actualizador; esto no significa que la actualización haya terminado. Consulta mcp_r_local_update_status hasta complete=true o failed=true. No repitas la operación. Si complete=true, recarga mcp-r-local y reinicia RStudio solo si rstudio_was_running=true."
    }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "updater_launch", message: error.message, next_action: "Conserva la instalación actual y revisa la disponibilidad de PowerShell." }, null, 2) }] };
  }
});

server.tool("mcp_r_local_recover", "Recupera el MCP desde un respaldo creado por actualizar.ps1. Requiere confirmación explícita.", {
  backup_path: z.string().min(1),
  confirm: z.boolean().default(false).describe("Debe ser true después de revisar la ruta del respaldo.")
}, async ({ backup_path, confirm }) => {
  const candidate = path.resolve(backup_path);
  const expectedParent = path.dirname(packageRoot);
  if (path.dirname(candidate) !== expectedParent || !path.basename(candidate).startsWith("mcp-r-local-backup-")) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "validation", message: "La ruta del respaldo no está junto a la instalación o no tiene el nombre esperado.", next_action: "Usa la ruta exacta informada por la actualización." }, null, 2) }] };
  }
  if (!confirm) {
    return { content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "confirmation_required", requires_confirmation: true, backup_path: candidate, consequence: "Se reemplazará la instalación actual por el respaldo y se conservará una copia del estado actual.", next_action: "Vuelve a invocar mcp_r_local_recover con confirm=true después de confirmar." }, null, 2) }] };
  }
  try {
    const script = path.join(packageRoot, "recuperar.ps1");
    const result = await runProcess("powershell.exe", [
      "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", script,
      "-TargetRoot", packageRoot,
      "-BackupRoot", candidate,
      "-ConfirmRecovery"
    ], { timeoutMs: 10 * 60 * 1000 });
    return { content: [{ type: "text", text: JSON.stringify({ ok: true, stage: "recovered", stdout: result.stdout, stderr: result.stderr, next_action: "Recarga el servidor mcp-r-local desde Codex y ejecuta mcp_r_local_health_check; reinicia Codex completo solo si no hay una opción para recargar el servidor." }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: JSON.stringify({ ok: false, stage: "recover", message: error.message, next_action: "No repitas la recuperación; revisa los respaldos manualmente." }, null, 2) }] };
  }
});

server.tool("listar_entradas", "Lista los archivos disponibles en la carpeta de entrada configurada. Úsala antes de elegir archivos para analizar.", {}, async () => {
  try {
    const files = await listFiles(inputRoot);
    return { content: [{ type: "text", text: JSON.stringify({ input_root: inputRoot, files }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: "No fue posible listar entradas: " + error.message }] };
  }
});

server.tool("inspeccionar_csv", "Inspecciona columnas, tipos aproximados, faltantes y una muestra de un CSV sin modificarlo.", {
  input_file: z.string().optional().describe("Ruta relativa dentro de la carpeta de entrada. Por defecto data.csv.")
}, async ({ input_file }) => {
  try {
    const csv = await readCsv(input_file || "data.csv");
    const columns = csv.headers.map((header, index) => {
      const values = csv.data.map(row => row[index] ?? "");
      const nonEmpty = values.filter(value => String(value).trim() !== "");
      const numeric = nonEmpty.filter(value => asNumber(value) !== null);
      return {
        name: header,
        rows: values.length,
        missing: values.length - nonEmpty.length,
        type: nonEmpty.length > 0 && numeric.length === nonEmpty.length ? "numeric" : "text"
      };
    });
    return { content: [{ type: "text", text: JSON.stringify({ file: csv.file, rows: csv.data.length, columns, preview: csv.data.slice(0, 5) }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: "No fue posible inspeccionar el CSV: " + error.message }] };
  }
});

server.tool("resumen_csv", "Para el agente: úsala para obtener una suma y mediana reproducibles de la primera columna numérica. Lee un CSV autorizado sin modificarlo.", {
  input_dir: z.string().optional().describe("Carpeta relativa dentro de la entrada configurada. Si se omite, usa la entrada configurada.")
}, async ({ input_dir }) => {
  try {
    const csv = await readCsv(path.join(input_dir || "", "data.csv"));
    const numeric = csv.data.map(row => asNumber(row[0])).filter(value => value !== null).sort((a, b) => a - b);
    if (numeric.length === 0) throw new Error("La primera columna no contiene valores numéricos.");
    const median = numeric.length % 2 ? numeric[(numeric.length - 1) / 2] : (numeric[numeric.length / 2 - 1] + numeric[numeric.length / 2]) / 2;
    return { content: [{ type: "text", text: JSON.stringify({ file: csv.file, rows: csv.data.length, headers: csv.headers, numeric_column: csv.headers[0], sum: numeric.reduce((a, b) => a + b, 0), median }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: "No fue posible resumir el CSV: " + error.message }] };
  }
});

server.tool("prueba_r", "Comprobación de salud: ejecuta Rscript sobre data.csv y devuelve versión, filas, suma y mediana. No sustituye un análisis.", {
  input_dir: z.string().optional().describe("Carpeta relativa dentro de la entrada configurada. Si se omite, usa la entrada configurada.")
}, async ({ input_dir }) => {
  try {
    return { content: [{ type: "text", text: await runRCheck(input_dir || "") }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: "La prueba de R falló: " + error.message }] };
  }
});

server.tool("instalar_paquetes_r", "Instala paquetes CRAN de forma persistente en la biblioteca privada del MCP. No modifica datos de entrada ni la instalación global de R.", {
  packages: z.array(z.string().regex(/^[A-Za-z][A-Za-z0-9.]*$/)).min(1).max(50).describe("Nombres de paquetes CRAN, por ejemplo ggplot2, dplyr o readxl.")
}, async ({ packages }) => {
  try {
    return { content: [{ type: "text", text: JSON.stringify(await installRPackages(packages), null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: "No fue posible instalar los paquetes R: " + error.message }] };
  }
});

server.tool("analizar_r", "Ejecuta un análisis R avanzado sobre copias temporales de las entradas. El código puede leer input_dir/input_files y escribir resultados únicamente en output_dir; la entrada original se verifica antes y después.", {
  code: z.string().min(1).max(100000).describe("Código R del análisis. Usa input_dir, input_files, data y output_dir; no uses rutas absolutas ni operaciones del sistema."),
  input_files: z.array(z.string().min(1)).min(1).max(50).default(["data.csv"]).describe("Archivos relativos dentro de la entrada configurada que se copiarán al espacio de trabajo.")
}, async ({ code, input_files }) => {
  try {
    return { content: [{ type: "text", text: JSON.stringify(await runAnalysis(code, input_files), null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: "El análisis R no se ejecutó: " + error.message }] };
  }
});

server.tool("listar_salidas", "Lista resultados generados por analizar_r en la carpeta de salidas del MCP.", {}, async () => {
  try {
    await fs.mkdir(outputRoot, { recursive: true });
    const files = await listFiles(outputRoot);
    return { content: [{ type: "text", text: JSON.stringify({ output_root: outputRoot, files }, null, 2) }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: "No fue posible listar salidas: " + error.message }] };
  }
});

server.tool("leer_salida", "Lee un archivo de texto generado dentro de la carpeta de salidas. No permite leer rutas externas.", {
  output_file: z.string().min(1).describe("Ruta relativa dentro de la carpeta de salidas.")
}, async ({ output_file }) => {
  try {
    const file = resolveWithin(outputRoot, output_file);
    const stat = await fs.stat(file);
    if (!stat.isFile()) throw new Error("La salida no es un archivo.");
    if (stat.size > 2 * 1024 * 1024) throw new Error("La salida supera el límite de lectura de 2 MB.");
    const text = await fs.readFile(file, "utf8");
    return { content: [{ type: "text", text }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: "No fue posible leer la salida: " + error.message }] };
  }
});

const transport = new StdioServerTransport();
await server.connect(transport);
