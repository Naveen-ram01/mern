import mongoose from 'mongoose';

const stages = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'];
const priorities = ['Low', 'Medium', 'High'];

const opportunitySchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  customerName: { type: String, required: true, trim: true },
  contactName: { type: String, trim: true },
  contactEmail: { type: String, trim: true },
  contactPhone: { type: String, trim: true },
  requirement: { type: String, required: true, trim: true },
  estimatedValue: { type: Number, default: 0, min: 0 },
  stage: { type: String, enum: stages, default: 'New' },
  priority: { type: String, enum: priorities, default: 'Medium' },
  nextFollowUpDate: { type: Date },
  notes: { type: String, trim: true }
}, { timestamps: true });

export default mongoose.model('Opportunity', opportunitySchema);
