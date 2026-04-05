# MSME Credit Scoring Platform

Full-stack MSME credit scoring website with:

- React + Vite frontend
- Spring Boot backend
- H2 file database by default for zero-setup local runs
- Admin dashboard, registration/login, application flow, psychometric test, transactions, score dashboard, and offer result pages

## Current Status

The project is locally runnable.

- Backend test suite passes
- Frontend lint passes
- Frontend production build passes
- Live backend smoke test returned data successfully

No third-party API keys are required for the current version.

## Tech Stack

- Frontend: React, Vite, Axios, GSAP, Recharts
- Backend: Spring Boot, Spring Web, Spring Data JPA, Spring Security, H2

## Default Ports

- Frontend dev server: `5173`
- Backend API: `8081`

If you want to change the backend port, set `SERVER_PORT`.

## Local Run

### 1. Start the backend

```powershell
cd backend\credit-system
mvn -s .mvn-local-settings.xml spring-boot:run
```

Backend URL:

```text
http://localhost:8081
```

H2 console:

```text
http://localhost:8081/h2-console
```

Recommended H2 JDBC URL:

```text
jdbc:h2:file:./data/msme-credit-platform
```

### 2. Start the frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Demo Account

- Email: `demo@kreditkaro.in`
- Password: `password123`

## Database

The backend uses JPA entity mappings and `spring.jpa.hibernate.ddl-auto=update`, so tables are created automatically on startup.

Main tables created by the backend model:

- `users`
- `applications`
- `psychometric_answers`
- `transactions`

## Frontend API Base URL

The frontend currently defaults to:

```text
http://localhost:8081/api/v1
```

You can override it with:

```text
VITE_API_BASE_URL=http://localhost:8081/api/v1
```

## Verification Commands

### Backend

```powershell
cd backend\credit-system
mvn -s .mvn-local-settings.xml test
```

### Frontend

```powershell
cd frontend
npm run lint
npm run build
```
