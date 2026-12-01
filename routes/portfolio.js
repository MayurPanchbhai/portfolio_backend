import express from 'express';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Experience from '../models/Experience.js';
import Education from '../models/Education.js';
import Skill from '../models/Skill.js';
import Service from '../models/Service.js';
import CreativeWork from '../models/CreativeWork.js';
import SocialLink from '../models/SocialLink.js';

const router = express.Router();

// @route   GET /api/portfolio/all
// @desc    Fetch all public portfolio data in one call
router.get('/all', async (req, res) => {
  try {
    const [profile, projects, experience, education, skills, services, creativeWork, socialLinks] =
      await Promise.all([
        Profile.findOne().lean(),
        Project.find().sort({ display_order: 1, createdAt: -1 }).lean(),
        Experience.find().sort({ display_order: 1, createdAt: -1 }).lean(),
        Education.find().sort({ end_year: -1 }).lean(),
        Skill.find().sort({ display_order: 1, category: 1 }).lean(),
        Service.find({ is_active: true }).sort({ display_order: 1 }).lean(),
        CreativeWork.find().sort({ createdAt: -1 }).lean(),
        SocialLink.find({ is_active: true }).lean(),
      ]);

    res.json({
      profile,
      projects,
      experience,
      education,
      skills,
      services,
      creativeWork,
      socialLinks,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load portfolio data', error: error.message });
  }
});

router.get('/profile', async (req, res) => {
  try {
    const profile = await Profile.findOne().lean();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/projects', async (req, res) => {
  try {
    const { category, search, featured } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = new RegExp(category, 'i');
    if (featured === 'true') filter.is_featured = true;
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { short_description: new RegExp(search, 'i') },
        { technologies: new RegExp(search, 'i') },
      ];
    }
    const projects = await Project.find(filter).sort({ display_order: 1, createdAt: -1 }).lean();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/projects/:slug', async (req, res) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug }).lean();
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/experience', async (req, res) => {
  try {
    const experience = await Experience.find().sort({ display_order: 1, createdAt: -1 }).lean();
    res.json(experience);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/education', async (req, res) => {
  try {
    const education = await Education.find().sort({ end_year: -1 }).lean();
    res.json(education);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/skills', async (req, res) => {
  try {
    const skills = await Skill.find().sort({ display_order: 1 }).lean();
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/services', async (req, res) => {
  try {
    const services = await Service.find({ is_active: true }).sort({ display_order: 1 }).lean();
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/creative-work', async (req, res) => {
  try {
    const creativeWork = await CreativeWork.find().sort({ createdAt: -1 }).lean();
    res.json(creativeWork);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/social-links', async (req, res) => {
  try {
    const socialLinks = await SocialLink.find({ is_active: true }).lean();
    res.json(socialLinks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
