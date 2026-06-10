"use client";

import type {DataRecord} from "@/lib/types";

import {Chip} from "@heroui/react";

const TYPE_COLORS: Record<string, string> = {
  user: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  event: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
  metric: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
};

function typeColor(type: string): string {
  return TYPE_COLORS[type] ?? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300";
}

interface SummaryHeaderProps {
  records: DataRecord[];
}

export function SummaryHeader({records}: SummaryHeaderProps) {
  const total = records.length;

  const countByType = records.reduce<Record<string, number>>((acc, r) => {
    acc[r.type] = (acc[r.type] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="rounded-xl border border-default bg-surface p-5">
      <div className="mb-3 flex items-baseline gap-3">
        <span className="text-3xl font-bold text-foreground">{total}</span>
        <span className="text-sm text-muted">total records</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {Object.entries(countByType).map(([type, count]) => (
          <span
            key={type}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${typeColor(type)}`}
          >
            <span className="capitalize">{type}</span>
            <span className="font-bold">{count}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
