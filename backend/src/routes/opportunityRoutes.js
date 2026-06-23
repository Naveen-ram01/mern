import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/authMiddleware.js';
import { createOpportunity, deleteOpportunity, getOpportunities, getOpportunity, updateOpportunity } from '../controllers/opportunityController.js';
const router = express.Router();
const rules = [
  body('customerName').optional().notEmpty().withMessage('Customer name is required'),
  body('requirement').optional().notEmpty().withMessage('Requirement is required'),
  body('estimatedValue').optional({ nullable: true }).isFloat({ min: 0 }).withMessage('Estimated value must be non-negative'),
  body('stage').optional().isIn(['New','Contacted','Qualified','Proposal Sent','Won','Lost']).withMessage('Invalid stage'),
  body('priority').optional().isIn(['Low','Medium','High']).withMessage('Invalid priority')
];
router.use(protect);
router.route('/').get(getOpportunities).post([body('customerName').notEmpty().withMessage('Customer name is required'), body('requirement').notEmpty().withMessage('Requirement is required'), ...rules], createOpportunity);
router.route('/:id').get(getOpportunity).put(rules, updateOpportunity).delete(deleteOpportunity);
export default router;
