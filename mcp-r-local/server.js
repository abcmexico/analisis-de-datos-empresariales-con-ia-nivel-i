import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { spawn } from "node:child_process";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "mcp-r-local", version: "0.4.0" });
const inputRoot = path.resolve(process.env.MCP_R_LOCAL_INPUT || path.join(os.homedir(), "mcp-r-local", "entrada"));
const outputRoot = path.resolve(process.env.MCP_R_LOCAL_OUTPUT || path.join(inputRoot, "..", "salidas"));
const rLibrary = path.resolve(process.env.MCP_R_LOCAL_R_LIBRARY || path.join(inputRoot, "..", "R-library"));
const rscriptCommand = process.env.RSCRIPT || "Rscript";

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
  const forbidden = /\b(file\.remove|file\.rename|file\.copy|file\.create|unlink|system|system2|shell|setwd|download\.file|install\.packages|source)\s*\(/i;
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
    const result = await runProcess(rscriptCommand, ["--vanilla", scriptFile], {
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
    for (const source of staged.sources) {
      if (await sha256(source.source) !== source.hash) {
        throw new Error("La entrada original cambió durante el análisis: " + source.inputFile);
      }
    }
    return {
      analysis_id: analysisId,
      input_files: inputFiles,
      output_dir: analysisOutput,
      stdout: result.stdout,
      stderr: result.stderr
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

async function runRCheck(inputDir) {
  const file = path.join(resolveInputDirectory(inputDir), "data.csv");
  const script = "args <- commandArgs(trailingOnly=TRUE); x <- read.csv(args[1], check.names=FALSE); v <- suppressWarnings(as.numeric(x[[1]])); v <- v[!is.na(v)]; cat(paste0('R_VERSION=', as.character(getRversion()), '\\nROWS=', nrow(x), '\\nSUM=', sum(v), '\\nMEDIAN=', median(v), '\\n'))";
  const result = await runProcess(rscriptCommand, ["--vanilla", "-e", script, file], {
    env: { R_LIBS_USER: rLibrary }
  });
  return result.stdout;
}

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
