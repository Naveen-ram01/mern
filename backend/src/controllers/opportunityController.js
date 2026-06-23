import { validationResult } from 'express-validator';
import Opportunity from '../models/Opportunity.js';

const sendValidation = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) { res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() }); return true; }
  return false;
};
const editableFields = ['customerName','contactName','contactEmail','contactPhone','requirement','estimatedValue','stage','priority','nextFollowUpDate','notes'];

export const createOpportunity = async (req, res) => {
  if (sendValidation(req, res)) return;
  const payload = {};
  editableFields.forEach(k => { if (req.body[k] !== undefined) payload[k] = req.body[k]; });
  const opportunity = await Opportunity.create({ ...payload, owner: req.user._id });
  await opportunity.populate('owner', 'name email');
  res.status(201).json(opportunity);
};

export const getOpportunities = async (req, res) => {
  const { stage, priority, search } = req.query;
  const filter = {};
  if (stage) filter.stage = stage;
  if (priority) filter.priority = priority;
  if (search) filter.$or = [
    { customerName: { $regex: search, $options: 'i' } },
    { requirement: { $regex: search, $options: 'i' } }
  ];
  const opportunities = await Opportunity.find(filter).populate('owner', 'name email').sort({ createdAt: -1 });
  res.json(opportunities);
};

export const getOpportunity = async (req, res) => {
  const opportunity = await Opportunity.findById(req.params.id).populate('owner', 'name email');
  if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
  res.json(opportunity);
};

export const updateOpportunity = async (req, res) => {
  if (sendValidation(req, res)) return;
  const opportunity = await Opportunity.findById(req.params.id);
  if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
  if (opportunity.owner.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'You can update only your opportunities' });
  editableFields.forEach(k => { if (req.body[k] !== undefined) opportunity[k] = req.body[k]; });
  await opportunity.save();
  await opportunity.populate('owner', 'name email');
  res.json(opportunity);
};

export const deleteOpportunity = async (req, res) => {
  const opportunity = await Opportunity.findById(req.params.id);
  if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
  if (opportunity.owner.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'You can delete only your opportunities' });
  await opportunity.deleteOne();
  res.json({ message: 'Opportunity deleted' });
};
