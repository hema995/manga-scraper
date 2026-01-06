import { db } from "./db";
import { importLogs, type InsertImportLog, type ImportLog } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getImportLogs(): Promise<ImportLog[]>;
  createImportLog(log: InsertImportLog): Promise<ImportLog>;
}

export class DatabaseStorage implements IStorage {
  async getImportLogs(): Promise<ImportLog[]> {
    return await db.select().from(importLogs).orderBy(desc(importLogs.createdAt));
  }

  async createImportLog(log: InsertImportLog): Promise<ImportLog> {
    const [newLog] = await db.insert(importLogs).values(log).returning();
    return newLog;
  }
}

export const storage = new DatabaseStorage();
