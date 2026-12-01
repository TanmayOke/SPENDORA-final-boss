import { Router } from 'express';
import { getDashboardSummary } from '../controllers/dashboardController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { dashboardSummaryQuerySchema } from '../validators/transactionValidators.js';

const router = Router();

router.use(requireAuth);
router.get('/summary', validate({ query: dashboardSummaryQuerySchema }), getDashboardSummary);

export default router;
