# 📤 GitHub Setup Guide for TypePro

This guide will help you push your TypePro project to GitHub.

## Prerequisites

You need to install **Git** on your Windows system.

### Step 1: Install Git

1. **Download Git for Windows**
   - Visit: https://git-scm.com/download/win
   - Download the installer (64-bit recommended)

2. **Run the installer**
   - Accept default options
   - Choose "Git from the command line and also from 3rd-party software"
   - Choose "Use Windows' default console window"

3. **Verify installation**
   ```bash
   git --version
   ```
   You should see something like: `git version 2.x.x`

---

## Step 2: Configure Git

Open PowerShell and run:

```bash
# Set your name (this will appear in commits)
git config --global user.name "Your Name"

# Set your email (use your GitHub email)
git config --global user.email "your.email@example.com"
```

---

## Step 3: Create GitHub Repository

1. **Go to GitHub**
   - Visit: https://github.com
   - Sign in (or create an account)

2. **Create a new repository**
   - Click the `+` icon → "New repository"
   - **Repository name**: `typepro` (or your preferred name)
   - **Description**: "Professional typing test application with real-time WPM tracking"
   - **Visibility**: Choose Public or Private
   - **DON'T** initialize with README (we already have one)
   - Click "Create repository"

3. **Copy the repository URL**
   - You'll see: `https://github.com/YOUR_USERNAME/typepro.git`
   - Keep this page open!

---

## Step 4: Initialize and Push to GitHub

Open PowerShell in your project directory and run these commands:

### Initialize Git Repository

```bash
# Navigate to your project (if not already there)
cd C:\TypePro\project

# Initialize git repository
git init

# Add all files to staging
git add .

# Create your first commit
git commit -m "Initial commit: TypePro typing test application"
```

### Connect to GitHub

```bash
# Add your GitHub repository as remote
# Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/typepro.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Enter Credentials

When prompted:
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (not your password)

---

## Step 5: Create GitHub Personal Access Token (PAT)

If you don't have a PAT yet:

1. **Go to GitHub Settings**
   - Navigate to: https://github.com/settings/tokens
   - Or: Profile → Settings → Developer settings → Personal access tokens → Tokens (classic)

2. **Generate new token**
   - Click "Generate new token (classic)"
   - **Note**: "TypePro Git Access"
   - **Expiration**: Choose duration (90 days recommended)
   - **Scopes**: Check `repo` (full control of private repositories)
   - Click "Generate token"

3. **Copy the token**
   - ⚠️ Copy it NOW - you won't see it again!
   - Use this as your password when pushing to GitHub

---

## Step 6: Verify Upload

1. **Refresh your GitHub repository page**
2. **You should see**:
   - ✅ All your files
   - ✅ README.md displayed
   - ✅ Green checkmark for successful upload

---

## 🎉 Success!

Your TypePro project is now on GitHub!

### View Your Repository
```
https://github.com/YOUR_USERNAME/typepro
```

---

## 📝 Future Updates

When you make changes to your project:

```bash
# Check what files changed
git status

# Add all changes
git add .

# Commit with a message
git commit -m "feat: add new feature"

# Push to GitHub
git push
```

---

## 🚀 Next Steps

### 1. Deploy to Vercel

Your project is ready to deploy!

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Follow the prompts to link your GitHub repository.

### 2. Enable GitHub Pages (Optional)

1. Go to repository → Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main` → `/dist`
4. Save

### 3. Add a Repository Description

1. Go to your repository on GitHub
2. Click ⚙️ (settings icon) next to "About"
3. Add:
   - **Description**: "Professional typing test with real-time WPM tracking"
   - **Website**: Your deployed URL (after deploying)
   - **Topics**: `typescript`, `react`, `typing-test`, `vite`, `tailwindcss`

---

## ❗ Common Issues

### Issue: "Git is not recognized"
**Solution**: Restart PowerShell/VS Code after installing Git

### Issue: "Authentication failed"
**Solution**: Use Personal Access Token instead of password

### Issue: "Remote origin already exists"
**Solution**: Run `git remote remove origin` then try again

### Issue: "Failed to push"
**Solution**: Run `git pull origin main --rebase` then `git push`

---

## 🆘 Need Help?

- **Git Documentation**: https://git-scm.com/doc
- **GitHub Guides**: https://guides.github.com
- **GitHub Support**: https://support.github.com

---

**Ready to push?** Follow the steps above! 🚀
