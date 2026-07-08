# PromptVault

PromptVault is a full-stack personal prompt library for saving, searching, tagging, favoriting, and reusing AI prompts for tools like ChatGPT, Claude, Cursor, Codex, React, Docker, and GitHub.

## Stack

- React, TypeScript, Tailwind CSS, Vite
- ASP.NET Core Web API
- PostgreSQL
- Entity Framework Core with Npgsql
- JWT authentication
- Docker Compose

## Project Structure

```text
backend/
  PromptVault.Api/             HTTP controllers, JWT setup, API startup
  PromptVault.Application/     DTOs, service contracts, result models
  PromptVault.Domain/          User, Prompt, Tag entities
  PromptVault.Infrastructure/  EF Core DbContext, auth and prompt services
frontend/
  src/auth/                    Auth provider
  src/components/              Layout, prompt card, prompt form
  src/lib/                     API client
  src/pages/                   Login, register, dashboard, CRUD, favorites, tags
docker-compose.yml
```

## Run With Docker

1. Copy environment defaults:

```bash
cp .env.example .env
```

2. Set a strong `JWT_SECRET` in `.env`.

3. Start the stack:

```bash
docker compose up --build
```

4. Open the app:

```text
http://localhost:8080
```

The API is exposed at `http://localhost:5000/api`. PostgreSQL is exposed on `POSTGRES_PORT` from `.env` and defaults to `5432`.

## Run Locally

Start PostgreSQL first. The default connection string expects:

```text
Host=localhost;Port=5432;Database=promptvault;Username=promptvault;Password=promptvault
```

Run the API:

```bash
dotnet run --project backend/PromptVault.Api/PromptVault.Api.csproj --urls http://localhost:5000
```

Run the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/prompts?search=&tag=&favorite=`
- `GET /api/prompts/{id}`
- `POST /api/prompts`
- `PUT /api/prompts/{id}`
- `DELETE /api/prompts/{id}`
- `GET /api/tags`

All prompt and tag endpoints require `Authorization: Bearer <token>`.

## Notes

- The API creates the schema on startup with EF Core `EnsureCreatedAsync`, which keeps the first-run Docker experience simple.
- Passwords are hashed with PBKDF2.
- Prompts are scoped by authenticated user id, so users only see their own library.
- Frontend validation is paired with ASP.NET Core data annotation validation on API requests.
