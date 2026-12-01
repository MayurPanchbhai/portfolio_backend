import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    highlights: [{ type: String }],
    icon: { type: String, default: 'Code2' },
    is_active: { type: Boolean, default: true },
    display_order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);
