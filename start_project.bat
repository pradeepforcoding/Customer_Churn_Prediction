@echo off
echo Starting Customer Churn Prediction Project...

echo [1/2] Starting Backend (FastAPI)...
start cmd /k "cd backend && python main.py"

echo [2/2] Starting Frontend (Vite)...
start cmd /k "cd frontend && npm run dev"

echo.
echo All services are starting!
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
pause
