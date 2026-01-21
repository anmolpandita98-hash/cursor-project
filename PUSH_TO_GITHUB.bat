@echo off
REM This script will push all code to GitHub
REM Make sure Git is installed and you've restarted your terminal after installation

echo ========================================
echo Pushing Manifest Knowledge Base to GitHub
echo ========================================
echo.

cd /d "%~dp0"

echo Checking Git installation...
git --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Git is not found in PATH!
    echo.
    echo Please do ONE of the following:
    echo 1. Restart this terminal/command prompt (if you just installed Git)
    echo 2. Add Git to your PATH:
    echo    - Usually installed at: C:\Program Files\Git\cmd
    echo    - Add it to System Environment Variables
    echo.
    echo Or manually navigate to Git installation and run:
    echo "C:\Program Files\Git\cmd\git.exe" version
    echo.
    pause
    exit /b 1
)

echo Git is installed!
echo.

echo Step 1: Initializing Git repository...
if exist .git (
    echo Git repository already exists, skipping init...
) else (
    git init
)

echo.
echo Step 2: Configuring remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/anmolpandita98-hash/cursor-project.git
git remote -v

echo.
echo Step 3: Adding all files to staging...
git add .

echo.
echo Step 4: Committing changes...
git commit -m "Initial commit: Manifest Knowledge Base UI with QuickStart detail view"

if errorlevel 1 (
    echo.
    echo NOTE: If commit fails, it might be because nothing changed or no files to commit.
    echo This is OK if you're updating an existing repository.
    echo.
)

echo.
echo Step 5: Setting branch to main...
git branch -M main

echo.
echo Step 6: Pushing to GitHub...
echo.
echo IMPORTANT: You will be prompted for GitHub credentials.
echo Use your GitHub username and a Personal Access Token (not password).
echo.
echo If you need a token:
echo 1. Go to: https://github.com/settings/tokens
echo 2. Generate new token (classic)
echo 3. Give it 'repo' permissions
echo.
pause

git push -u origin main

if errorlevel 1 (
    echo.
    echo Push failed! This might be due to:
    echo - Authentication issues (check your GitHub credentials)
    echo - Network issues
    echo - Repository permissions
    echo.
    echo Try again or check the error message above.
) else (
    echo.
    echo ========================================
    echo SUCCESS! Code pushed to GitHub!
    echo ========================================
    echo.
    echo View your repository at:
    echo https://github.com/anmolpandita98-hash/cursor-project
    echo.
)

pause
