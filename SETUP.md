# Setup Guide - Metronic React Starter Kit

This guide will help you set up this project as a GitHub template and use it for your projects.

## 📋 Table of Contents

1. [Initial Setup](#initial-setup)
2. [Push to GitHub](#push-to-github)
3. [Enable as Template](#enable-as-template)
4. [Using the Template](#using-the-template)
5. [Environment Configuration](#environment-configuration)
6. [Optional Configurations](#optional-configurations)

---

## 🚀 Initial Setup

### Prerequisites

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher
- **Git**: Latest version
- **GitHub Account**: For hosting the template

### Verify Installation

```bash
node --version  # Should be v18.x or higher
npm --version   # Should be 9.x or higher
git --version   # Should show git version
```

---

## 📤 Push to GitHub

### Step 1: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Fill in repository details:
   - **Name**: `metronic-react-starter-kit` (or your preferred name)
   - **Description**: "Production-ready React + TypeScript starter kit with 25+ layouts, RTL/LTR support, and modern tooling"
   - **Visibility**: **Public** (required for templates)
   - **DO NOT** check "Initialize with README"
3. Click **"Create repository"**

### Step 2: Push Local Repository

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/metronic-react-starter-kit.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 3: Verify Push

Visit your repository URL:
```
https://github.com/YOUR_USERNAME/metronic-react-starter-kit
```

You should see all files uploaded.

---

## 🔧 Enable as Template

### Step 1: Navigate to Settings

1. Go to your repository on GitHub
2. Click the **"Settings"** tab (top right)

### Step 2: Enable Template

1. Scroll down to **"Template repository"** section
2. Check ☑️ **"Template repository"**
3. GitHub will show: "This repository is a template"

### Step 3: Configure Repository (Recommended)

#### Add Topics
1. Click ⚙️ next to "About" on repository main page
2. Add topics (comma-separated):
   ```
   react, typescript, tailwind, vite, rtl, starter-kit, dashboard, metronic, admin-template, boilerplate
   ```

#### Add Description
```
Production-ready React + TypeScript starter kit with 25+ layouts, RTL/LTR support, dark mode, and Supabase auth
```

#### Add Website (if deployed)
```
https://YOUR_USERNAME.github.io/metronic-react-starter-kit
```

---

## 🎯 Using the Template

### For New Projects

#### Method 1: GitHub UI (Recommended)

1. Go to template repository
2. Click green **"Use this template"** button
3. Select **"Create a new repository"**
4. Enter new project details:
   - Repository name
   - Description
   - Public/Private
5. Click **"Create repository"**
6. Clone your new repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/your-new-project.git
   cd your-new-project
   ```

#### Method 2: GitHub CLI

```bash
# Install GitHub CLI if not installed
# https://cli.github.com/

# Create from template
gh repo create my-new-project --template YOUR_USERNAME/metronic-react-starter-kit --public
cd my-new-project
```

### After Creating from Template

```bash
# Install dependencies
npm install --legacy-peer-deps

# Copy environment file
cp .env.example .env

# Edit .env with your values
# (Use your favorite editor)

# Start development server
npm run dev
```

---

## 🔐 Environment Configuration

### Step 1: Create .env File

```bash
cp .env.example .env
```

### Step 2: Configure Supabase (Optional)

If you want to use authentication:

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create account and new project
   - Wait for project setup (~2 minutes)

2. **Get API Credentials**
   - Go to Project Settings > API
   - Copy the following:
     - Project URL
     - `anon` public key
     - `service_role` secret key (keep secret!)

3. **Update .env**
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   VITE_SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
   ```

4. **Create Demo User**
   ```bash
   npm run create-demo-user
   ```

### Step 3: Test Configuration

```bash
# Start dev server
npm run dev

# Open browser to http://localhost:5173
# Try logging in with demo@kt.com / demo123
```

---

## ⚙️ Optional Configurations

### GitHub Actions (CI/CD)

The template includes two workflows:

#### 1. CI Workflow (`.github/workflows/ci.yml`)
- Runs on push/PR to main/develop
- Tests build on Node 18.x and 20.x
- Runs linter and type checking
- Builds project
- Uploads artifacts

**No setup required** - works automatically when you push to GitHub!

#### 2. Deploy Workflow (`.github/workflows/deploy.yml`)
- Deploys to GitHub Pages
- Runs on push to main

**Setup for GitHub Pages:**

1. Go to Settings > Pages
2. Source: **GitHub Actions**
3. Push to main branch
4. Site will be live at: `https://YOUR_USERNAME.github.io/REPO_NAME`

### Custom Domain (Optional)

1. Add `CNAME` file in `public/` folder:
   ```
   your-domain.com
   ```

2. Configure DNS:
   - Add A records pointing to GitHub Pages IPs
   - Or CNAME record pointing to `YOUR_USERNAME.github.io`

3. Enable in Settings > Pages > Custom domain

### Environment Variables in GitHub

For CI/CD with secrets:

1. Go to Settings > Secrets and variables > Actions
2. Add secrets:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_APP_NAME`

---

## 🧪 Testing Your Setup

### Local Development

```bash
npm run dev
```

**Check:**
- [ ] Server starts without errors
- [ ] Can view layouts (http://localhost:5173/layout-1)
- [ ] RTL toggle works (click user avatar > RTL Mode)
- [ ] Dark mode works (click user avatar > Dark Mode)
- [ ] All 25 layouts accessible

### Production Build

```bash
npm run build
npm run preview
```

**Check:**
- [ ] Build completes without errors
- [ ] Preview works (http://localhost:4173)
- [ ] All features work in production mode

### GitHub Actions

After pushing to GitHub:

1. Go to **Actions** tab
2. Check CI workflow runs successfully
3. Verify build artifacts are created

---

## 🆘 Troubleshooting

### Issue: `npm install` fails

**Solution:**
```bash
npm install --legacy-peer-deps
```

### Issue: Port 5173 already in use

**Solution:**
```bash
# Kill process on port 5173 (Linux/Mac)
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

### Issue: GitHub Actions failing

**Common causes:**
- Missing secrets in repository settings
- Node version mismatch
- Dependency conflicts

**Solution:**
1. Check Actions logs for specific error
2. Ensure secrets are set correctly
3. Verify `.github/workflows/*.yml` syntax

### Issue: RTL not working

**Check:**
1. Browser console for errors
2. Verify `useDirection` hook is imported
3. Check localStorage for `direction` key
4. Clear browser cache

---

## 📚 Next Steps

After setup:

1. **Customize Branding**
   - Update logos in `public/media/app/`
   - Change app name in `.env` and `package.json`
   - Update favicon

2. **Configure Default Layout**
   - Edit `src/routing/app-routing.tsx`
   - Set default route to your preferred layout

3. **Add Your Features**
   - Start building in `src/pages/`
   - Add routes in `src/routing/`
   - Create components in `src/components/`

4. **Deploy**
   - Push to GitHub (auto-deploys with GitHub Pages)
   - Or deploy to Vercel/Netlify/etc.

---

## 📖 Additional Resources

- **README**: Main project documentation
- **CONTRIBUTING**: How to contribute
- **CHANGELOG**: Version history
- **Metronic Docs**: [docs.keenthemes.com/metronic-react](https://docs.keenthemes.com/metronic-react)

---

## 🎉 You're All Set!

Your GitHub template is ready to use. Start building amazing projects!

**Quick Start Command:**
```bash
git clone https://github.com/YOUR_USERNAME/metronic-react-starter-kit.git my-new-project
cd my-new-project
npm install --legacy-peer-deps
cp .env.example .env
npm run dev
```

Happy coding! 🚀
