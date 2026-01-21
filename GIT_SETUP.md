# GitHub Push Instructions

## Prerequisites

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/win
   - Run the installer and follow the setup wizard
   - Make sure to add Git to your system PATH

2. **Verify Git Installation**:
   ```bash
   git --version
   ```

## Quick Push (Using Scripts)

### Option 1: Using Batch File (Windows)
1. Double-click `GIT_PUSH.bat` in the `components` folder
2. Follow the prompts

### Option 2: Using PowerShell Script
1. Right-click `GIT_PUSH.ps1` → Run with PowerShell
2. Follow the prompts

## Manual Push (Step by Step)

If you prefer to run commands manually, open PowerShell or Command Prompt in the `components` folder and run:

```bash
# Step 1: Initialize Git repository
git init

# Step 2: Add remote repository
git remote add origin https://github.com/anmolpandita98-hash/cursor-project.git

# Step 3: Add all files to staging
git add .

# Step 4: Commit the changes
git commit -m "Initial commit: Manifest Knowledge Base UI with QuickStart detail view"

# Step 5: Rename branch to main
git branch -M main

# Step 6: Push to GitHub
git push -u origin main
```

## Authentication

When you run `git push`, you'll be prompted for authentication. You can use:

1. **Personal Access Token** (Recommended):
   - Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Generate a new token with `repo` permissions
   - Use your GitHub username and the token as password

2. **GitHub CLI** (Alternative):
   - Install: https://cli.github.com/
   - Run: `gh auth login`

## Repository URL

Your repository: https://github.com/anmolpandita98-hash/cursor-project.git

## What Gets Pushed

The following will be pushed to GitHub:
- ✅ All source code files
- ✅ Configuration files
- ✅ Documentation files
- ❌ `node_modules/` (ignored)
- ❌ `.next/` (ignored)
- ❌ `out/` (ignored)

## Troubleshooting

### If you get "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/anmolpandita98-hash/cursor-project.git
```

### If you get authentication errors
- Make sure you have access to the repository
- Check your GitHub credentials
- Consider using a Personal Access Token instead of password

### If you want to update existing repository
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```
