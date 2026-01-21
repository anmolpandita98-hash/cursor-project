@echo off
echo ========================================
echo Pushing to GitHub Repository
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    echo.
    pause
    exit /b 1
)

echo Step 1: Initializing Git repository...
git init

echo.
echo Step 2: Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/anmolpandita98-hash/cursor-project.git

echo.
echo Step 3: Adding all files to staging...
git add .

echo.
echo Step 4: Committing changes...
git commit -m "Initial commit: Manifest Knowledge Base UI with QuickStart detail view"

echo.
echo Step 5: Renaming branch to main...
git branch -M main

echo.
echo Step 6: Pushing to GitHub...
echo NOTE: You may be prompted for your GitHub credentials
git push -u origin main

echo.
echo ========================================
echo Done! Check your repository at:
echo https://github.com/anmolpandita98-hash/cursor-project
echo ========================================
pause
