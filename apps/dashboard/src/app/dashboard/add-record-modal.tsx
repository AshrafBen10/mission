"use client";

import type {DataRecord} from "@/lib/types";

import React, {useState} from "react";
import {Button, Input, Label, Modal} from "@heroui/react";

interface KeyValuePair {
  key: string;
  value: string;
}

interface AddRecordModalProps {
  onAdd: (record: DataRecord) => void;
  existingTypes: string[];
}

export function AddRecordModal({onAdd, existingTypes}: AddRecordModalProps) {
  const [type, setType] = useState("user");
  const [customType, setCustomType] = useState("");
  const [pairs, setPairs] = useState<KeyValuePair[]>([{key: "", value: ""}]);

  const allTypes = Array.from(new Set(["user", "event", "metric", ...existingTypes]));

  const addPair = () => {
    setPairs((prev) => [...prev, {key: "", value: ""}]);
  };

  const removePair = (index: number) => {
    setPairs((prev) => prev.filter((_, i) => i !== index));
  };

  const updatePair = (index: number, field: "key" | "value", val: string) => {
    setPairs((prev) => prev.map((p, i) => (i === index ? {...p, [field]: val} : p)));
  };

  const handleSubmit = (close: () => void) => {
    const resolvedType = type === "__custom__" ? (customType.trim() || "unknown") : type;

    const data: Record<string, unknown> = {};

    for (const {key, value} of pairs) {
      const k = key.trim();

      if (k) {
        // Attempt numeric coercion
        const numVal = Number(value);

        data[k] = value.trim() !== "" && !isNaN(numVal) && value.trim() !== ""
          ? numVal
          : value.trim() === "true"
            ? true
            : value.trim() === "false"
              ? false
              : value.trim();
      }
    }

    const record: DataRecord = {
      id: `${resolvedType.slice(0, 3)}-${Date.now()}`,
      type: resolvedType,
      createdAt: new Date().toISOString(),
      data,
    };

    onAdd(record);
    // Reset
    setType("user");
    setCustomType("");
    setPairs([{key: "", value: ""}]);
    close();
  };

  return (
    <Modal>
      <Button variant="primary">Add Record</Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[500px]">
            {({close}) => (
              <>
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Heading>Add New Record</Modal.Heading>
                </Modal.Header>
                <Modal.Body className="flex flex-col gap-4">
                  {/* Type selector */}
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="record-type">Record Type</Label>
                    <select
                      className="h-9 w-full rounded-md border border-default bg-default px-3 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      id="record-type"
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                    >
                      {allTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                      <option value="__custom__">Custom type…</option>
                    </select>
                  </div>

                  {type === "__custom__" && (
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="custom-type">Custom Type Name</Label>
                      <Input
                        id="custom-type"
                        placeholder="e.g. order, session, log"
                        value={customType}
                        onChange={(e) => setCustomType(e.target.value)}
                      />
                    </div>
                  )}

                  {/* Key/value pairs */}
                  <div className="flex flex-col gap-2">
                    <Label>Data Fields (key → value)</Label>
                    <div className="flex flex-col gap-2">
                      {pairs.map((pair, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Input
                            className="flex-1"
                            placeholder="key"
                            value={pair.key}
                            onChange={(e) => updatePair(i, "key", e.target.value)}
                          />
                          <span className="text-muted">→</span>
                          <Input
                            className="flex-1"
                            placeholder="value"
                            value={pair.value}
                            onChange={(e) => updatePair(i, "value", e.target.value)}
                          />
                          <button
                            aria-label="Remove field"
                            className="text-muted hover:text-foreground"
                            type="button"
                            onClick={() => removePair(i)}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                    <Button size="sm" variant="ghost" onPress={addPair}>
                      + Add Field
                    </Button>
                  </div>
                </Modal.Body>
                <Modal.Footer className="flex gap-2">
                  <Button className="flex-1" slot="close" variant="secondary">
                    Cancel
                  </Button>
                  <Button className="flex-1" variant="primary" onPress={() => handleSubmit(close)}>
                    Save Record
                  </Button>
                </Modal.Footer>
              </>
            )}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
