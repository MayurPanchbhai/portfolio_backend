import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    company_name: { type: String, required: true },
    position: { type: String, required: true },
    location: { type: String, default: '' },
    employment_type: { type: String, default: 'Full-time' },
    start_date: { type: String, required: true },
    end_date: { type: String, default: 'Present' },
    is_current: { type: Boolean, default: false },
    project_name: { type: String, default: '' },
    description: { type: String, default: '' },
    responsibilities: [{ type: String }],
    technologies: [{ type: String }],
    display_order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Experience', experienceSchema);
