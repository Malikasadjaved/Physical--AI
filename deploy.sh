#!/bin/bash
# Deployment script for Vercel

# Navigate to the textbook app directory
cd apps/textbook

# Install dependencies
npm install

# Build the Docusaurus app for production
npm run build

echo "Build completed! The app is ready for Vercel deployment."
echo "To deploy to Vercel, run: npx vercel --prod from the apps/textbook directory"