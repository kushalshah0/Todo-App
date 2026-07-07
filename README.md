# Todo App

Full-stack task manager — React + Vite frontend, Node.js/Express backend, MongoDB.

**Tech:** React 18, Vite 5, Tailwind CSS 3 / Node.js, Express 4, Mongoose 8

---

## Quick Start

**Backend**
```
cd backend && npm install && npm run dev
```
Server: http://localhost:5000

**Frontend**
```
cd frontend && npm install && npm run dev
```
App: http://localhost:5173

**Prerequisite:** MongoDB running locally on port 27017

---

## API Endpoints

All responses: `{ success: true/false, ...data }`

| Method | Endpoint                    | Description               |
|--------|-----------------------------|---------------------------|
| GET    | `/api/todos`                | List all todos            |
| POST   | `/api/todos`                | Create a todo             |
| PUT    | `/api/todos/:id`            | Update text               |
| PATCH  | `/api/todos/:id/toggle`     | Toggle completed          |
| DELETE | `/api/todos/:id`            | Delete                    |
| PATCH  | `/api/todos/toggle-all`     | Toggle all                |
| PATCH  | `/api/todos/clear-completed`| Remove completed          |

---

## Frontend

**Components:** Header, TodoForm, SearchBar, FilterBar, TodoList, TodoItem, EmptyState

**Data flow:** Single `GET /api/todos` on mount. Filtering, search, and stats computed client-side via `useMemo` — zero network cost. Mutations call API then update local state directly (no refetch).
