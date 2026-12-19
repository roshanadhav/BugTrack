# BugTrack – Bug Tracking System

A lightweight MERN application for reporting, prioritizing and tracking software bugs from one dashboard.

## Problem statement
Small teams often track bugs in chat threads or spreadsheets, so severity, status and history get lost. BugTrack provides one searchable place to report bugs, set severity and move them from Open to Resolved.

## Features
- Dashboard cards: Total, Open, In Progress, Resolved (computed from MongoDB with an aggregation)
- Create, view, edit and delete bugs; delete asks for confirmation
- Status changes through the edit form
- Search by title/description; filter by severity and status; clear filters
- Loading indicators, empty states, error messages, success toasts
- Responsive layout (sidebar + table on desktop, top bar + cards on mobile)

## Technology stack
React 18 + Vite, Tailwind CSS 3, Axios, Lucide React · Node.js + Express 4, Helmet, CORS · MongoDB Atlas + Mongoose

## Architecture
```
React (Vite) ──Axios──▶ Express REST API ──Mongoose──▶ MongoDB Atlas
 components             routes → controllers → models
 services/bugService    middleware/errorHandler
```

## Project structure
```
server/  config/db.js  models/Bug.js  controllers/bugController.js
         routes/bugRoutes.js  middleware/errorHandler.js  server.js  .env
client/  src/components/{Navbar,Dashboard,BugForm,BugList,BugCard}.jsx
         src/services/bugService.js  src/{App,main}.jsx  src/index.css  .env
```

## MongoDB Atlas configuration
1. Create a free account at https://cloud.mongodb.com and create a free **M0** cluster.
2. **Database Access** → Add Database User (username + password; avoid `@ : /` in the password or URL-encode it).
3. **Network Access** → Add IP Address → your current IP (or `0.0.0.0/0` for development only).
4. **Database** → Connect → Drivers → copy the `mongodb+srv://...` string.
5. Put it in `server/.env` as `MONGO_URI`, replacing `<username>`, `<password>`, and adding the database name (`/bugtrack`) before the `?`.

## Environment variables
| File | Variable | Example |
|---|---|---|
| server/.env | `MONGO_URI` | `mongodb+srv://user:pass@cluster0.xxxx.mongodb.net/bugtrack?retryWrites=true&w=majority` |
| server/.env | `PORT` | `5000` |
| server/.env | `CLIENT_URL` | `http://localhost:5173` (comma-separate multiple origins) |
| client/.env | `VITE_API_URL` | `http://localhost:5000/api` |

`.env` is git-ignored; commit only the `.env.example` files.

## Installation and running
```bash
# Terminal 1 – backend
cd server
npm install
npm run dev          # http://localhost:5000

# Terminal 2 – frontend
cd client
npm install
npm run dev          # http://localhost:5173
```
Health check: `curl http://localhost:5000/api/health`

## API documentation
All responses are JSON: `{ success, message?, data, ... }`.

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/api/bugs?search=&severity=&status=` | List bugs (newest first) plus `stats` for the whole collection | 200 |
| GET | `/api/bugs/:id` | Get one bug | 200 |
| POST | `/api/bugs` | Create `{title, description, severity?}` | 201 |
| PUT | `/api/bugs/:id` | Update any of `title, description, severity, status` | 200 |
| DELETE | `/api/bugs/:id` | Delete a bug | 200 |

Errors: `400` validation or invalid ID, `404` bug/route not found, `500` unexpected error.

Example:
```bash
curl -X POST http://localhost:5000/api/bugs -H "Content-Type: application/json" \
  -d '{"title":"Login fails on Safari","description":"Button does nothing","severity":"High"}'
```

## Manual test checklist
Tick these off as you verify them against your Atlas database.
- [ ] Server logs "MongoDB connected"
- [ ] POST creates a bug (201); title under 3 chars → 400; missing description → 400
- [ ] GET list / GET by id; `GET /api/bugs/abc` → 400; unknown valid id → 404
- [ ] PUT edits fields and changes status; invalid status → 400
- [ ] DELETE removes the bug; dashboard counts update
- [ ] Search, severity filter, status filter, clear filters, empty state
- [ ] Stop the API → UI shows an error with a retry button

## Screenshots
_Add screenshots here: dashboard, create form, filtered list, mobile view._

## Known limitations
- No authentication, assignees, comments or pagination (out of scope)
- Stats and filters run on the full collection; very large datasets would need pagination
- No automated test suite; verification is manual (checklist above)

## AI development experience
_Record only what you actually did with the Code0 VS Code extension. Do not fill this in from assumptions._

| Phase | Prompt(s) given | What the tool produced | What I verified or changed | Outcome |
|---|---|---|---|---|
| 1. Architecture planning | | | | |
| 2. Mongoose schema development | | | | |
| 3. REST API implementation | | | | |
| 4. Debugging and integration | | | | |
| 5. Code review and testing | | | | |

Reflection (what worked, what needed correction, time saved):
