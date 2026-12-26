import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

export type LeadType = "early-access" | "contact";

export interface StoredLeadRecord {
  id: string;
  type: LeadType;
  dedupeKey: string;
  submittedAt: string;
  payload: Record<string, unknown>;
  storageMode: "file" | "memory";
}

export interface LeadRepository {
  save(
    type: LeadType,
    dedupeKey: string,
    payload: Record<string, unknown>
  ): Promise<{ record: StoredLeadRecord; duplicate: boolean }>;
}

const memoryStore: StoredLeadRecord[] = [];
const LEADS_DIR = path.join(process.cwd(), "data", "leads");

class MemoryLeadRepository implements LeadRepository {
  async save(type: LeadType, dedupeKey: string, payload: Record<string, unknown>) {
    const existing = memoryStore.find((r) => r.type === type && r.dedupeKey === dedupeKey);
    if (existing) {
      return { record: existing, duplicate: true };
    }
    const record: StoredLeadRecord = {
      id: crypto.randomUUID(),
      type,
      dedupeKey,
      submittedAt: new Date().toISOString(),
      payload,
      storageMode: "memory",
    };
    memoryStore.push(record);
    return { record, duplicate: false };
  }
}

class FileLeadRepository implements LeadRepository {
  private getFilePath(type: LeadType) {
    return path.join(LEADS_DIR, `${type}.json`);
  }

  async readAll(type: LeadType): Promise<StoredLeadRecord[]> {
    try {
      const content = await fs.readFile(this.getFilePath(type), "utf-8");
      const parsed = JSON.parse(content);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  async save(type: LeadType, dedupeKey: string, payload: Record<string, unknown>) {
    await fs.mkdir(LEADS_DIR, { recursive: true });
    const records = await this.readAll(type);
    const existing = records.find((r) => r.dedupeKey === dedupeKey);
    if (existing) {
      return { record: existing, duplicate: true };
    }

    const record: StoredLeadRecord = {
      id: crypto.randomUUID(),
      type,
      dedupeKey,
      submittedAt: new Date().toISOString(),
      payload,
      storageMode: "file",
    };

    records.push(record);
    await fs.writeFile(this.getFilePath(type), JSON.stringify(records, null, 2), "utf-8");
    return { record, duplicate: false };
  }
}

export function getLeadRepository(): LeadRepository {
  const mode = process.env.LEAD_STORAGE_MODE || "file";
  if (mode === "memory") {
    return new MemoryLeadRepository();
  }
  return new FileLeadRepository();
}

export function createDedupeKey(parts: string[]): string {
  const normalized = parts.map((p) => p.trim().toLowerCase()).join("|");
  return crypto.createHash("sha256").update(normalized).digest("hex").slice(0, 24);
}
