# System Architecture: Medical Cost Prediction App

This document outlines the architectural design and data flow of the Medical Cost Prediction application. The system is designed as a modern, decoupled full-stack application.

## High-Level Architecture Diagram

```mermaid
graph TD
    subgraph Frontend [React Application - Client Side]
        UI[User Interface / Form]
        State[React State Management]
        UI <--> State
    end

    subgraph Backend [FastAPI Application - Server Side]
        API[FastAPI Router - /predict]
        Validation[Pydantic Validation]
        Logic[Dummy Prediction Logic / Future ML Model]
        ORM[SQLAlchemy ORM]
        
        API --> Validation
        Validation --> Logic
        Logic --> ORM
    end

    subgraph Database [Storage Layer]
        SQLite[(SQLite Database)]
        Alembic[Alembic Migrations]
        Alembic -.-> SQLite
    end

    %% Connections
    State -- HTTP POST JSON --> API
    API -- HTTP 200 OK (JSON) --> State
    ORM <--> SQLite
```

## 1. Frontend Architecture (React + Vite)
- **Framework**: React initialized with Vite for rapid development and optimized builds.
- **Styling**: Premium Vanilla CSS (`index.css`) utilizing CSS variables for consistent theming (glassmorphism, dark mode colors).
- **State Management**: Uses native React hooks (`useState`) to track the form data and network loading states.
- **Communication**: Uses the native `fetch` API to make asynchronous HTTP POST requests to the backend server.

## 2. Backend Architecture (FastAPI + Python)
- **Web Framework**: FastAPI handles HTTP requests, providing automatic OpenAPI documentation and fast asynchronous execution.
- **Data Validation Layer**: Pydantic `BaseModel` schemas (`schemas.py`) strictly define and validate the incoming request payloads ensuring the backend never processes malformed data.
- **Business Logic Layer**: Currently implements a dummy prediction algorithm inside the `/predict` route (`main.py`). This is structured so it can be easily swapped out for a loaded Scikit-Learn or PyTorch/TensorFlow ML model in the future.
- **Dependency Injection**: Uses FastAPI's `Depends` for database session management ensuring connections are safely closed after every request.

## 3. Database Layer (SQLite + SQLAlchemy)
- **Database Engine**: A local SQLite database (`medical_cost.db`) is used for simplicity and zero-configuration setup.
- **Object-Relational Mapping (ORM)**: SQLAlchemy maps the Python `PredictionRecord` model (`models.py`) to the SQL tables, preventing the need to write raw SQL.
- **Migration Management**: Alembic tracks changes to the SQLAlchemy models and applies versioned schema changes (migrations) to the SQLite database.

## 4. Mono-repo Setup
Both the `frontend/` and `backend/` directories reside in a single Git repository ("mono-repo" style). A single `./start.sh` script orchestrates the startup of both servers in the background by managing their respective process groups.
