@echo off
cd /d "%~dp0"
start "" "http://127.0.0.1:4180"
where node >nul 2>nul
if errorlevel 1 (
  "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" server.mjs
) else (
  node server.mjs
)
pause

