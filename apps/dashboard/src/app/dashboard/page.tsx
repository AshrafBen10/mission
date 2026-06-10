"use client";

import {useMemo, useState} from "react";
import {Input, Label} from "@heroui/react";

import {useStore} from "@/lib/store";

import {AddRecordModal} from "./add-record-modal";
import {RecordsTable} from "./records-table";
import {SummaryHeader} from "./summary-header";

export default function DashboardPage() {
  const {records, addRecord} = useStore();
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const allTypes = useMemo(
    () => Array.from(new Set(records.map((r) => r.type))).sort(),
    [records],
  );

  const filtered = useMemo(() => {
    return records.filter((r) => {
      if (typeFilter !== "all" && r.type !== typeFilter) return false;
      if (search.trim()) {
        const searchLower = search.toLowerCase();
        const dataStr = JSON.stringify(r.data).toLowerCase();

        if (!dataStr.includes(searchLower) && !r.id.toLowerCase().includes(searchLower)) {
          return false;
        }
      }
      return true;
    });
  }, [records, typeFilter, search]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      {/* Page title */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Data Dashboard</h1>
          <p className="text-sm text-muted">In-memory mock data — resets on page refresh.</p>
        </div>
        <AddRecordModal existingTypes={allTypes} onAdd={addRecord} />
      </div>

      {/* Summary */}
      <div className="mb-6">
        <SummaryHeader records={records} />
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-end gap-4">
        {/* Type filter */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="type-filter">Filter by type</Label>
          <select
            className="h-9 rounded-md border border-default bg-default px-3 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            id="type-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">All types</option>
            {allTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Text search */}
        <div className="flex flex-1 flex-col gap-1.5">
          <Label htmlFor="search">Search data values</Label>
          <Input
            className="w-full"
            id="search"
            placeholder="Search across all data fields…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Results count */}
        <span className="text-sm text-muted">
          {filtered.length} of {records.length} records
        </span>
      </div>

      {/* Table */}
      <RecordsTable records={filtered} />
    </main>
  );
}
