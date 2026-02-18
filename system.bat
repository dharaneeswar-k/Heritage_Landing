@echo off
setlocal
title Heritage Landing - System Check & Auto Run

echo ===================================================
echo      HERITAGE LANDING - SYSTEM AUTOMATION
echo ===================================================
echo.

:: ---------------------------------------------------
:: 1. CHECK PREREQUISITES
:: ---------------------------------------------------
echo [INFO] Checking prerequisites...

:: Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is NOT installed.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b
) else (
    echo [OK] Node.js is installed.
)

:: Check NPM
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] NPM is NOT installed.
    pause
    exit /b
) else (
    echo [OK] NPM is installed.
)

:: Check Git (Optional but good to have)
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [WARN] Git is not installed. You might need it for updates.
) else (
    echo [OK] Git is installed.
)

echo.
echo ===================================================
echo [INFO] System checks passed. Starting setup...
echo ===================================================
echo.

:: ---------------------------------------------------
:: 2. BACKEND SETUP
:: ---------------------------------------------------
echo [INFO] Setting up Backend...
cd backend

if not exist package.json (
    echo [ERROR] package.json not found in backend directory!
    pause
    exit /b
)

:: Install Dependencies
echo [INFO] Installing backend dependencies (this may take a moment)...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install backend dependencies.
    pause
    exit /b
)

:: Check .env file
if not exist .env (
    echo [WARN] .env file not found. Creating default configuration...
    (
        echo NODE_ENV=development
        echo PORT=5000
        echo MONGO_URI=mongodb+srv://dharaneeswar07_db_user:U7wxuMNU03YB4nqI@cluster0.nc8ap6w.mongodb.net/heritage_tn?retryWrites=true^&w=majority^&appName=Cluster0
        echo JWT_SECRET=heritage_secret_key_secure_123
        echo GEMINI_API_KEY=AIzaSyCCsV35QU0hCQI9OTMr6Sy86l6N_kH8JDg
    ) > .env
    echo [OK] Default .env file created.
) else (
    echo [OK] .env file exists.
)

echo.
echo ===================================================
echo [INFO] Starting Application...
echo ===================================================
echo.

:: ---------------------------------------------------
:: 3. LAUNCH APPLICATION
:: ---------------------------------------------------

:: Start Backend in a new window
echo [INFO] Launching Backend Server...
start "Heritage Backend" cmd /k "cd backend && npm run dev"

:: Go back to root
cd ..

:: Start Frontend
echo [INFO] Launching Frontend...
echo [INFO] Opening index.html...

:: Setup a simple http server for frontend to ensure maps and modules work
:: If npx is available, try to use http-server. If not, just open the file.

echo [INFO] Trying to serve frontend with npx http-server...
start "Heritage Frontend" cmd /k "cd frontend && npx http-server -p 8080 -o"

echo.
echo ===================================================
echo [SUCCESS] System is running!
echo Backend should be on port 5000.
echo Frontend should be on port 8080.
echo.
echo Press any key to close this launcher (servers will stay open)...
pause >nul
