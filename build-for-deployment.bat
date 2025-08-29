@echo off
echo Building website and admin dashboard for deployment...

REM Clean previous builds
echo Cleaning previous builds...
if exist dist-website rmdir /s /q dist-website
if exist dist-admin rmdir /s /q dist-admin

REM Build website
echo Building website...
call npm run build:website

REM Build admin dashboard
echo Building admin dashboard...
call npm run build:admin

REM Rename HTML files for proper hosting
echo Renaming HTML files...
cd dist-website
ren index-website.html index.html
cd ..\dist-admin
ren index-admin.html index.html
cd ..

echo.
echo ✅ Build complete!
echo.
echo 📁 Website files ready in: .\dist-website\
echo 📁 Admin dashboard files ready in: .\dist-admin\
echo.
echo 🚀 Ready for deployment:
echo    Website: Upload dist-website folder to Netlify
echo    Admin: Upload dist-admin folder to your hosting provider
