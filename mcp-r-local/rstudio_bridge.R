# Puente administrado por mcp-r-local.
# Se carga mediante .Rprofile.mcp-r-local y activa el hook de inicio de RStudio.
mcp_bridge_dir <- Sys.getenv("MCP_R_LOCAL_BRIDGE_DIR")

if (nzchar(mcp_bridge_dir)) {
  dir.create(mcp_bridge_dir, recursive = TRUE, showWarnings = FALSE)
  mcp_bridge_request_dir <- file.path(mcp_bridge_dir, "requests")
  dir.create(mcp_bridge_request_dir, recursive = TRUE, showWarnings = FALSE)
  mcp_bridge_state_file <- file.path(mcp_bridge_dir, "bridge-state.json")

  mcp_bridge_write_state <- function(status = "starting", details = list()) {
    if (!requireNamespace("jsonlite", quietly = TRUE)) return(invisible(FALSE))
    state <- c(
      list(
        status = status,
        pid = Sys.getpid(),
        r_version = as.character(getRversion()),
        updated_at = format(Sys.time(), tz = "UTC", usetz = TRUE)
      ),
      details
    )
    try(jsonlite::write_json(state, mcp_bridge_state_file, auto_unbox = TRUE, pretty = TRUE), silent = TRUE)
    invisible(TRUE)
  }

  mcp_bridge_start <- function() {
    if (!requireNamespace("later", quietly = TRUE) ||
        !requireNamespace("rstudioapi", quietly = TRUE)) {
      mcp_bridge_write_state("missing_dependency")
      return(invisible(FALSE))
    }

    if (!rstudioapi::isAvailable()) {
      mcp_bridge_write_state("waiting_for_rstudio")
      later::later(mcp_bridge_start, delay = 1)
      return(invisible(FALSE))
    }

    if (isTRUE(getOption("mcp_r_local.bridge_started", FALSE))) {
      return(invisible(TRUE))
    }
    options(mcp_r_local.bridge_started = TRUE)

    rstudio_version <- tryCatch(
      as.character(rstudioapi::versionInfo()$version),
      error = function(e) NA_character_
    )
    mcp_bridge_write_state(
      "ready",
      list(
        rstudio_version = rstudio_version,
        last_request_id = NA_character_,
        last_marker = NA_character_
      )
    )

    poll <- function() {
      tryCatch({
        request_files <- list.files(
          mcp_bridge_request_dir,
          pattern = "\\.json$",
          full.names = TRUE
        )
        mcp_bridge_write_state("ready")
        if (length(request_files) > 0) {
          request_file <- request_files[[1]]
          request <- jsonlite::read_json(request_file, simplifyVector = FALSE)
          unlink(request_file)
          if (!is.null(request$code) && nzchar(request$code)) {
            mcp_bridge_write_state(
              "command_received",
              list(
                last_request_id = request$id %||% NA_character_,
                last_marker = request$marker %||% NA_character_
              )
            )
            rstudioapi::sendToConsole(
              request$code,
              execute = TRUE,
              echo = TRUE,
              focus = TRUE
            )
          }
        }
      }, error = function(e) {
        mcp_bridge_write_state("error", list(error = conditionMessage(e)))
      })
      later::later(poll, delay = 0.5)
    }

    later::later(poll, delay = 0.1)
    invisible(TRUE)
  }

  `%||%` <- function(x, y) if (is.null(x)) y else x

  if (requireNamespace("later", quietly = TRUE) &&
      requireNamespace("rstudioapi", quietly = TRUE)) {
    # RStudio API methods are not guaranteed to be available during .Rprofile.
    # The hook runs when the interactive RStudio session is ready.
    try(
      setHook(
        "rstudio.sessionInit",
        function(newSession) {
          if (isTRUE(newSession)) later::later(mcp_bridge_start, delay = 1)
        },
        action = "append"
      ),
      silent = TRUE
    )
    later::later(mcp_bridge_start, delay = 1)
  } else {
    mcp_bridge_write_state("missing_dependency")
  }
}
