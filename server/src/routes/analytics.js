import { Router } from 'express';
import {
  getAnalyticsCategories,
  getAnalyticsTrends,
} from '../controllers/analyticsController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  analyticsCategoriesQuerySchema,
  analyticsTrendsQuerySchema,
} from '../validators/analyticsValidators.js';

const router = Router();

router.use(requireAuth);

router.get('/trends', validate({ query: analyticsTrendsQuerySchema }), getAnalyticsTrends);
router.get(
  '/categories',
  validate({ query: analyticsCategoriesQuerySchema }),
  getAnalyticsCategories
);

export default router;
