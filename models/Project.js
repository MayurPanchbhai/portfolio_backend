import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    short_description: { type: String, required: true },
    full_description: { type: String },
    problem_statement: { type: String },
    solution: { type: String },
    category: { type: String, required: true },
    role: { type: String, required: true },
    technologies: [{ type: String }],
    features: [{ type: String }],
    project_image: { type: String, default: '' },
    gallery: [{ type: String }],
    live_url: { type: String, default: '' },
    github_url: { type: String, default: '' },
    project_status: { type: String, enum: ['Completed', 'In Progress', 'Live', 'Archived'], default: 'Live' },
    is_featured: { type: Boolean, default: false },
    display_order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
