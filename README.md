# Product Search App

A full-stack Node.js + Express + MySQL web application with:

- user signup/login
- session-based authentication
- protected product search page
- SQL `LIKE` based search

## Project Structure

- `config/` - database connection
- `controllers/` - request handlers
- `models/` - DB query logic
- `routes/` - route definitions
- `views/` - EJS templates (signup, login, search)
- `public/` - static assets (CSS)
- `server.js` - application entry point
- `database.sql` - database/table/sample data setup

## Prerequisites

- Node.js 18+
- Docker Desktop (or Docker Engine + Compose)

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create and configure environment variables in `.env`:

   ```env
   PORT=3000
   DB_HOST=127.0.0.1
   DB_PORT=3307
   DB_USER=app_user
   DB_PASSWORD=app_password
   DB_NAME=product_search_db
   SESSION_SECRET=replace_with_a_strong_secret
   ```

3. Start the MySQL container:

   ```bash
   npm run db:up
   ```

   This starts MySQL in Docker and automatically runs `database.sql` on first initialization.

### Full Containerized Setup (App + MySQL)

1. Start both containers:

   ```bash
   npm run docker:up
   ```

2. Open the app:

   - `http://localhost:3000/signup`
   - `http://localhost:3000/login`
   - `http://localhost:3000/search` (requires login)

3. Verify persistence:

   - Create a user from signup
   - Stop containers with `npm run docker:down`
   - Start again with `npm run docker:up`
   - Log in with the same user credentials

   If login still works after restart, data persistence is working through the `mysql_data` volume.

4. Optional automated smoke test (Windows PowerShell):

   ```powershell
   ./scripts/test-docker.ps1
   ```

   This script validates signup, login, search, and persistence after container restart.

5. Start the app:

   ```bash
   npm start
   ```

6. Open in browser:
   - `http://localhost:3000/signup`
   - `http://localhost:3000/login`
   - `http://localhost:3000/search` (requires login)

## Notes

- Passwords are securely hashed with bcrypt.
- Product search is protected and requires login.
- Basic validation and error handling are included.
- Example DB usage endpoint: `GET /db-example/products` in `routes/dbExampleRoutes.js`.
- MySQL runs in a container via `docker-compose.yml` (port `3307` on host).
- App runs in a container via `Dockerfile` and is exposed on `http://localhost:3000`.
