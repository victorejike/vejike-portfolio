#!/bin/bash

# GitHub Pages Deployment Script for Victor Ejike Portfolio
# Usage: ./deploy.sh

echo "🚀 Building for production..."
npm run build

echo "📦 Creating gh-pages branch content..."
cd dist

# Initialize git if not already
git init
git add .
git commit -m "Deploy to GitHub Pages"

echo "✅ Build complete!"
echo ""
echo "Next steps:"
echo "1. Create a GitHub repository (e.g., 'vejike-portfolio')"
echo "2. Add the remote: git remote add origin https://github.com/YOUR_USERNAME/vejike-portfolio.git"
echo "3. Force push to gh-pages branch: git push -f origin main:gh-pages"
echo ""
echo "Or use GitHub Actions for automatic deployment!"
