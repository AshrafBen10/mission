export type RecordType = "user" | "event" | "metric" | string;

export interface DataRecord {
  id: string;
  type: RecordType;
  createdAt: string; // ISO timestamp
  data: Record<string, unknown>;
}
