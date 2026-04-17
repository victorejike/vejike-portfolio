# 🚀 GitHub Pages Deployment Guide

## Option 1: Automatic Deployment (Recommended)

This project includes GitHub Actions for automatic deployment.

### Step 1: Create GitHub Repository
1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `vejike-portfolio` (or any name you prefer)
3. Make it **Public** (required for GitHub Pages free hosting)

### Step 2: Push Your Code
```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/vejike-portfolio.git

# Push to main branch
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (in the left sidebar)
3. Under "Source", select **GitHub Actions**
4. The workflow will automatically deploy your site!

### Step 4: Access Your Site
- Your site will be live at: `https://YOUR_USERNAME.github.io/vejike-portfolio`
- Deployment takes 1-2 minutes after each push

---

## Option 2: Manual Deployment

### Step 1: Build the Project
```bash
cd /mnt/okcomputer/output/app
npm run build
```

### Step 2: Deploy dist folder to gh-pages branch
```bash
# Navigate to dist folder
cd dist

# Initialize git
git init
git add .
git commit -m "Deploy to GitHub Pages"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/vejike-portfolio.git

# Force push to gh-pages branch
git push -f origin main:gh-pages
```

### Step 3: Enable GitHub Pages
1. Go to repository Settings → Pages
2. Source: Deploy from a branch
3. Branch: `gh-pages` / `root`
4. Save

---

## 🔗 Custom Domain (vejike.com)

To use your custom domain `vejike.com`:

### Step 1: Add CNAME file
Create `public/CNAME` with your domain:
```
vejike.com
```

### Step 2: Configure DNS
Add these records at your domain registrar:

**For apex domain (vejike.com):**
```
Type: A
Name: @
Value: 185.199.108.153
       185.199.109.153
       185.199.110.153
       185.199.111.153
```

**For www (www.vejike.com):**
```
Type: CNAME
Name: www
Value: YOUR_USERNAME.github.io
```

### Step 3: Enable HTTPS
1. In GitHub repository → Settings → Pages
2. Check "Enforce HTTPS"
3. Wait for SSL certificate (can take up to 24 hours)

---

## 📁 Project Structure for GitHub

```
vejike-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml      # Auto-deployment
├── public/
│   ├── *.jpg               # All images
│   └── CNAME               # Custom domain (optional)
├── src/
│   ├── sections/           # Page sections
│   ├── components/         # React components
│   ├── config.ts           # Content config
│   └── ...
├── dist/                   # Build output (auto-generated)
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## 🔄 Updating Your Site

With GitHub Actions enabled, simply push changes:

```bash
git add .
git commit -m "Update content"
git push
```

The site will automatically rebuild and deploy!

---

## 🛠️ Troubleshooting

### Build fails?
```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 404 errors?
- Make sure `vite.config.ts` has `base: './'`
- Check that all images are in the `public/` folder

### Custom domain not working?
- DNS changes can take 24-48 hours to propagate
- Verify CNAME file exists in `public/CNAME`
- Check GitHub Pages settings shows your custom domain

---

## 📞 Need Help?

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#github-pages)
