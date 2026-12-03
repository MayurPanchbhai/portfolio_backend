import express from 'express';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { uploadToCloudinary } from '../config/cloudinary.js';

import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Experience from '../models/Experience.js';
import Education from '../models/Education.js';
import Skill from '../models/Skill.js';
import Service from '../models/Service.js';
import CreativeWork from '../models/CreativeWork.js';
import SocialLink from '../models/SocialLink.js';
import ContactMessage from '../models/ContactMessage.js';

const router = express.Router();

// All admin routes are protected
router.use(protect);

// @route   GET /api/admin/stats
router.get('/stats', async (req, res) => {
  try {
    const [projects, experience, skills, messages, unreadMessages, creativeWork] = await Promise.all([
      Project.countDocuments(),
      Experience.countDocuments(),
      Skill.countDocuments(),
      ContactMessage.countDocuments(),
      ContactMessage.countDocuments({ status: 'unread' }),
      CreativeWork.countDocuments(),
    ]);
    res.json({ projects, experience, skills, messages, unreadMessages, creativeWork });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/admin/upload
// @desc    Upload image, video, or PDF to Cloudinary
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' });
    }
    const folder = req.body.folder || 'mayur-portfolio';
    const isVideo = req.file.mimetype.startsWith('video/');
    const isPdf = req.file.mimetype === 'application/pdf';
    const resourceType = isVideo ? 'video' : isPdf ? 'raw' : 'image';

    const result = await uploadToCloudinary(req.file.buffer, folder, resourceType);
    res.json({
      url: result.secure_url,
      public_id: result.public_id,
      resource_type: result.resource_type,
    });
  } catch (error) {
    console.error('Cloudinary upload failed:', {
      message: error.message,
      http_code: error.http_code,
      name: error.name,
    });
    res.status(error.http_code || 500).json({
      message: 'Cloudinary upload failed',
      error: error.message,
      cloudinary_http_code: error.http_code || null,
    });
  }
});

// PROFILE
router.put('/profile', async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create(req.body);
    } else {
      Object.assign(profile, req.body);
      await profile.save();
    }
    res.json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PROJECTS CRUD
router.post('/projects', async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/projects/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/projects/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// EXPERIENCE CRUD
router.post('/experience', async (req, res) => {
  try {
    const exp = await Experience.create(req.body);
    res.status(201).json(exp);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/experience/:id', async (req, res) => {
  try {
    const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!exp) return res.status(404).json({ message: 'Experience not found' });
    res.json(exp);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/experience/:id', async (req, res) => {
  try {
    const exp = await Experience.findByIdAndDelete(req.params.id);
    if (!exp) return res.status(404).json({ message: 'Experience not found' });
    res.json({ message: 'Experience deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// EDUCATION CRUD
router.post('/education', async (req, res) => {
  try {
    const edu = await Education.create(req.body);
    res.status(201).json(edu);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/education/:id', async (req, res) => {
  try {
    const edu = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!edu) return res.status(404).json({ message: 'Education not found' });
    res.json(edu);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/education/:id', async (req, res) => {
  try {
    const edu = await Education.findByIdAndDelete(req.params.id);
    if (!edu) return res.status(404).json({ message: 'Education not found' });
    res.json({ message: 'Education deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// SKILLS CRUD
router.post('/skills', async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json(skill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/skills/:id', async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    res.json(skill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/skills/:id', async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    res.json({ message: 'Skill deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// SERVICES CRUD
router.post('/services', async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/services/:id', async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/services/:id', async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATIVE WORK CRUD
router.post('/creative-work', async (req, res) => {
  try {
    const { title, description, category, thumbnail_url, media_url, external_url, tools, is_featured } = req.body;
    const work = await CreativeWork.create({
      title,
      description,
      category,
      thumbnail_url: thumbnail_url || '',
      media_url: media_url || '',
      external_url: external_url || '',
      tools,
      is_featured,
    });
    res.status(201).json(work);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/creative-work/:id', async (req, res) => {
  try {
    const { title, description, category, thumbnail_url, media_url, external_url, tools, is_featured } = req.body;
    const updates = { title, description, category, external_url, tools, is_featured };
    if (thumbnail_url !== undefined) updates.thumbnail_url = thumbnail_url;
    if (media_url !== undefined) updates.media_url = media_url;
    const work = await CreativeWork.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!work) return res.status(404).json({ message: 'Creative work not found' });
    res.json(work);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/creative-work/:id', async (req, res) => {
  try {
    const work = await CreativeWork.findByIdAndDelete(req.params.id);
    if (!work) return res.status(404).json({ message: 'Creative work not found' });
    res.json({ message: 'Creative work deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// SOCIAL LINKS CRUD
router.get('/social-links', async (req, res) => {
  try {
    const links = await SocialLink.find();
    res.json(links);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/social-links', async (req, res) => {
  try {
    const link = await SocialLink.create(req.body);
    res.status(201).json(link);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/social-links/:id', async (req, res) => {
  try {
    const link = await SocialLink.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!link) return res.status(404).json({ message: 'Social link not found' });
    res.json(link);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/social-links/:id', async (req, res) => {
  try {
    await SocialLink.findByIdAndDelete(req.params.id);
    res.json({ message: 'Social link deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CONTACT MESSAGES
router.get('/messages', async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/messages/:id', async (req, res) => {
  try {
    const msg = await ContactMessage.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!msg) return res.status(404).json({ message: 'Message not found' });
    res.json(msg);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/messages/:id', async (req, res) => {
  try {
    await ContactMessage.findByIdAndDelete(req.params.id);
    res.json({ message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
