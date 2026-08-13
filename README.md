# AI Data Analytics Platform

An AI-powered analytics platform that translates natural-language questions into SQL and provides real-time dashboard visualizations.

## Tech Stack
* **Frontend**: React (Vite), Recharts, Lucide Icons
* **Backend**: Spring Boot, Java 17, Spring Security
* **Database**: PostgreSQL (Docker)
* **Architecture**: Modular MCP Integrations, Role-Based Access Control

## Getting Started

### 1. Database (PostgreSQL via Docker)
```bash
cd ~/Desktop/proj2
docker compose up -d
```

### 2. Backend (Spring Boot)
Make sure you have Java 17 installed.
```bash
cd ~/Desktop/proj2/backend
./gradlew bootRun
```
*The backend runs on port 8081.*

### 3. Frontend (React)
```bash
cd ~/Desktop/proj2/frontend
npm run dev
```
*The frontend will run on port 5173 (or 5174).*

## Features
- **Natural Language to SQL**: Users can type questions like "Show me monthly revenue for 2023" and the system translates it to SQL automatically.
- **Dynamic Dashboards**: Real-time rendering of charts based on the dynamically generated data.
- **Role-Based Access Control**: Secure endpoints via Spring Security.
