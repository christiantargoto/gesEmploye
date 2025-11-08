@echo off
title Lancement du projet Laravel + React
color 0a

echo =========================================
echo   DEMARRAGE DE L'API LARAVEL ET REACT
echo =========================================
echo.

:: Ouvrir le serveur Laravel
cd C:\wamp\www\larages_emp
echo 🚀 Lancement du serveur Laravel...
start cmd /k "php artisan serve"

:: Attendre 5 secondes pour que Laravel démarre
timeout /t 5 >nul

:: Ouvrir le serveur React
cd C:\wamp\www\larages_emp\react
echo ⚛️  Lancement du frontend React...
start cmd /k "npm run dev"

echo.
echo =========================================
echo   Les serveurs Laravel et React sont en cours d'exécution.
echo   Laravel : http://127.0.0.1:8000
echo   React   : http://localhost:5173
echo =========================================
pause
