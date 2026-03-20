#!/bin/bash
echo "Starting Customer Churn Prediction Project..."

# Function to stop background processes on exit
trap "kill 0" EXIT

echo "[1/2] Starting Backend (FastAPI)..."
cd backend && python main.py &

echo "[2/2] Starting Frontend (Vite)..."
cd ../frontend && npm run dev &

echo ""
echo "All services are starting!"
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:3000"
echo ""

# Keep shell open
wait
