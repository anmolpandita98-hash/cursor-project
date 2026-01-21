@echo off
cd /d "%~dp0"

echo ========================================
echo Starting Manifest Knowledge Base Server
echo ========================================
echo.

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo.
)

if exist ".next" (
    echo Clearing build cache...
    rmdir /s /q .next 2>nul
    echo.
)

echo Starting development server...
echo Server will be available at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

npm run dev
