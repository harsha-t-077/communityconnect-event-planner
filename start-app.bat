@echo off
TITLE Community Event Planner App - Launcher
echo ==========================================
echo   Community Event Planner App Launcher
echo ==========================================
echo.

echo Checking Node.js dependencies...
if not exist "node_modules" (
    echo [1/3] Installing root dependencies...
    call npm install
)

if not exist "backend\node_modules" (
    echo [2/3] Installing backend dependencies...
    cd backend && call npm install && cd ..
)

if not exist "frontend\node_modules" (
    echo [3/3] Installing frontend dependencies...
    cd frontend && call npm install && cd ..
)

echo.
echo Launching Backend and Frontend servers...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Press Ctrl+C to stop the servers.
echo.

call npm run dev

pause
