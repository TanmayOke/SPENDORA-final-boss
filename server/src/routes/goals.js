import { Router } from 'express';
import {
  contributeGoal,
  createGoal,
  deleteGoal,
  listGoals,
  updateGoal,
} from '../controllers/goalController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  contributeGoalSchema,
  createGoalSchema,
  updateGoalSchema,
} from '../validators/budgetGoalValidators.js';
import { objectIdParamSchema } from '../validators/transactionValidators.js';

const router = Router();

router.use(requireAuth);

router.get('/', listGoals);
router.post('/', validate({ body: createGoalSchema }), createGoal);
router.put(
  '/:id',
  validate({ params: objectIdParamSchema, body: updateGoalSchema }),
  updateGoal
);
router.patch(
  '/:id/contribute',
  validate({ params: objectIdParamSchema, body: contributeGoalSchema }),
  contributeGoal
);
router.delete('/:id', validate({ params: objectIdParamSchema }), deleteGoal);

export default router;
