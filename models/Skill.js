import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    skill_name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    icon: { type: String, default: '' },
    display_order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
