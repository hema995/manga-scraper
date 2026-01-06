import { z } from 'zod';
import { insertImportLogSchema, importLogs, MangaSchema, MangaDetailsSchema, ImportConfigSchema, CreateZipRequestSchema, LunarUploadRequestSchema } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  bato: {
    completed: {
      method: 'GET' as const,
      path: '/api/bato/completed',
      input: z.object({
        lang: z.string().default('en'),
        page: z.coerce.number().default(1),
      }),
      responses: {
        200: z.object({
          success: z.boolean(),
          page: z.number(),
          count: z.number(),
          data: z.array(MangaSchema),
        }),
      },
    },
    manga: {
      method: 'GET' as const,
      path: '/api/bato/manga/:id',
      responses: {
        200: z.object({
          success: z.boolean(),
          data: MangaDetailsSchema,
        }),
      },
    },
    chapterImages: {
      method: 'GET' as const,
      path: '/api/bato/chapter/:id/images',
      responses: {
        200: z.object({
          success: z.boolean(),
          count: z.number(),
          images: z.array(z.string()),
        }),
      },
    },
    createZip: {
      method: 'POST' as const,
      path: '/api/bato/create-zip',
      input: CreateZipRequestSchema,
      responses: {
        200: z.any(), // Returns binary/zip content
      },
    },
  },
  lunar: {
    check: {
      method: 'GET' as const,
      path: '/api/lunar/check/:slug',
      responses: {
        200: z.object({
          success: z.boolean(),
          exists: z.boolean(),
        }),
      },
    },
    upload: {
      method: 'POST' as const,
      path: '/api/lunar/upload',
      input: LunarUploadRequestSchema,
      responses: {
        200: z.object({
          success: z.boolean(),
          data: z.any().optional(),
        }),
      },
    },
  },
  import: {
    start: {
      method: 'POST' as const,
      path: '/api/import/start',
      input: ImportConfigSchema,
      responses: {
        200: z.object({
          message: z.string(),
          jobId: z.string().optional(),
        }),
      },
    },
  },
  logs: {
    list: {
      method: 'GET' as const,
      path: '/api/logs',
      responses: {
        200: z.array(z.custom<typeof importLogs.$inferSelect>()),
      },
    },
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
