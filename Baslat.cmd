@echo off
cd /d "%~dp0"
if not exist "node_modules\ws\package.json" (
  call npm ci --no-audit --no-fund
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
node server.js --open
pause
