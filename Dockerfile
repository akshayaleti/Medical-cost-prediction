# Stage 1: Build the React frontend
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ .
RUN npm run build

# Stage 2: Build the FastAPI backend
FROM python:3.10-slim
WORKDIR /app

# Install poetry
RUN pip install poetry

# Copy backend dependencies
COPY backend/pyproject.toml backend/poetry.lock* ./backend/
WORKDIR /app/backend
RUN poetry config virtualenvs.create false && poetry install --no-root --no-interaction --no-ansi

# Copy the model and other necessary root files
WORKDIR /app
COPY medical_cost_model.joblib .
COPY input_schema.json .

# Copy backend code
COPY backend/ ./backend/

# Copy built frontend from Stage 1 into the backend's static directory
COPY --from=frontend-builder /app/frontend/dist ./backend/static

WORKDIR /app/backend

# Expose port
EXPOSE 8000

# Start server
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
