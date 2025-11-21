# Architecture Overview

## Components
- **API Server (`backend/src/server.ts`)** – Handles auth, uploads, and exposing analysis records. Uses Express + Knex (Postgres) and Multer for disk storage.
- **Background Worker (`backend/src/worker.ts`)** – Listens to the BullMQ queue, runs metadata extraction, OCR, and virus scan simulation via `processFileJob`.
- **Queue (`BullMQ`)** – Decouples user uploads from heavy processing and enables retries/monitoring.
- **PostgreSQL** – Persists users, file metadata, status history, and final JSON reports.
- **Redis** – Required by BullMQ for job brokering and deduplication.
- **Webhook Endpoint (`POST /webhook`)** – Allows external systems to be notified when analyses finish.
- **React Dashboard (`frontend`)** – Provides login, file uploads, live status polling, and report inspection.

## Data Flow
1. Authenticated user uploads a file via the React UI.
2. API saves the binary locally, inserts a `file_analyses` row, and enqueues a BullMQ job referencing the row ID.
3. Worker processes the job, updates status, and stores the JSON `report` + `metadata` back in Postgres.
4. Worker invokes the configured `WEBHOOK_URL` with the outcome payload.
5. React app polls `/api/analysis` every few seconds to keep the UI synced with backend status changes.
