import mongoose from 'mongoose';

export const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];
export const STATUSES = ['Open', 'In Progress', 'Resolved'];

const bugSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, minlength: [3, 'Title must be at least 3 characters'] },
    description: { type: String, required: [true, 'Description is required'], trim: true },
    severity: { type: String, enum: { values: SEVERITIES, message: 'Severity must be one of: ' + SEVERITIES.join(', ') }, default: 'Medium' },
    status: { type: String, enum: { values: STATUSES, message: 'Status must be one of: ' + STATUSES.join(', ') }, default: 'Open' },
  },
  { timestamps: true }
);

export default mongoose.model('Bug', bugSchema);
