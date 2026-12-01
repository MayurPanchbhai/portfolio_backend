import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    institution: { type: String, required: true },
    degree: { type: String, required: true },
    specialization: { type: String, required: true },
    location: { type: String, required: true },
    start_year: { type: String, default: '' },
    end_year: { type: String, required: true },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Education', educationSchema);
