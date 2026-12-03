import fs from "node:fs";

const root = new URL("..", import.meta.url);
const server = fs.readFileSync(new URL("server.js", root), "utf8");
const required = [
  "mcp_r_local_health_check",
  "r_environment_health_check",
  "getEnvironmentVersionReport",
  "mcp_r_local_capabilities",
  "mcp_r_local_cran_health_check",
  "mcp_r_local_install_cran_capabilities",
  "rstudio_health_check",
  "rstudio_start_visible_session",
  "rstudio_reset_stale_session",
  "analizar_rstudio",
  "mcp_r_local_update_from_github",
  "stageInputFiles",
  "sha256",
  "getCranCapabilitiesHealth"
];
const missing = required.filter(name => !server.includes(name));
if (missing.length) {
  console.error("Faltan elementos del contrato:", missing.join(", "));
  process.exit(1);
}
console.log("Contrato estático correcto.");
