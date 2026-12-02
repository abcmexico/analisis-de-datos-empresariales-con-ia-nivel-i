# Pruebas internas del MCP R Local

La aceptación detallada está en [docs/validacion-aceptacion.md](../docs/validacion-aceptacion.md).

Estas pruebas no forman parte de la instalación normal de una persona usuaria.

## Pruebas técnicas

Desde `mcp-r-local`:

```powershell
npm install --omit=dev
npm test
.\doctor.ps1 -CheckOnly
```

`npm test` comprueba el contrato estático de las herramientas críticas. La aceptación visible debe ejecutarse en Windows con RStudio Desktop instalado y comenzar desde un clon nuevo de GitHub.
