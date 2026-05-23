# Expense Tracker

Full-stack expense tracker with a TypeScript/Express backend, React frontend, MongoDB, and Nginx reverse proxy.

## Docker Stack

The compose file lives in `backend/docker-compose.yml` because the backend already owned the original Docker setup. It now builds the frontend from `../frontend` and mounts the shared Nginx config from `../nginx`.

```bash
cd backend
docker-compose up --build
```

Open the app at:

```text
http://localhost:8080
```

Nginx routes browser traffic like this:

- `/` -> frontend static app
- `/api/*` -> backend API
- `/health` -> backend health check

The backend is still exposed directly at `http://localhost:8000` for debugging.
