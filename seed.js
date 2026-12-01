/** @format */

import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Profile from "./models/Profile.js";
import Project from "./models/Project.js";
import Experience from "./models/Experience.js";
import Education from "./models/Education.js";
import Skill from "./models/Skill.js";
import Service from "./models/Service.js";
import CreativeWork from "./models/CreativeWork.js";
import SocialLink from "./models/SocialLink.js";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Promise.all([
      User.deleteMany(),
      Profile.deleteMany(),
      Project.deleteMany(),
      Experience.deleteMany(),
      Education.deleteMany(),
      Skill.deleteMany(),
      Service.deleteMany(),
      CreativeWork.deleteMany(),
      SocialLink.deleteMany(),
    ]);

    // 1. Admin User
    await User.create({
      name: "Mayur Panchbhai",
      email: process.env.ADMIN_EMAIL || "mayurpanchbhai21@gmail.com",
      password: process.env.ADMIN_PASSWORD || "ChangeMe@123",
      role: "admin",
    });

    // 2. Profile
    await Profile.create({
      full_name: "Mayur Panchbhai",
      professional_title:
        "Full-Stack Developer | Freelancer | Founder of Symmify",
      hero_heading:
        "Building Digital Products, Web Experiences & Business Solutions.",
      hero_subtext:
        "I'm Mayur, a Full-Stack Developer and Freelancer passionate about building web applications, digital products, and technology-driven business solutions.",
      bio: "I am a Mechanical Engineering graduate who transitioned into software development through self-learning, practical projects, and professional experience. I specialize in developing modern web applications using React.js, JavaScript, Node.js, Express.js, and MongoDB. My experience includes developing e-commerce platforms, SaaS products, HRMS applications, gaming marketplaces, and business websites. I also work independently on freelance projects under my technology brand, Symmify.",
      about_story:
        "I started my academic journey in Mechanical Engineering and graduated in 2023. During my journey, I developed an interest in programming and software development. I started learning programming fundamentals and gradually moved toward web development. I learned HTML, CSS, JavaScript, and React, followed by backend technologies such as Node.js and Express.js. Through internships, professional experience, freelance projects, and personal products, I gained practical experience developing web applications. Today, I focus on full-stack development, freelance projects, SaaS products, and building my own technology brand, Symmify.",
      location: "Nagpur, Maharashtra, India",
      email: "mayurpanchbhai21@gmail.com",
      phone: "+91 7666027225",
      profile_image: "",
      resume_url: "",
      brand_name: "Symmify",
      brand_logo: "",
      interests: [
        "Entrepreneurship",
        "Product Development",
        "AI Technology",
        "Creative Video Editing",
        "Digital Branding",
        "Automotive Technology",
      ],
    });

    // 3. Projects
    await Project.insertMany([
      {
        title: "Symmify Store – Multi-Tenant E-commerce Platform",
        slug: "symmify-store",
        short_description:
          "A SaaS-based e-commerce platform designed to help clothing brands and small businesses create their own online stores without managing separate infrastructure.",
        full_description:
          "Symmify Store is a multi-tenant SaaS e-commerce platform built to empower clothing brands and small businesses to launch their own branded online storefronts with unique slugs, inventory management, and integrated Razorpay payments.",
        problem_statement:
          "Small clothing brands and independent businesses struggle with the high cost and technical complexity of building and maintaining custom e-commerce websites.",
        solution:
          "A multi-tenant SaaS platform where businesses can register, customize their store branding, manage products and inventory, and accept payments through a 3-day free trial subscription model.",
        category: "Personal Product / SaaS / MERN Stack",
        role: "Founder and Developer — Responsible for product planning, frontend development, backend implementation, database design, API integration, and business model development.",
        technologies: [
          "React.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Mongoose",
          "JWT",
          "REST APIs",
          "Razorpay",
        ],
        features: [
          "User registration and login",
          "Individual store creation & unique store slugs",
          "Store, logo, and branding customization",
          "Multi-tenant architecture",
          "Product, image, inventory, and pricing management",
          "Admin dashboard with JWT authentication",
          "Razorpay payment configuration",
          "Subscription-based business model with 3-day free trial",
        ],
        live_url: "https://store-symmify.vercel.app/",
        github_url: "https://github.com/MayurPanchbhai",
        project_status: "Live",
        is_featured: true,
        display_order: 1,
      },
      {
        title: "Vastra – Clothing Brand E-commerce Website",
        slug: "vastra",
        short_description:
          "A full-stack e-commerce website developed for a clothing brand, designed to provide a clean online shopping experience.",
        full_description:
          "Vastra is a full-stack e-commerce web application built for a clothing brand, delivering a responsive storefront and backend API integration.",
        category: "Full-Stack E-commerce / Clothing Brand",
        role: "Full-Stack Development",
        technologies: [
          "React.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Mongoose",
          "JavaScript",
          "REST APIs",
        ],
        features: [
          "Responsive clothing storefront",
          "Product catalog & browsing experience",
          "Full-stack REST API integration",
        ],
        live_url: "https://vastra-flax.vercel.app/",
        github_url: "https://github.com/MayurPanchbhai",
        project_status: "Live",
        is_featured: true,
        display_order: 2,
      },
      {
        title: "HRMS – Human Resource Management System",
        slug: "hrms",
        short_description:
          "A web-based Human Resource Management System designed to support employee management and HR-related operations.",
        full_description:
          "Developed during my React Developer Internship at ATUM Information Technologies, this HRMS streamlines employee onboarding, attendance tracking, and document verification workflows.",
        category: "Internship Project / HRMS",
        role: "React Developer Intern — Primarily responsible for frontend development, reusable components, UI development, and REST API integration.",
        technologies: [
          "React.js",
          "JavaScript",
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "REST APIs",
        ],
        features: [
          "Employee profile & information management interfaces",
          "Attendance tracking interfaces",
          "Document management & verification workflows",
          "Employee onboarding workflows",
          "Reusable React components & REST API integration",
        ],
        live_url: "",
        github_url: "",
        project_status: "Completed",
        is_featured: true,
        display_order: 3,
      },
      {
        title: "Blox Hive – Online Game Character Marketplace",
        slug: "blox-hive",
        short_description:
          "An online gaming marketplace where users can browse and purchase game characters.",
        full_description:
          "Blox Hive is an online game character marketplace. My contribution focused on developing the user-facing frontend, building the marketplace interface, and connecting it with the Supabase backend developed by my teammate.",
        category: "Gaming Marketplace / Frontend Development",
        role: "Frontend Developer — Developed the user-facing frontend and marketplace interface; collaborated with a teammate who built the Supabase backend.",
        technologies: ["React.js", "Supabase"],
        features: [
          "User-facing marketplace interface",
          "Game character browsing and purchasing flow",
          "Frontend integration with Supabase backend (backend by teammate)",
        ],
        live_url: "https://bloxhive.shop",
        github_url: "",
        project_status: "Live",
        is_featured: true,
        display_order: 4,
      },
      {
        title: "Raafka – Client Landing Page",
        slug: "raafka",
        short_description: "A landing page developed for a client.",
        full_description:
          "A custom landing page developed for a client to establish their online presence.",
        category: "Client Project / Landing Page",
        role: "Website and landing page development.",
        technologies: [],
        features: ["Custom client landing page"],
        live_url: "",
        github_url: "",
        project_status: "Completed",
        is_featured: false,
        display_order: 5,
      },
    ]);

    // 4. Experience
    await Experience.insertMany([
      {
        company_name: "Symmify",
        position: "Freelance Full-Stack Developer",
        location: "Nagpur / Remote",
        employment_type: "Freelance / Founder",
        start_date: "September 2026",
        end_date: "Present",
        is_current: true,
        responsibilities: [
          "Build websites and web applications for growing brands.",
          "Develop full-stack applications using React.js, Node.js, Express.js, and MongoDB.",
          "Work on multi-tenant e-commerce SaaS platforms and inventory management solutions.",
          "Understand client requirements and plan website features.",
          "Use AI tools for development, content scripting, and design workflows.",
          "Manage Instagram marketing through reels and carousels, generate leads, and create promotional video edits using CapCut and Canva.",
        ],
        technologies: [
          "React.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "CapCut",
          "Canva",
        ],
        display_order: 1,
      },
      {
        company_name: "ATUM Information Technologies",
        position: "React Developer Intern",
        location: "Pune",
        employment_type: "Internship",
        project_name: "HRMS – Human Resource Management System",
        start_date: "April 2026",
        end_date: "September 2026",
        is_current: false,
        responsibilities: [
          "Developed reusable React.js components using JavaScript, HTML5, CSS3, and Tailwind CSS.",
          "Built employee profile, attendance, and document management & verification interfaces.",
          "Integrated REST APIs and debugged frontend issues.",
          "Collaborated with the team on feature planning and code reviews.",
        ],
        technologies: [
          "React.js",
          "JavaScript",
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "REST APIs",
        ],
        display_order: 2,
      },
      {
        company_name: "KKE Wash System",
        position: "Assistant Production Supervisor",
        location: "Nagpur",
        employment_type: "Full-time",
        start_date: "July 2025",
        end_date: "January 2026",
        is_current: false,
        responsibilities: [
          "Production planning and production management.",
          "CNC bending machine operations and worker management.",
          "BOM checking, stock and material handling, and manufacturing coordination.",
        ],
        technologies: [],
        display_order: 3,
      },
      {
        company_name: "Ashf Atech Automation",
        position: "Production Engineer",
        location: "Nagpur",
        employment_type: "Full-time",
        start_date: "January 2025",
        end_date: "July 2025",
        is_current: false,
        responsibilities: [
          "Machine installation and assembly team coordination.",
          "Store and material management and basic quality control.",
          "Lathe machine operations and bending operations.",
          "Coordination with the design team and automated machine testing with the electrical team.",
        ],
        technologies: [],
        display_order: 4,
      },
      {
        company_name: "Avestan Technologies",
        position: "Web Developer",
        location: "Nagpur",
        employment_type: "Full-time",
        start_date: "July 2023",
        end_date: "January 2025",
        is_current: false,
        responsibilities: [
          "Developed 3+ responsive web interfaces using JavaScript, HTML5, CSS3, and Tailwind CSS.",
          "Converted UI/UX designs into responsive web pages.",
          "Worked on cross-browser compatibility, debugged and tested existing features, and collaborated with senior developers.",
        ],
        technologies: ["JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
        display_order: 5,
      },
    ]);

    // 5. Education
    await Education.create({
      institution: "Priyadarshini College of Engineering",
      degree: "Bachelor of Engineering",
      specialization: "Mechanical Engineering",
      location: "Nagpur, Maharashtra",
      start_year: "2019",
      end_year: "2023",
      description:
        "Completed Bachelor of Engineering in Mechanical Engineering while developing a strong interest in programming and transitioning into full-stack software development.",
    });

    // 6. Skills
    const skillsList = [
      // Frontend
      { skill_name: "HTML5", category: "Frontend", display_order: 1 },
      { skill_name: "CSS3", category: "Frontend", display_order: 2 },
      { skill_name: "JavaScript ES6+", category: "Frontend", display_order: 3 },
      { skill_name: "React.js", category: "Frontend", display_order: 4 },
      { skill_name: "Bootstrap", category: "Frontend", display_order: 5 },
      { skill_name: "Tailwind CSS", category: "Frontend", display_order: 6 },
      // State Management
      {
        skill_name: "Redux Toolkit",
        category: "State Management",
        display_order: 7,
      },
      {
        skill_name: "Context API",
        category: "State Management",
        display_order: 8,
      },
      {
        skill_name: "React Hooks",
        category: "State Management",
        display_order: 9,
      },
      // Backend
      { skill_name: "Node.js", category: "Backend", display_order: 10 },
      { skill_name: "Express.js", category: "Backend", display_order: 11 },
      { skill_name: "REST APIs", category: "Backend", display_order: 12 },
      { skill_name: "API Integration", category: "Backend", display_order: 13 },
      {
        skill_name: "JWT Authentication",
        category: "Backend",
        display_order: 14,
      },
      // Database
      { skill_name: "MongoDB", category: "Database", display_order: 15 },
      { skill_name: "Mongoose", category: "Database", display_order: 16 },
      { skill_name: "SQL", category: "Database", display_order: 17 },
      { skill_name: "MySQL", category: "Database", display_order: 18 },
      // Programming Languages
      {
        skill_name: "JavaScript",
        category: "Programming Languages",
        display_order: 19,
      },
      {
        skill_name: "Python",
        category: "Programming Languages",
        display_order: 20,
      },
      // Tools
      { skill_name: "Git", category: "Tools", display_order: 21 },
      { skill_name: "GitHub", category: "Tools", display_order: 22 },
      { skill_name: "VS Code", category: "Tools", display_order: 23 },
      { skill_name: "Postman", category: "Tools", display_order: 24 },
      // Payment Integration
      {
        skill_name: "Razorpay",
        category: "Payment Integration",
        display_order: 25,
      },
      // Currently Exploring
      {
        skill_name: "TypeScript",
        category: "Currently Exploring",
        display_order: 26,
      },
      {
        skill_name: "Supabase",
        category: "Currently Exploring",
        display_order: 27,
      },
      {
        skill_name: "AI Engineering",
        category: "Currently Exploring",
        display_order: 28,
      },
    ];
    await Skill.insertMany(skillsList);

    // 7. Services
    await Service.insertMany([
      {
        title: "Frontend Development",
        description:
          "Responsive interfaces, React.js development, and modern website UI tailored for performance.",
        highlights: [
          "Responsive interfaces",
          "React.js development",
          "Modern website UI",
        ],
        icon: "Layout",
        display_order: 1,
      },
      {
        title: "Full-Stack Development",
        description:
          "End-to-end frontend and backend development with database integration and scalable APIs.",
        highlights: [
          "Frontend & backend development",
          "Database integration",
          "API development",
        ],
        icon: "Code2",
        display_order: 2,
      },
      {
        title: "E-commerce Development",
        description:
          "Complete online shopping websites with product management and custom storefront development.",
        highlights: [
          "Online shopping websites",
          "Product management",
          "Storefront development",
        ],
        icon: "ShoppingBag",
        display_order: 3,
      },
      {
        title: "Business Websites",
        description:
          "Professional company websites, high-converting landing pages, and brand websites.",
        highlights: ["Company websites", "Landing pages", "Brand websites"],
        icon: "Globe",
        display_order: 4,
      },
      {
        title: "SaaS Product Development",
        description:
          "Multi-tenant applications, admin dashboards, and subscription-based digital products.",
        highlights: [
          "Multi-tenant applications",
          "Admin dashboards",
          "Subscription-based products",
        ],
        icon: "Layers",
        display_order: 5,
      },
      {
        title: "Creative Content",
        description:
          "AI-assisted video editing, promotional reels, and engaging social media content.",
        highlights: [
          "AI-assisted video editing",
          "Promotional reels",
          "Social media content",
        ],
        icon: "Video",
        display_order: 6,
      },
    ]);

    // 8. Creative Work
    await CreativeWork.create({
      title: "Symmify Brand Reels & Promotional Content",
      description:
        "AI-assisted promotional video edits, social media reels, and brand storytelling created for Symmify using CapCut and Canva workflows.",
      category: "Social Media Reels",
      external_url: "https://www.instagram.com/symmify",
      tools: ["CapCut", "Canva", "AI Scripting"],
      is_featured: true,
    });

    // 9. Social Links
    await SocialLink.insertMany([
      {
        platform: "GitHub",
        url: "https://github.com/MayurPanchbhai",
        icon: "Github",
        is_active: true,
      },
      {
        platform: "Instagram",
        url: "https://www.instagram.com/symmify",
        icon: "Instagram",
        is_active: true,
      },
      {
        platform: "Symmify",
        url: "https://symmify.vercel.app/",
        icon: "Globe",
        is_active: true,
      },
    ]);

    console.log(
      "Database seeded successfully with Mayur Panchbhai portfolio data!",
    );
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seedData();
