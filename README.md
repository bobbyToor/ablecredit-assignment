# AbleCredit File Analysis Platform

A full-stack assignment that demonstrates an end-to-end file analysis flow with secure uploads, asynchronous background processing, and a modern dashboard to review results.

## Tech Stack

- **Backend:** Node.js (Express + TypeScript), PostgreSQL, Knex, Redis, BullMQ, Multer, exifr, tesseract.js, pdf-parse, JWT auth
- **Frontend:** React + TypeScript (Vite), React Query, Axios
- **Infrastructure:** Local disk storage for uploads, background worker for processing, webhook callbacks

## Architecture Overview

```
React UI  --JWT-->  Express API  --stores--> PostgreSQL
   |                         |                |
   | upload + poll           | enqueue job    | status history
   v                         v                v
Local disk <--- Multer  BullMQ Queue  ---> Worker (EXIF + OCR + Virus Sim)
                                         |
                                         `--> Webhook callback
```

- The API authenticates users, persists file metadata, and drops jobs on a BullMQ queue.
- The worker reads files from disk, extracts EXIF + OCR text, simulates a virus scan, persists the JSON report, and pings the webhook URL.
- The React dashboard lets users upload files, monitor status transitions, and inspect the final report JSON.

## Prerequisites

- Node.js 20.19+ is recommended (Vite’s toolchain now targets Node 20). The backend code itself runs on Node 18+, but aligning versions avoids tool warnings.
- PostgreSQL 14+
- Redis 6+

## Backend Setup (`/backend`)

1. Install deps and compile types:
   ```bash
   cd backend
   npm install
   npm run migrate
   npm run seed   # optional demo user
   npm run dev    # starts API on PORT
   npm run worker # starts BullMQ worker (separate terminal)
   ```
2. Environment variables:
   - `DATABASE_URL` – Postgres connection string
   - `REDIS_URL` – Redis connection string
   - `JWT_SECRET` – signing key
   - `UPLOAD_DIR` – absolute/relative folder for uploads
   - `WEBHOOK_URL` – URL notified when jobs finish (defaults to local `/webhook`)
3. Helpful scripts:
   - `npm run lint` – TypeScript check
   - `npm run build` – emit JS to `dist/`

## Frontend Setup (`/frontend`)

1. Install and configure:
   ```bash
   cd frontend
   npm install
   npm run dev          # http://localhost:5173
   npm run build        # production assets
   ```
2. The UI polls `/analysis` every 4s to reflect status transitions in near real time.

## API Summary

| Method | Path                 | Description                                    |
| ------ | -------------------- | ---------------------------------------------- |
| `POST` | `/api/auth/register` | Register a user                                |
| `POST` | `/api/auth/login`    | Obtain JWT                                     |
| `POST` | `/api/upload`        | Upload file (multipart `file`)                 |
| `GET`  | `/api/analysis`      | List user analyses                             |
| `GET`  | `/api/analysis/:id`  | Fetch single analysis                          |
| `POST` | `/webhook`           | Webhook receiver (also used for local testing) |

Statuses transition as `UPLOADED → PROCESSING → COMPLETED/FAILED` and are stored in Postgres with full metadata + reports.

## Background Workflow

1. Upload hits `/upload`, file is saved to disk via Multer, DB row created, and a BullMQ job is enqueued.
2. Worker pulls job, marks status `PROCESSING`, and runs three async steps in parallel:
   - EXIF extraction via `exifr`
   - OCR via `tesseract.js` / `pdf-parse`
   - Mock virus scan (delay + random failure)
3. Report JSON is saved back to Postgres, webhook is fired, and UI poll sees the new status.

## Screenshots / Demo

Run both backend + worker + frontend locally, then take a screenshot of the dashboard showing at least one completed analysis and include it in your submission (e.g., `docs/ui.png`).

## Testing & Validation

- `backend`: `npm run lint` (tsc) for type safety.
- `frontend`: `npm run build` ensures the React bundle compiles (requires Node 20.19+ as noted above).

## Future Improvements

- Persist webhook delivery attempts/retries
- Chunked uploads + S3 storage abstraction
- Fine-grained role-based auth & audit logs
- Real virus scanning via ClamAV or third-party APIs
