@echo off
setlocal
cd /d "%~dp0"
where npm >nul 2>nul
if errorlevel 1 (
  echo Please install Node.js 24 with npm and reopen this launcher.
  pause
  exit /b 1
)
if not exist node_modules\.bin\vite.cmd (
  call npm ci --no-audit --no-fund
  if errorlevel 1 (
    echo Dependency install failed. Check the output above.
    pause
    exit /b 1
  )
)
call npm run dev -- --open --host 127.0.0.1
if errorlevel 1 pause
