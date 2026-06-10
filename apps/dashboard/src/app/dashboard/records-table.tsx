"use client";

import type {DataRecord} from "@/lib/types";

import {Table} from "@heroui/react";

const TYPE_COLORS: Record<string, string> = {
  user: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  event: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
  metric: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
};

function typeColor(type: string): string {
  return TYPE_COLORS[type] ?? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300";
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

/** Render data fields as readable "key: value" pairs. */
function DataPreview({data}: {data: Record<string, unknown>}) {
  const entries = Object.entries(data).slice(0, 4); // show at most 4 fields
  const extra = Object.keys(data).length - entries.length;

  return (
    <div className="flex flex-wrap gap-1">
      {entries.map(([k, v]) => (
        <span key={k} className="rounded bg-default px-1.5 py-0.5 font-mono text-xs text-muted">
          <span className="text-foreground">{k}</span>
          {": "}
          <span>{String(v)}</span>
        </span>
      ))}
      {extra > 0 && (
        <span className="rounded bg-default px-1.5 py-0.5 text-xs text-muted">+{extra} more</span>
      )}
    </div>
  );
}

interface RecordsTableProps {
  records: DataRecord[];
}

export function RecordsTable({records}: RecordsTableProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-default bg-surface py-16 text-muted">
        <p className="text-sm">No records match the current filters.</p>
      </div>
    );
  }

  return (
    <Table variant="primary">
      <Table.ScrollContainer>
        <Table.Content aria-label="Records" className="min-w-[700px]">
          <Table.Header>
            <Table.Column isRowHeader id="id" className="w-32">
              ID
            </Table.Column>
            <Table.Column id="type" className="w-28">
              Type
            </Table.Column>
            <Table.Column id="createdAt" className="w-44">
              Created At
            </Table.Column>
            <Table.Column id="data">Data Fields</Table.Column>
          </Table.Header>
          <Table.Body>
            {records.map((record) => (
              <Table.Row key={record.id} id={record.id}>
                <Table.Cell>
                  <span className="font-mono text-xs">{record.id}</span>
                </Table.Cell>
                <Table.Cell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${typeColor(record.type)}`}
                  >
                    {record.type}
                  </span>
                </Table.Cell>
                <Table.Cell>
                  <span className="text-xs text-muted">{formatDate(record.createdAt)}</span>
                </Table.Cell>
                <Table.Cell>
                  <DataPreview data={record.data} />
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}
