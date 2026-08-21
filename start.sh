#!/bin/bash

# Trap SIGINT (Ctrl+C) and SIGTERM to kill all child processes in this process group
trap "echo -e '\nStopping all servers...'; kill 0" SIGINT SIGTERM

echo "Starting Backend (FastAPI)..."
(cd backend && poetry run uvicorn main:app --reload --port 8000) &

echo "Starting Frontend (React)..."
(cd frontend && npm run dev) &

echo ""
echo "========================================="
echo "Both servers are starting!"
echo "Backend API: http://localhost:8000"
echo "Frontend App: http://localhost:5173"
echo "Press Ctrl+C to stop both servers."
echo "========================================="
echo ""

# Wait for any background process to exit
wait
