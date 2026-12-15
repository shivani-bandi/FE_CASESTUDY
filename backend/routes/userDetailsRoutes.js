import express from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { getDetails, saveDetails } from '../controllers/userDetailsController.js';

const router = express.Router();

router.get('/', requireAuth, getDetails);
router.post('/', requireAuth, saveDetails);

export default router;
