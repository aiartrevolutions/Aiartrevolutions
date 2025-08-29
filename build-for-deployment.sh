#!/bin/bash

echo "Building website and admin dashboard for deployment..."

# Clean previous builds
echo "Cleaning previous builds..."
rm -rf dist-website dist-admin

# Build website
echo "Building website..."
npm run build:website

# Build admin dashboard  
echo "Building admin dashboard..."
npm run build:admin

# Rename HTML files for proper hosting
echo "Renaming HTML files..."
cd dist-website && mv index-website.html index.html
cd ../dist-admin && mv index-admin.html index.html
cd ..

echo "✅ Build complete!"
echo ""
echo "📁 Website files ready in: ./dist-website/"
echo "📁 Admin dashboard files ready in: ./dist-admin/"
echo ""
echo "🚀 Ready for deployment:"
echo "   Website: Upload dist-website folder to Netlify"
echo "   Admin: Upload dist-admin folder to your hosting provider"
