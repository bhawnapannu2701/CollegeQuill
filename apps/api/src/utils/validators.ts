import { z } from "zod";

// Common validators shared by routes. Extend as needed.
export const IdParam = z.object({
  id: z.string().min(1)
});

export const PaginationQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  sort: z.enum(["new", "top"]).optional()
});

export const SearchQuery = z.object({
  q: z.string().optional(),
  subject: z.string().optional(),
  semester: z.string().optional(),
  tags: z.string().optional() // comma-separated; routes split to string[]
});
