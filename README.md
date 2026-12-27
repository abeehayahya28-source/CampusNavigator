# Campus Smart Navigation & Event Planner

A full-stack web adaptation of the uploaded C++ DSA semester project. The original modules are represented with JavaScript implementations of a graph adjacency list, BFS, DFS, Dijkstra + custom min-heap, event min-heap ordering, hash table with chaining, and stack-based history.

## Requirements
- Node.js 20+
- PostgreSQL 14+

## 1. Create the database
Create a PostgreSQL database named `campus_navigator`. The server creates the tables from `server/sql/schema.sql` when it starts.

## 2. Configure the backend
```bash
cd server
cp .env.example .env
```
Edit `.env` and set your PostgreSQL username/password in `DATABASE_URL`.

## 3. Install and run
From the project root:
```bash
npm install
npm --prefix server install
npm --prefix client install
npm run dev
```
Open http://localhost:5173. The API runs at http://localhost:5000.

## Production
`npm run build` installs both apps and builds the client; `npm start` serves the website and the API from one process on `PORT`. Set `DATABASE_URL` to a PostgreSQL connection string.

## 4. Load sample campus data
On an empty database, click **Load sample campus** in the overview. You can also load the sample dataset by running this once while the API is running:
```bash
curl -X POST http://localhost:5000/api/seed
```
Or use Postman with POST `/api/seed`. This loads the 10 locations and 12 roads described in the report, plus five example events. It resets existing campus data, so only use it on a fresh/test database.

## DSA modules
- `server/src/algorithms.js`: graph creation, Dijkstra, BFS fewest-stops, DFS connectivity, min-heap event ordering.
- `server/src/structures.js`: custom min-heap, hash table with chaining, and stack.
- `server/src/index.js`: REST API, PostgreSQL persistence and application routes.
- `client/src/main.jsx`: React interface and pages.

## API overview
- `GET /api/dashboard`
- `POST /api/seed`
- `POST /api/locations`, `DELETE /api/locations/:id`
- `POST /api/roads`, `PATCH /api/roads/:id/block`, `DELETE /api/roads/:id`
- `POST /api/routes` with `{from_id,to_id,mode:"shortest"|"fewest"}`
- `POST /api/events`, `DELETE /api/events/:id`
- `GET /api/search?q=library`
- `GET /api/connectivity`
- `POST /api/events/:id/route` with `{from_id}` (route-to-event and on-time estimate)
- `GET /api/history`, `POST /api/undo`

## Notes / next improvements
The route history and undo stack are in-memory for this first implementation (the campus map and events are persisted in PostgreSQL). Add authentication/roles, durable audit history, undo for deletes, and a real geographic campus floor/map image before production deployment. Map node positions are illustrative, not real campus coordinates.
