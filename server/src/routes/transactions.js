import { Router } from 'express';
import {
  createTransaction,
  deleteTransaction,
  listTransactions,
  updateTransaction,
} from '../controllers/transactionController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createTransactionSchema,
  listTransactionsQuerySchema,
  objectIdParamSchema,
  updateTransactionSchema,
} from '../validators/transactionValidators.js';

const router = Router();

router.use(requireAuth);

router.get('/', validate({ query: listTransactionsQuerySchema }), listTransactions);
router.post('/', validate({ body: createTransactionSchema }), createTransaction);
router.put(
  '/:id',
  validate({ params: objectIdParamSchema, body: updateTransactionSchema }),
  updateTransaction
);
router.delete('/:id', validate({ params: objectIdParamSchema }), deleteTransaction);

export default router;
