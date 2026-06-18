# Task Management System

Small full-stack task management app built with React, Express, and MongoDB.

## Features

- Create, edit, delete, and mark tasks as completed
- Search by title or description
- Filter tasks by status
- Frontend and backend validation
- Success and error messages
- Responsive Tailwind CSS interface

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Axios
- Backend: Node.js, Express
- Database: MongoDB with Mongoose

## Setup

1. Install backend dependencies:

```bash
cd backend
npm install
```

2. Create `backend/.env`:

```bash
MONGO_URI=mongodb://127.0.0.1:27017/task_management
PORT=5000
```

3. Start the backend:

```bash
npm run dev
```

4. Install frontend dependencies:

```bash
cd ../frontend/task-frontend
npm install
```

5. Start the frontend:

```bash
npm run dev
```

The frontend runs on `http://localhost:5173` and the API runs on `http://localhost:5000`.

## API Endpoints

- `POST /api/tasks` - create task
- `GET /api/tasks` - get all tasks
- `GET /api/tasks?search=demo&status=Pending` - search and filter tasks
- `PUT /api/tasks/:id` - update task
- `DELETE /api/tasks/:id` - delete task

## Database Export

Sample task data is available at `backend/database/tasks.sample.json`.
