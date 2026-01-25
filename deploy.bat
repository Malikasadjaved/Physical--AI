@echo off
REM Deployment script for Vercel on Windows

echo Deploying the Docusaurus app to Vercel...

REM Navigate to the textbook app directory
cd apps\textbook

REM Install dependencies
echo Installing dependencies...
npm install

REM Build the Docusaurus app for production
echo Building the app...
npm run build

echo.
echo Build completed! The app is ready for Vercel deployment.
echo To deploy to Vercel, run: npx vercel --prod from the apps\textbook directory
echo.
pause