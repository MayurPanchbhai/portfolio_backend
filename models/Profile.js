import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    full_name: { type: String, required: true },
    professional_title: { type: String, required: true },
    hero_heading: { type: String, default: 'Building Digital Products, Web Experiences & Business Solutions.' },
    hero_subtext: { type: String },
    bio: { type: String, required: true },
    about_story: { type: String },
    location: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    profile_image: { type: String, default: '' },
    resume_url: { type: String, default: '' },
    brand_name: { type: String, default: 'Symmify' },
    brand_logo: { type: String, default: '' },
    interests: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
