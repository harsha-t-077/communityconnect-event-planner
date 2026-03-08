@echo off
echo ==========================================
echo Starting CommunityConnect via Docker...
echo ==========================================
echo This will start MongoDB, Backend, and Frontend.
echo Make sure Docker Desktop is running!
echo.

docker compose up --build

echo.
echo ==========================================
echo Project stopped.
echo ==========================================
pause
