# Data Dashboard Demo

A self-contained, frontend-only **Data Dashboard** built with:

- **Next.js 16** (App Router)
- **React 19** + **TypeScript**
- **HeroUI v3** components (`@heroui/react`)
- **Tailwind CSS v4**

All data is stored in-memory inside the browser. No backend, no persistence — data resets on page refresh.

---

## Running Locally

> **Prerequisites:** Node.js v20+, pnpm v10+

### 1. Install dependencies (from the monorepo root)

```bash
pnpm install --hoist
```

### 2. Build the HeroUI packages (required by the dashboard)

```bash
pnpm build
```

### 3. Start the dashboard dev server

```bash
pnpm --filter @heroui/dashboard dev
# or, from inside this folder:
cd apps/dashboard && pnpm dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.  
The root `/` redirects automatically to `/dashboard`.

---

## Features

| Feature | Details |
|---|---|
| **Mock data** | 11 seed records of 3 types: `user`, `event`, `metric` |
| **Summary header** | Total record count + count per type |
| **Records table** | Columns: ID, Type, Created At, Data preview |
| **Filter by type** | Dropdown to filter the table to a single record type |
| **Text search** | Searches across all data field values in real-time |
| **Add record** | Modal to pick a type, enter arbitrary key→value pairs, and append to the in-memory store |

---

## Architecture

```
apps/dashboard/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout; wraps with <StoreProvider>
│   │   ├── page.tsx            # Redirects / → /dashboard
│   │   ├── global.css          # Tailwind + HeroUI styles
│   │   └── dashboard/
│   │       ├── page.tsx        # Main dashboard page (filters, layout)
│   │       ├── summary-header.tsx  # Total count + per-type breakdown
│   │       ├── records-table.tsx   # Table listing all matching records
│   │       └── add-record-modal.tsx  # Form modal for adding records
│   └── lib/
│       ├── types.ts            # DataRecord type definition
│       ├── mock-data.ts        # 11 seed records (3+ types)
│       └── store.tsx           # React context + useState store
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Data Model

```ts
interface DataRecord {
  id: string;           // e.g. "usr-001"
  type: string;         // "user" | "event" | "metric" | any custom type
  createdAt: string;    // ISO 8601 timestamp
  data: Record<string, unknown>;  // arbitrary key/value fields
}
```
