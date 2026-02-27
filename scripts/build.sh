#!/bin/bash

# Build script to ensure documents are available in all environments
# This copies documents to the public folder before building

echo "📄 Copying documents to public directory..."

# Create public/documents directory if it doesn't exist
mkdir -p public/documents

# Copy all documents from src/documents to public/documents
if [ -d "src/documents" ]; then
    cp -r src/documents/* public/documents/
    echo "✅ Documents copied successfully"
    echo "📁 Files copied:"
    find public/documents -name "*.md" -o -name "*.mdoc"
else
    echo "❌ Source documents directory not found!"
    exit 1
fi

echo "🏗️ Building Next.js application..."
npm run build

echo "✅ Build completed!"
