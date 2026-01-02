#!/usr/bin/env bash

# Deploy script for GitHub Pages
# This script builds the project and prepares it for GitHub Pages deployment

set -e

echo "🚀 Starting deployment process..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building project..."
npm run build

# Copy 404.html to dist for GitHub Pages SPA support
echo "📄 Copying 404.html to dist..."
cp public/404.html dist/404.html

echo "✅ Build complete!"
echo ""
echo "📋 Next steps:"
echo "1. Commit your changes: git add . && git commit -m 'Build for deployment'"
echo "2. Push to GitHub: git push origin main"
echo "3. Enable GitHub Pages in repository settings:"
echo "   - Go to Settings > Pages"
echo "   - Source: Deploy from a branch"
echo "   - Branch: main / root (or gh-pages if you prefer)"
echo "   - Or use 'gh-pages' branch with: npm install -g gh-pages && gh-pages -d dist"
echo ""
echo "Alternative: Deploy using gh-pages package"
echo "Run: npx gh-pages -d dist"

