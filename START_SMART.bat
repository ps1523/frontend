@echo off
REM Smart Helmet - Intelligent Startup (waits for server ready)
setlocal enabledelayedexpansion

echo.
echo ====================================================
echo  SMART HELMET DASHBOARD - INTELLIGENT START
echo  Waiting for server before opening browser
echo ====================================================
echo.

REM Check if venv exists
if not exist "backend\venv" (
    echo ERROR: Python virtual environment not found
    echo Installing now...
    python -m venv backend\venv
    if errorlevel 1 (
        echo Failed to create virtual environment
        pause
        exit /b
    )
    echo Installing Python packages...
    call backend\venv\Scripts\activate.bat
    pip install Flask flask-cors pyserial
)

REM Check if node_modules exists
if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    npm install
    if errorlevel 1 (
        echo Failed to install npm packages
        cd ..
        pause
        exit /b
    )
    cd ..
)

set CURRENT_DIR=%cd%

REM Start Backend silently
echo [1/3] Starting Backend Server...
cd %CURRENT_DIR%\backend
start "" /b cmd /c "venv\Scripts\activate.bat && python server.py"

REM Wait 3 seconds for backend
timeout /t 3 /nobreak

REM Start Frontend
echo [2/3] Starting Frontend Compiler...
echo Please wait while React compiles (30-60 seconds first time)...
cd %CURRENT_DIR%\frontend
start "" /b cmd /c "npm start"

REM Wait for frontend to be ready (check port 3000)
echo [3/3] Waiting for server to be ready...
set /a counter=0
:wait_loop
timeout /t 2 /nobreak >nul 2>&1
set /a counter+=1

REM Try to connect to localhost:3000
powershell -Command "try { $null = [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; $response = Invoke-WebRequest http://localhost:3000 -UseBasicParsing -TimeoutSec 2 -ErrorAction SilentlyContinue; if ($response.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }"

if %errorlevel% equ 0 (
    echo ✓ Server is ready!
    goto server_ready
)

REM Check if we've waited too long (120 seconds = 60 loops)
if !counter! geq 60 (
    echo WARNING: Server didn't respond after 120 seconds
    echo Opening browser anyway...
    goto server_ready
)

goto wait_loop

:server_ready
echo.
echo ====================================================
echo SMART HELMET SYSTEM STARTED
echo ====================================================
echo.
echo Backend API:  http://localhost:5000
echo Frontend URL: http://localhost:3000
echo.

REM Open browser
echo Opening Dashboard in your browser...
start http://localhost:3000

echo.
echo Dashboard loaded! Check your browser.
echo.
echo To stop: Close the terminal windows or press Ctrl+C
echo.
pause