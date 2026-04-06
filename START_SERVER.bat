@echo off
REM Start GABY CLASSY COLLECTION E-Commerce Backend
REM This batch file will start the Flask backend server

echo.
echo ====================================================
echo GABY CLASSY COLLECTION - E-Commerce Backend Starter
echo ====================================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.7+ from python.org
    pause
    exit /b 1
)

REM Check if we're in the right directory
if not exist "payment.py" (
    echo ERROR: payment.py not found
    echo Please run this file from: f:\Gabriel collection\index.html\
    pause
    exit /b 1
)

REM Install requirements if not done
echo Checking dependencies...
pip show flask >nul 2>&1
if errorlevel 1 (
    echo Installing required packages...
    pip install -r requirements.txt
)

echo.
echo ====================================================
echo Starting Backend Server...
echo ====================================================
echo.
echo Admin Account:
echo   Email: admin@gabyclassy.com
echo   Password: Admin@123
echo.
echo Server will be available at:
echo   http://localhost:3000
echo.
echo Open your browser and navigate to:
echo   file:///f:/Gabriel%%20collection/index.html/html
echo.
echo Press Ctrl+C to stop the server
echo.
echo ====================================================
echo.

python payment.py

pause
