# Task & Team Management Platform

A full-stack task and team management platform built with React and Express.js.

## Final architecture

- **Frontend:** React + Vite + Redux Toolkit + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Authentication:** JWT + bcryptjs
- **HTTP client:** Axios
- **Frontend hosting:** Vercel
- **Backend hosting:** Render
- **Data storage:** In-memory server-side store (no MongoDB/Mongoose dependency)

> The final submission intentionally does not require MongoDB. Users and tasks are stored in server memory, so data resets when the backend restarts or redeploys. This keeps the submitted deployment independent of an external database service.

## Features

- User registration and login
- JWT authentication and protected routes
- Remember-me login option
- Current-user endpoint
- Team/user listing
- Create, read, update and delete tasks
- Task status and priority
- Due dates
- Search, filtering, sorting and pagination
- Task statistics and chart
- Responsive dashboard UI
- Dark mode

## Project structure

```text
task-team-management/
├── client/                 # React/Vite frontend
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       ├── store/
│       └── utils/
├── server/                 # Express backend
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── store.js
│   └── server.js
├── api-collection/
├── render.yaml
└── README.md
```

## Run locally

### Backend

```bash
cd server
npm install
npm run dev
```

Create `server/.env`:

```env
PORT=5000
JWT_SECRET=change_this_to_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Create `client/.env` if required:

```env
VITE_API_URL=http://localhost:5000/api
```

## API

Health check:

`GET /api/health`

Authentication:

- `POST /api/register`
- `POST /api/login`
- `GET /api/me` (Bearer token)
- `GET /api/users` (Bearer token)

Tasks:

- `GET /api/tasks`
- `GET /api/tasks/stats`
- `GET /api/tasks/:id`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Deployment

The frontend can be deployed to Vercel with `VITE_API_URL` pointing to the deployed Render API, for example:

```env
VITE_API_URL=https://your-render-service.onrender.com/api
```

The Render backend requires `JWT_SECRET` and `CLIENT_URL` environment variables.

## Important submission note

MongoDB was removed from the final deployment because the external database connection was blocking reliable deployment. The core full-stack functionality remains available through the Express API and in-memory storage. A production version should replace the in-memory store with a persistent database.
