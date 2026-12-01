import { z } from 'zod';
import { CATEGORIES } from '../constants/categories.js';

export const objectIdParamSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format'),
});

export const createTransactionSchema = z.object({
  type: z.enum(['income', 'expense'], {
    required_error: 'Transaction type must be income or expense',
  }),
  amount: z.coerce
    .number({ invalid_type_error: 'Amount must be a number' })
    .positive('Amount must be greater than 0')
    .max(1_000_000_000, 'Amount is too large'),
  category: z.enum(CATEGORIES, {
    required_error: 'Invalid category',
  }),
  note: z.string().trim().max(240, 'Note must be at most 240 characters').optional().default(''),
  date: z.coerce.date({ invalid_type_error: 'Invalid date' }).optional(),
  paymentMethod: z
    .string()
    .trim()
    .min(1)
    .max(80)
    .optional()
    .default('UPI (Google Pay)'),
});

export const updateTransactionSchema = createTransactionSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const listTransactionsQuerySchema = z.object({
  type: z.enum(['all', 'income', 'expense']).optional().default('all'),
  category: z.string().trim().optional().default('all'),
  paymentMethod: z.string().trim().optional().default('all'),
  search: z.string().trim().max(120).optional().default(''),
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Month must be YYYY-MM')
    .optional(),
  startDate: z.string().trim().optional(),
  endDate: z.string().trim().optional(),
  sort: z.enum(['newest', 'oldest', 'amount']).optional().default('newest'),
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(8),
});

export const dashboardSummaryQuerySchema = z.object({
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Month must be YYYY-MM')
    .optional(),
});
