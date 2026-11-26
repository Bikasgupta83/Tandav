// routes/storefrontRoutes.js
import express from 'express';
import { getStorefrontById, updateStorefrontField } from '../controllers/storefrontController.js';

const router = express.Router();

router.get('/:id', getStorefrontById);
router.patch('/:id/element', updateStorefrontField);

export default router;