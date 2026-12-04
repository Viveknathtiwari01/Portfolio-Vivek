"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt, FaBrain, FaHospital, FaHome, FaShieldAlt } from "react-icons/fa";
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiPython,
  SiTensorflow, SiScikitlearn, SiOpenai, SiGoogle,
  SiTailwindcss, SiStreamlit, SiNextdotjs, SiPostgresql, SiClerk,
  SiTypescript, SiPrisma, SiMysql, SiPandas, SiFastapi,
} from "react-icons/si";

type ProjectCategory = "All" | "Key Projects" | "AI/ML & GenAI" | "Full Stack";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filterCategories: ProjectCategory[] = ["All", "Key Projects", "AI/ML & GenAI", "Full Stack"];

  const projects = [
    {
      title: "CareWays – AI-Powered Oncology Intelligence Platform",
      domain: "Healthcare Technology / Oncology AI",
      categories: ["Key Projects", "AI/ML & GenAI", "Full Stack"],
      featured: true,
      description:
        "Developed end-to-end patient workflows (onboarding, clinical history, cancer management, care preferences) and integrated AI/LLM-powered treatment pathway matching to recommend suitable healthcare institutions & physicians. Built RESTful APIs, managed PostgreSQL databases, and implemented HIPAA-aligned security with JWT and RBAC.",
      highlights: [
        "AI/LLM-powered treatment pathway matching based on patient profiles",
        "HIPAA-aligned security: JWT authentication, RBAC, and encrypted clinical data",
        "Full patient workflows: onboarding, document management, and doctor matching",
      ],
      techStack: [
        { name: "React.js", icon: SiReact, color: "#61DAFB" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "FastAPI", icon: SiFastapi, color: "#009688" },
        { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
        { name: "LLM / RAG", icon: SiOpenai, color: "#10A37F" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      ],
      image: "/projects/careways.svg",
    },
    {
      title: "smartClinix – ML-Based Healthcare Insights System",
      domain: "AI/ML Healthcare",
      categories: ["Key Projects", "AI/ML & GenAI"],
      featured: true,
      description:
        "Intelligent healthcare analysis system leveraging Machine Learning and NLP to process medical data, extract relevant clinical information, and generate structured insights. Implemented data preprocessing, feature engineering, and classification models. Built FastAPI REST endpoints for real-time inference with a React frontend.",
      highlights: [
        "NLP extraction of clinical parameters from unstructured medical records",
        "Feature engineering & ML classification predicting risk categories",
        "FastAPI asynchronous REST endpoints for low-latency ML inference",
      ],
      techStack: [
        { name: "Python", icon: SiPython, color: "#3776AB" },
        { name: "FastAPI", icon: SiFastapi, color: "#009688" },
        { name: "React.js", icon: SiReact, color: "#61DAFB" },
        { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
        { name: "Pandas", icon: SiPandas, color: "#856beb" },
        { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
      ],
      github: "https://github.com/Viveknathtiwari01/Disease-detection-system",
      image: "/projects/smartclinix.svg",
    },
    {
      title: "EmpowHER – Women's Healthcare & Wellness Platform",
      domain: "Healthcare / Women's Wellness",
      categories: ["Key Projects", "Full Stack"],
      featured: true,
      description:
        "Contributed to developing a women's healthcare platform focused on pregnancy tracking, health monitoring, and partner collaboration. Developed backend functionalities and integrated MySQL database operations to manage health updates, pregnancy milestones, and secure partner progress sharing.",
      highlights: [
        "Pregnancy tracking, trimester milestones, and vital signs logging",
        "Secure partner collaboration and encrypted health status sharing",
        "Scalable MySQL database schema and responsive RESTful endpoints",
      ],
      techStack: [
        { name: "React.js", icon: SiReact, color: "#61DAFB" },
        { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
        { name: "Express.js", icon: SiExpress, color: "#47A248" },
        { name: "MySQL", icon: SiMysql, color: "#4479A1" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      ],
      image: "/projects/empowher.svg",
    },
    {
      title: "Cozyspace – Property & Service Management Platform",
      domain: "Property Management / Kuwait",
      categories: ["Key Projects", "Full Stack"],
      featured: true,
      description:
        "Contributed to the development of a Kuwait-based property and service management platform connecting customers with service providers. Developed frontend features and integrated backend RESTful APIs to support property management, service coordination, and seamless user experiences with MySQL.",
      highlights: [
        "Multi-service marketplace connecting tenants with local Kuwait service vendors",
        "Backend RESTful APIs supporting property dispatch and lease management",
        "High-performance MySQL database queries and modular UI architecture",
      ],
      techStack: [
        { name: "React.js", icon: SiReact, color: "#61DAFB" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
        { name: "MySQL", icon: SiMysql, color: "#4479A1" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      ],
      image: "/projects/cozyspace.svg",
    },
    {
      title: "FitFussion — AI Wellness Platform",
      domain: "AI Wellness & Lifestyle",
      categories: ["AI/ML & GenAI", "Full Stack"],
      description:
        "Full-stack wellness platform for habit tracking, mood analysis, nutritional targets, and personalized workout regimes with an AI wellness coach powered by Gemini 2.0.",
      highlights: [
        "Personalized AI coach leveraging Gemini API for diet & fitness",
        "Clerk authentication with multi-factor security & user profiles",
        "Prisma ORM with relational MySQL database",
      ],
      techStack: [
        { name: "Next.js", icon: SiNextdotjs, color: "#61DAFB" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "Clerk", icon: SiClerk, color: "#3B49DF" },
        { name: "MySQL", icon: SiMysql, color: "#39b7d3" },
        { name: "Prisma", icon: SiPrisma, color: "#10A37F" },
        { name: "Gemini AI", icon: SiGoogle, color: "#4285F4" },
      ],
      github: "https://github.com/Viveknathtiwari01/Personalized-health-website",
      live: "https://wellnex.vercel.app/",
      image: "/projects/FitFussion.png",
    },   
{
  title: "BRDP Mahavidyalaya – Institutional Website",
  domain: "Education Technology / Web Development",
  categories: ["Key Projects", "Full Stack", "Web Development"],
  featured: true,
  description:
    "Designed and developed a comprehensive institutional website for Bhupram Dharmeshwar Prasad Mahavidyalaya, providing students and visitors with a centralized platform to explore academic programs, admissions, faculty, campus information, and institutional resources. Implemented responsive layouts, structured content sections, and user-friendly navigation to improve accessibility and the overall digital presence of the institution.",
  highlights: [
    "Institutional website with dedicated academic, admission, and student resource sections",
    "Dynamic content sections for faculty, announcements, committees, and campus galleries",
    "Responsive design with accessible navigation and structured information architecture",
  ],
  techStack: [
    { name: "React.js", icon: SiReact, color: "#61DAFB" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  ],
  image: "/projects/brdp01.png",
},
    
{
  title: "CareerShift – AI-Powered Career Development Platform",
  domain: "AI / SaaS / Career Technology",
  categories: ["Key Projects", "AI/ML & GenAI", "Full Stack"],
  featured: true,
  description:
    "Contributed to the development of an AI-powered career development platform designed to help professionals navigate the evolving world of work. Built modern, responsive user interfaces and backend integrations, combining full-stack engineering with AI-driven capabilities to create intelligent career development experiences. Focused on scalable application architecture, seamless API integration, and practical AI-powered workflows.",
  highlights: [
    "Developed responsive and modern application interfaces using React.js and TypeScript",
    "Integrated AI capabilities and LLM-powered workflows into career-focused experiences",
    "Contributed to scalable application architecture and backend API integrations",
    "Built a technology-driven platform around the Build, Bot, and Blend approach",
  ],
  techStack: [
    { name: "React.js", icon: SiReact, color: "#61DAFB" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Vite", icon: SiVite, color: "#646CFF" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
    { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
    { name: "OpenAI", icon: SiOpenai, color: "#10A37F" },
  ],
  image: "/projects/careershift.png",
},
    {
      title: "WhatsApp Chat Analysis — AI Insight Tool",
      domain: "NLP & Sentiment Analytics",
      categories: ["AI/ML & GenAI"],
      description:
        "Machine Learning project analyzing exported WhatsApp chats for sentiment trends, emoji usage, word clouds, interaction frequency, and member activity patterns using NLP.",
      highlights: [
        "Comprehensive chat parsing & timestamp normalization",
        "Sentiment classification and interactive visual analytics",
        "Streamlit web deployment with real-time file upload processing",
      ],
      techStack: [
        { name: "Python", icon: SiPython, color: "#3776AB" },
        { name: "Pandas", icon: SiPandas, color: "#704ff4" },
        { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
        { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B" },
      ],
      github: "https://github.com/Viveknathtiwari01/WhatsApp_Chat_Anaysis_Updated",
      live: "https://whatsapp-chat-anaysis-vivek.streamlit.app/upload_file",
      image: "/projects/WhatsappChat.png",
    },
    {
      title: "HireMind — AI Career Coach",
      domain: "AI Career Intelligence",
      categories: ["AI/ML & GenAI", "Full Stack"],
      description:
        "AI career coach providing real-time job insights, market trends, personalized mock interview feedback with AI evaluations, and smart resume building.",
      highlights: [
        "AI-driven mock interview simulations with scored feedback",
        "PostgreSQL (NeonDB) cloud storage with Clerk auth",
        "Modern responsive UI with Tailwind CSS and Next.js",
      ],
      techStack: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "Next.js", icon: SiNextdotjs, color: "#61DAFB" },
        { name: "Gemini", icon: SiGoogle, color: "#4285F4" },
        { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
        { name: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
      ],
      github: "https://github.com/Viveknathtiwari01/AI_MOCK_INTERVIEWER",
      live: "https://ai-career-coach-55ye.vercel.app/",
      image: "/projects/hiremind.png",
    },
    {
      title: "CHATVERSE — Real-time AI Chat App",
      domain: "Real-Time Web & GenAI",
      categories: ["AI/ML & GenAI", "Full Stack"],
      description:
        "Chat app with real-time messaging, group chats, ChatGPT integration via OpenAI API, and DALL-E image generation directly inside conversation threads.",
      highlights: [
        "Instant messaging and group room creation",
        "Direct OpenAI API endpoints for chat completions and image generation",
        "MongoDB persistent storage with JWT authentication",
      ],
      techStack: [
        { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
        { name: "Express", icon: SiExpress, color: "#339933" },
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "OpenAI", icon: SiOpenai, color: "#10A37F" },
        { name: "React", icon: SiReact, color: "#61DAFB" },
      ],
      github: "https://github.com/Viveknathtiwari01/CHATVERSE",
      image: "/projects/chatverse.png",
    },
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  return (
    <section id="projects" className="section-projects section-accent relative py-20 overflow-hidden">
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="section-badge">Key Projects</span>
          <h2 className="section-title">Featured Work &amp; Systems</h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Enterprise platforms, AI/ML healthcare intelligence, and scalable full-stack applications.
          </p>

          {/* Filter tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {filterCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-200 border ${
                  activeCategory === category
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/20"
                    : "bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-500/40"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                whileHover={{ y: -4 }}
                className="group glass-card flex flex-col overflow-hidden relative"
              >
                {/* Thumbnail */}
                <div className="relative overflow-hidden h-48 bg-slate-950">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-transparent dark:bg-gradient-to-br dark:from-primary-500/10 dark:via-transparent dark:to-secondary-500/15" />

                  {/* Domain Tag Badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-slate-900/90 text-indigo-300 border border-indigo-400/30 backdrop-blur-md shadow-lg">
                      {project.domain}
                    </span>
                  </div>

                  {project.featured && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="inline-flex items-center px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-widest rounded-full bg-amber-500 text-slate-950 shadow-md">
                        Resume Project
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5 sm:p-6 gap-3.5">
                  <h3 className="font-jakarta text-base font-bold text-gray-900 dark:text-white leading-snug group-hover:text-primary-600 dark:group-hover:text-secondary-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  {project.highlights && project.highlights.length > 0 && (
                    <div className="space-y-1 pt-1 border-t border-gray-100/70 dark:border-gray-800">
                      {project.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-[11px] text-gray-500 dark:text-gray-400">
                          <span className="text-indigo-500 dark:text-indigo-400 mt-0.5">•</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-gray-100 dark:border-gray-800">
                    {project.techStack.map((tech, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border border-gray-100 dark:border-gray-700/60"
                        style={{ backgroundColor: `${tech.color}15`, color: tech.color }}
                      >
                        <tech.icon className="w-3 h-3" />
                        <span>{tech.name}</span>
                      </div>
                    ))}
                  </div>

                  {/* Links */}
                  {(project.github || project.live) && (
                    <div className="flex items-center gap-4 pt-2 border-t border-gray-100 dark:border-gray-800">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                          <FaGithub className="w-3.5 h-3.5" /> Source Code
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline transition-colors"
                        >
                          <FaExternalLinkAlt className="w-3 h-3" /> Live Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Bottom accent line */}
                <div className="h-0.5 bg-gradient-to-r from-indigo-500 to-violet-500 opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
