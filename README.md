# Task Management System

Full-stack task management app with React, Express, and MongoDB.

## Features

- Create, edit, delete, and complete tasks
- Search tasks by title or description
- Filter tasks by Pending or Completed status
- Frontend and backend validation
- Success and error messages
- Responsive Tailwind CSS UI

## Project Structure

```text
backend/
  config/
  controllers/
  database/
  models/
  routes/
frontend/task-frontend/
  src/components/
  src/services/
```

## Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```bash
MONGO_URI=mongodb://127.0.0.1:27017/task_management
PORT=5000
```

Start the API:

```bash
npm run dev
```

## Frontend Setup

```bash
cd frontend/task-frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` unless Vite selects the next free port.

## API Endpoints

- `POST /api/tasks`
- `GET /api/tasks`
- `GET /api/tasks?search=demo&status=Pending`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Database

MongoDB is used through Mongoose. A sample export file is available at:

```text
backend/database/tasks.sample.json
```
