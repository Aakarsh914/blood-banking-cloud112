@echo off
setlocal

set "ROOT=%~dp0"

echo Setting up database...
cd /d "%ROOT%backend"
call npm run db:setup
if errorlevel 1 (
  echo Database setup failed. Please check backend configuration.
  pause
  exit /b 1
)

echo Starting backend server...
start "Blood Bank Backend" cmd /k "cd /d %ROOT%backend && npm run dev"

echo Starting frontend server...
start "Blood Bank Frontend" cmd /k "cd /d %ROOT%frontend && npm run dev -- --port 5173 --strictPort"

echo.
echo Project started.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:5000
echo If frontend fails to start, free port 5173 and re-run.
exit /b 0
