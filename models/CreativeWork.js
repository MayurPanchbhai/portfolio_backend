import mongoose from 'mongoose';

const creativeWorkSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    thumbnail_url: { type: String, default: '' },
    media_url: { type: String, default: '' },
    external_url: { type: String, default: '' },
    tools: [{ type: String }],
    is_featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('CreativeWork', creativeWorkSchema);
