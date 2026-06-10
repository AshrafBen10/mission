import type {DataRecord} from "./types";

export const SEED_RECORDS: DataRecord[] = [
  // --- Users (4 records) ---
  {
    id: "usr-001",
    type: "user",
    createdAt: "2024-01-15T09:22:10Z",
    data: {
      name: "Alice Nguyen",
      email: "alice@example.com",
      role: "admin",
      verified: true,
      plan: "pro",
    },
  },
  {
    id: "usr-002",
    type: "user",
    createdAt: "2024-02-03T14:05:33Z",
    data: {
      name: "Bob Martinez",
      email: "bob@example.com",
      role: "editor",
      verified: false,
      plan: "free",
    },
  },
  {
    id: "usr-003",
    type: "user",
    createdAt: "2024-03-17T11:45:00Z",
    data: {
      name: "Carol Smith",
      email: "carol@example.com",
      role: "viewer",
      verified: true,
      plan: "team",
      company: "Acme Corp",
    },
  },
  {
    id: "usr-004",
    type: "user",
    createdAt: "2024-04-01T08:10:22Z",
    data: {
      name: "Dan Lee",
      email: "dan@example.com",
      role: "admin",
      verified: true,
      plan: "enterprise",
      mfa: "enabled",
    },
  },

  // --- Events (4 records) ---
  {
    id: "evt-001",
    type: "event",
    createdAt: "2024-01-20T16:00:00Z",
    data: {
      name: "page_view",
      page: "/docs/getting-started",
      duration_ms: 3200,
      user_id: "usr-001",
      browser: "Chrome",
    },
  },
  {
    id: "evt-002",
    type: "event",
    createdAt: "2024-02-14T10:30:45Z",
    data: {
      name: "button_click",
      page: "/pricing",
      element: "cta-upgrade",
      user_id: "usr-002",
    },
  },
  {
    id: "evt-003",
    type: "event",
    createdAt: "2024-03-05T22:11:09Z",
    data: {
      name: "api_error",
      endpoint: "/api/v1/records",
      status_code: 500,
      message: "Internal Server Error",
      request_id: "req-abc123",
    },
  },
  {
    id: "evt-004",
    type: "event",
    createdAt: "2024-04-22T07:55:00Z",
    data: {
      name: "signup",
      referrer: "https://google.com",
      campaign: "spring-launch",
      country: "US",
    },
  },

  // --- Metrics (3 records) ---
  {
    id: "mtr-001",
    type: "metric",
    createdAt: "2024-01-31T00:00:00Z",
    data: {
      name: "monthly_active_users",
      value: 12483,
      unit: "users",
      period: "2024-01",
      change_pct: "+8.4",
    },
  },
  {
    id: "mtr-002",
    type: "metric",
    createdAt: "2024-02-29T00:00:00Z",
    data: {
      name: "api_latency_p99",
      value: 142,
      unit: "ms",
      period: "2024-02",
      threshold: 200,
      status: "ok",
    },
  },
  {
    id: "mtr-003",
    type: "metric",
    createdAt: "2024-03-31T00:00:00Z",
    data: {
      name: "revenue_mrr",
      value: 48200,
      unit: "USD",
      period: "2024-03",
      change_pct: "+3.1",
    },
  },
];
