import { z } from 'zod';

export const analyticsTrendsQuerySchema = z.object({
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Month must be YYYY-MM')
    .optional(),
  range: z.enum(['30d', '3m', '6m', '12m', 'ytd']).optional().default('6m'),
});

export const analyticsCategoriesQuerySchema = z.object({
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Month must be YYYY-MM')
    .optional(),
});
