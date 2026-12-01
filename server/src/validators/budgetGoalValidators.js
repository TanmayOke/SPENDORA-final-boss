import { z } from 'zod';
import { CATEGORIES } from '../constants/categories.js';

export const monthQuerySchema = z.object({
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Month must be YYYY-MM')
    .optional(),
});

export const createBudgetSchema = z.object({
  category: z.enum(CATEGORIES, { required_error: 'Invalid category' }),
  month: z.string().regex(/^\d{4}-\d{2}$/, 'Month must be YYYY-MM'),
  limit: z.coerce
    .number({ invalid_type_error: 'Budget limit must be a number' })
    .positive('Budget limit must be greater than 0')
    .max(1_000_000_000, 'Budget limit is too large'),
});

export const updateBudgetSchema = z.object({
  limit: z.coerce
    .number({ invalid_type_error: 'Budget limit must be a number' })
    .positive('Budget limit must be greater than 0')
    .max(1_000_000_000, 'Budget limit is too large'),
});

export const createGoalSchema = z
  .object({
    title: z
      .string({ required_error: 'Goal title is required' })
      .trim()
      .min(1, 'Goal title is required')
      .max(100, 'Goal title must be at most 100 characters'),
    targetAmount: z.coerce
      .number({ invalid_type_error: 'Target amount must be a number' })
      .positive('Target amount must be greater than 0'),
    savedAmount: z.coerce
      .number({ invalid_type_error: 'Saved amount must be a number' })
      .min(0, 'Saved amount cannot be negative')
      .optional()
      .default(0),
    deadline: z.coerce.date({
      required_error: 'Deadline is required',
      invalid_type_error: 'Invalid deadline date',
    }),
  })
  .refine((data) => data.savedAmount <= data.targetAmount, {
    message: 'Initial saved amount cannot exceed target amount',
    path: ['savedAmount'],
  });

export const updateGoalSchema = z
  .object({
    title: z.string().trim().min(1).max(100).optional(),
    targetAmount: z.coerce.number().positive().optional(),
    savedAmount: z.coerce.number().min(0).optional(),
    deadline: z.coerce.date().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const contributeGoalSchema = z.object({
  amount: z.coerce
    .number({ invalid_type_error: 'Contribution amount must be a number' })
    .positive('Contribution amount must be greater than 0')
    .max(1_000_000_000, 'Contribution amount is too large'),
});
