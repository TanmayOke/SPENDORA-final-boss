import { Router } from 'express';
import {
  createBudget,
  deleteBudget,
  listBudgets,
  updateBudget,
} from '../controllers/budgetController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createBudgetSchema,
  monthQuerySchema,
  updateBudgetSchema,
} from '../validators/budgetGoalValidators.js';
import { objectIdParamSchema } from '../validators/transactionValidators.js';

const router = Router();

router.use(requireAuth);

router.get('/', validate({ query: monthQuerySchema }), listBudgets);
router.post('/', validate({ body: createBudgetSchema }), createBudget);
router.put(
  '/:id',
  validate({ params: objectIdParamSchema, body: updateBudgetSchema }),
  updateBudget
);
router.delete('/:id', validate({ params: objectIdParamSchema }), deleteBudget);

export default router;
