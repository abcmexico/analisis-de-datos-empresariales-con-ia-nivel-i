import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "mcp-r-local", version: "0.3.0" });
const defaultInput = process.env.MCP_R_LOCAL_INPUT || path.join(os.homedir(), "mcp-r-local", "entrada");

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

async function readCsv(inputDir) {
  const base = path.resolve(inputDir || defaultInput);
  const file = path.join(base, "data.csv");
  const root = path.resolve(base);
  if (!file.startsWith(root + path.sep)) throw new Error("La ruta de entrada no es válida.");
  const text = await fs.readFile(file, "utf8");
  const rows = csvRows(text);
  if (rows.length < 2) throw new Error("data.csv debe incluir encabezado y al menos una fila.");
  return { file, headers: rows[0], data: rows.slice(1) };
}

function runR(inputDir) {
  return new Promise((resolve, reject) => {
    const script = "args <- commandArgs(trailingOnly=TRUE); x <- read.csv(args[1], check.names=FALSE); v <- suppressWarnings(as.numeric(x[[1]])); v <- v[!is.na(v)]; cat(paste0('R_VERSION=', as.character(getRversion()), '\\nROWS=', nrow(x), '\\nSUM=', sum(v), '\\nMEDIAN=', median(v), '\\n'))";
    const child = spawn(process.env.RSCRIPT || "Rscript", ["-e", script, path.join(path.resolve(inputDir || defaultInput), "data.csv")], { windowsHide: true });
    let out = "", err = "";
    child.stdout.on("data", d => out += d);
    child.stderr.on("data", d => err += d);
    child.on("error", e => reject(new Error(`No se pudo iniciar Rscript: ${e.message}`)));
    child.on("close", code => code === 0 ? resolve(out.trim()) : reject(new Error(err.trim() || `Rscript terminó con código ${code}`)));
  });
}

server.tool("resumen_csv", "Para el agente: invócala primero y sin argumentos para validar la entrada configurada. Lee data.csv y devuelve filas, encabezados, suma y mediana de la primera columna numérica. Reporta literalmente el resultado y no lo sustituyas con un cálculo del chat.", {
  input_dir: z.string().optional().describe("Carpeta que contiene data.csv. Si se omite, usa MCP_R_LOCAL_INPUT o la carpeta del usuario mcp-r-local/entrada.")
}, async ({ input_dir }) => {
  try {
    const csv = await readCsv(input_dir);
    const numeric = [];
    for (const row of csv.data) { const n = Number(String(row[0]).replace(",", ".")); if (Number.isFinite(n)) numeric.push(n); }
    numeric.sort((a,b) => a-b);
    const median = numeric.length % 2 ? numeric[(numeric.length-1)/2] : (numeric[numeric.length/2-1] + numeric[numeric.length/2]) / 2;
    return { content: [{ type: "text", text: JSON.stringify({ file: csv.file, rows: csv.data.length, headers: csv.headers, numeric_column: csv.headers[0], sum: numeric.reduce((a,b)=>a+b,0), median }, null, 2) }] };
  } catch (e) { return { isError: true, content: [{ type: "text", text: `No fue posible resumir el CSV: ${e.message}` }] }; }
});

server.tool("prueba_r", "Para el agente: invócala después de resumen_csv y sin argumentos para comprobar la conexión con R. Ejecuta una comprobación mínima con Rscript sobre el mismo data.csv y reporta literalmente versión de R, filas, suma y mediana. No ejecuta análisis R arbitrario.", {
  input_dir: z.string().optional().describe("Carpeta que contiene data.csv. Si se omite, usa MCP_R_LOCAL_INPUT o la carpeta del usuario mcp-r-local/entrada.")
}, async ({ input_dir }) => {
  try { return { content: [{ type: "text", text: await runR(input_dir) }] }; }
  catch (e) { return { isError: true, content: [{ type: "text", text: `La prueba de R falló: ${e.message}` }] }; }
});

const transport = new StdioServerTransport();
await server.connect(transport);

