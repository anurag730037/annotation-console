# Annotation Console

A simple, functional annotation dashboard built with **Next.js (App Router)** and **Redux Toolkit**. It connects to a mock local server to show live task updates via WebSockets and streams real-time AI summaries using Server-Sent Events (SSE). It also supports offline caching using IndexedDB.

---

## Key Features

* **Master-Detail Layout**: A list of data labeling tasks on the left, and a detailed inspector view on the right.
* **Filtering & Pagination**: Easily search tasks by title, filter by status (Todo, QA, Done) or type (Image, Audio, Text), and page through results.
* **IndexedDB Caching**: Tasks are stored locally using the `idb` library. The dashboard loads cached tasks instantly on page load, then fetches fresh data from the server in the background.
* **Real-time Task Feed**: Listens to server status changes via WebSockets to keep task states updated on the fly.
* **AI Summary Streaming**: Dynamically fetches and streams AI processing logs using Server-Sent Events (SSE).

---

## Project Structure

* `/src` — The Next.js frontend application.
  * `/src/store` — Redux state management (slices, selectors, and React hooks).
  * `/src/components` — Reusable UI parts (`TaskList`, `TaskDetail`, `FilterBar`, and `Pagination`).
  * `/src/hooks` — Custom React hooks for WebSockets (`useTaskFeed`) and SSE (`useTaskSummary`).
  * `/src/lib` — Database helper (`db.ts`) for IndexedDB operations.
* `/server` — A simple Express & WebSocket server mock.

---

## How to Get Started

You will need two terminal windows open to run both the frontend and backend locally:

### 1. Start the Mock Server
```bash
cd server
npm install
npm run dev
```
The server will start running on [http://localhost:4000](http://localhost:4000).

### 2. Start the Frontend Application
In the root directory of the project:
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the console.
