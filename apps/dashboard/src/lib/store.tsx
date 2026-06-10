"use client";

import type {DataRecord} from "./types";

import React, {createContext, useCallback, useContext, useState} from "react";

import {SEED_RECORDS} from "./mock-data";

/* ------------------------------------------------------------------ */
/*  Types                                                               */
/* ------------------------------------------------------------------ */
interface StoreState {
  records: DataRecord[];
  addRecord: (record: DataRecord) => void;
}

/* ------------------------------------------------------------------ */
/*  Context                                                             */
/* ------------------------------------------------------------------ */
const StoreContext = createContext<StoreState | null>(null);

/* ------------------------------------------------------------------ */
/*  Provider                                                            */
/* ------------------------------------------------------------------ */
export function StoreProvider({children}: {children: React.ReactNode}) {
  const [records, setRecords] = useState<DataRecord[]>(SEED_RECORDS);

  const addRecord = useCallback((record: DataRecord) => {
    setRecords((prev) => [record, ...prev]);
  }, []);

  return <StoreContext value={{records, addRecord}}>{children}</StoreContext>;
}

/* ------------------------------------------------------------------ */
/*  Hook                                                                */
/* ------------------------------------------------------------------ */
export function useStore(): StoreState {
  const ctx = useContext(StoreContext);

  if (!ctx) {
    throw new Error("useStore must be used inside <StoreProvider>");
  }

  return ctx;
}
