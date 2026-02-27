@echo off
REM Build script for Windows to ensure documents are available in all environments

echo 📄 Copying documents to public directory...

REM Create public/documents directory if it doesn't exist
if not exist "public\documents" mkdir "public\documents"

REM Copy all documents from src/documents to public/documents
if exist "src\documents" (
    xcopy "src\documents\*" "public\documents\" /E /I /Y
    echo ✅ Documents copied successfully
) else (
    echo ❌ Source documents directory not found!
    exit /b 1
)

echo 🏗️ Building Next.js application...
call npm run build

echo ✅ Build completed!
