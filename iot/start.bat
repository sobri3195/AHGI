@echo off
REM AHGI IoT Backend - Windows Starter
REM Quick start script untuk Windows

echo.
echo ========================================
echo   AHGI IoT Backend Starter
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed or not in PATH
    echo Please install Python 3.8+ from python.org
    pause
    exit /b 1
)

echo [INFO] Python detected
echo.

REM Check if virtual environment exists
if not exist "venv" (
    echo [INFO] Creating virtual environment...
    python -m venv venv
    echo [SUCCESS] Virtual environment created
    echo.
)

REM Activate virtual environment
echo [INFO] Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo [INFO] Installing dependencies...
pip install -r requirements.txt --quiet
echo [SUCCESS] Dependencies installed
echo.

REM Run server
echo [INFO] Starting AHGI IoT Backend...
echo.
python run.py

pause

