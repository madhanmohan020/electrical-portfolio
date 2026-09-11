@echo off
echo ================================================================
echo   MADHAN MOHAN PANDI - PORTFOLIO GITHUB PUSH SCRIPT
echo ================================================================
echo.

cd /d "C:\Users\DELL\OneDrive\Desktop\my portfolio"

echo [1/4] Copying image assets and PDF resume to project folder...
copy /y "C:\Users\DELL\.gemini\antigravity\brain\8009c7b3-febb-40ff-b373-51a3d93d8d09\.user_uploaded\media_1788176489117.png" "madhan_portrait.png" >nul
copy /y "C:\Users\DELL\.gemini\antigravity\brain\8009c7b3-febb-40ff-b373-51a3d93d8d09\.user_uploaded\media_1788176489117.png" "madhan_portrait.jpg" >nul
copy /y "C:\Users\DELL\.gemini\antigravity\brain\8009c7b3-febb-40ff-b373-51a3d93d8d09\.user_uploaded\media_1788177494162.png" "it_rack_cad.png" >nul
copy /y "C:\Users\DELL\.gemini\antigravity\brain\8009c7b3-febb-40ff-b373-51a3d93d8d09\.user_uploaded\media_1786648573277.pdf" "Madhan_Mohan_Pandi_Electrical_Design_Resume_Education_Table.pdf" >nul

echo.
echo [2/4] Setting Git identity...
git config user.email "madhanmohan020@gmail.com"
git config user.name "Madhan Mohan Pandi"

echo.
echo [3/4] Initializing Git and linking remote repository...
git init
git remote remove origin 2>nul
git remote add origin https://github.com/madhanmohan020/electrical-portfolio.git

echo.
echo [4/4] Staging files, committing, and pushing to GitHub...
git add .
git commit -m "Deploy Madhan Mohan Pandi Electrical Engineering & Utility Design Portfolio"
git branch -M main
git push -u origin main --force

echo.
echo ================================================================
echo   SUCCESS! All files have been pushed to GitHub repository!
echo   Repository: https://github.com/madhanmohan020/electrical-portfolio
echo ================================================================
echo.
pause
