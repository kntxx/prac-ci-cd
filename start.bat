@echo off
echo ================================
echo MERN Items App - Quick Start
echo ================================
echo.

echo Checking if dependencies are installed...
if not exist "server\node_modules\" (
    echo Installing server dependencies...
    cd server
    call npm install
    cd ..
) else (
    echo Server dependencies already installed.
)

if not exist "client\node_modules\" (
    echo Installing client dependencies...
    cd client
    call npm install
    cd ..
) else (
    echo Client dependencies already installed.
)

echo.
echo ================================
echo Starting MongoDB (if needed)...
echo ================================
net start MongoDB 2>nul
if %errorlevel% == 0 (
    echo MongoDB started successfully.
) else (
    echo MongoDB is already running or failed to start.
    echo Please ensure MongoDB is running manually.
)

echo.
echo ================================
echo Starting Backend Server...
echo ================================
start cmd /k "cd server && npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo ================================
echo Starting Frontend...
echo ================================
start cmd /k "cd client && npm run dev"

echo.
echo ================================
echo Application Started!
echo ================================
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
pause >nul
