@echo off
set /p clean="Do you want to perform a clean rebuild? (y/n): "
echo Starting CommunityConnect...
echo Opening browser to http://localhost:5173...
start http://localhost:5173
if /i "%clean%"=="y" (
    docker compose down -v
    docker compose up --build
) else (
    docker compose up --build
)
pause
