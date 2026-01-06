import { pgTable, text, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const importLogs = pgTable("import_logs", {
  id: serial("id").primaryKey(),
  mangaTitle: text("manga_title").notNull(),
  slug: text("slug").notNull(),
  status: text("status").notNull(), // 'success', 'failed', 'skipped'
  message: text("message"),
  details: jsonb("details"), // Store any extra error info or stats
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertImportLogSchema = createInsertSchema(importLogs).omit({ id: true, createdAt: true });

// === TYPES ===
export type ImportLog = typeof importLogs.$inferSelect;
export type InsertImportLog = z.infer<typeof insertImportLogSchema>;

// === API DATA TYPES ===
export const MangaSchema = z.object({
  id: z.string(),
  title: z.string(),
  altTitle: z.string().optional(),
  slug: z.string(),
  url: z.string(),
  coverUrl: z.string().optional(),
  genres: z.array(z.string()),
  state: z.string().optional(),
});
export type Manga = z.infer<typeof MangaSchema>;

export const ChapterSchema = z.object({
  id: z.string(),
  number: z.number().or(z.string()), // Sometimes scraping returns strings
  title: z.string(),
  url: z.string(),
});
export type Chapter = z.infer<typeof ChapterSchema>;

export const MangaDetailsSchema = MangaSchema.extend({
  description: z.string().optional(),
  chapters: z.array(ChapterSchema),
});
export type MangaDetails = z.infer<typeof MangaDetailsSchema>;

// Request Types
export const ImportConfigSchema = z.object({
  language: z.string().default('en'),
  maxPages: z.number().default(5),
});
export type ImportConfig = z.infer<typeof ImportConfigSchema>;

export const CreateZipRequestSchema = z.object({
  chapters: z.array(z.string()),
});

export const LunarUploadRequestSchema = z.object({
  metadata: z.object({
    slug: z.string(),
    title: z.string(),
    altTitle: z.string().optional(),
    description: z.string().optional(),
    genres: z.array(z.string()),
    language: z.string(),
    upload_mode: z.string().default('multi_flat'),
    state: z.string().default('completed'),
  }),
  zipBuffer: z.string(), // Base64 string
});
