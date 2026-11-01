"use client";

import { motion } from "framer-motion";
import {
  FaReact, FaNodeJs, FaPython, FaJs, FaHtml5, FaCss3Alt,
  FaServer, FaLayerGroup, FaBrain, FaRobot, FaUserShield,
  FaKey, FaShieldAlt, FaHeart, FaSlidersH, FaFilter, FaDatabase
} from "react-icons/fa";
import {
  SiTypescript, SiNextdotjs, SiTailwindcss, SiBootstrap, SiAxios,
  SiExpress, SiFastapi, SiSwagger, SiPostgresql, SiMysql,
  SiMongodb, SiPrisma, SiOpenai, SiTensorflow, SiScikitlearn,
  SiNumpy, SiPandas, SiJsonwebtokens, SiGit, SiGithub,
  SiVercel, SiUbuntu, SiPostman, SiJira, SiPlotly
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { TbSparkles } from "react-icons/tb";

const Skills = () => {
  const skills = [
    // Programming Languages
    { name: "JavaScript (ES6+)", icon: FaJs, color: "#F7DF1E", category: "Programming Languages" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: "Programming Languages" },
    { name: "Python", icon: FaPython, color: "#3776AB", category: "Programming Languages" },

    // Frontend Development
    { name: "React.js", icon: FaReact, color: "#61DAFB", category: "Frontend Development" },
    { name: "Next.js", icon: SiNextdotjs, color: "#000000", category: "Frontend Development" },
    { name: "HTML5", icon: FaHtml5, color: "#E34F26", category: "Frontend Development" },
    { name: "CSS3", icon: FaCss3Alt, color: "#1572B6", category: "Frontend Development" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", category: "Frontend Development" },
    { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3", category: "Frontend Development" },
    { name: "Axios", icon: SiAxios, color: "#5A29E4", category: "Frontend Development" },

    // Backend Development & Frameworks
    { name: "Node.js", icon: FaNodeJs, color: "#339933", category: "Backend & Frameworks" },
    { name: "Express.js", icon: SiExpress, color: "#68A063", category: "Backend & Frameworks" },
    { name: "FastAPI", icon: SiFastapi, color: "#009688", category: "Backend & Frameworks" },
    { name: "RESTful APIs", icon: FaServer, color: "#6366F1", category: "Backend & Frameworks" },
    { name: "Swagger", icon: SiSwagger, color: "#85EA2D", category: "Backend & Frameworks" },
    { name: "MVC Architecture", icon: FaLayerGroup, color: "#8B5CF6", category: "Backend & Frameworks" },

    // Databases & ORMs
    { name: "PostgreSQL", icon: SiPostgresql, color: "#336791", category: "Databases & ORMs" },
    { name: "MySQL", icon: SiMysql, color: "#4479A1", category: "Databases & ORMs" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248", category: "Databases & ORMs" },
    { name: "Prisma", icon: SiPrisma, color: "#2D3748", category: "Databases & ORMs" },

    // AI/ML & Generative AI
    { name: "Machine Learning", icon: FaBrain, color: "#EC4899", category: "AI/ML & Generative AI" },
    { name: "Deep Learning", icon: FaRobot, color: "#8B5CF6", category: "AI/ML & Generative AI" },
    { name: "LLM Integration", icon: SiOpenai, color: "#10A37F", category: "AI/ML & Generative AI" },
    { name: "RAG Pipelines", icon: FaDatabase, color: "#06B6D4", category: "AI/ML & Generative AI" },
    { name: "OpenAI APIs", icon: SiOpenai, color: "#10A37F", category: "AI/ML & Generative AI" },
    { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00", category: "AI/ML & Generative AI" },
    { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E", category: "AI/ML & Generative AI" },
    { name: "NumPy", icon: SiNumpy, color: "#013243", category: "AI/ML & Generative AI" },
    { name: "Pandas", icon: SiPandas, color: "#150458", category: "AI/ML & Generative AI" },
    { name: "Matplotlib", icon: SiPlotly, color: "#11557C", category: "AI/ML & Generative AI" },
    { name: "Model Fine-Tuning", icon: FaSlidersH, color: "#A855F7", category: "AI/ML & Generative AI" },
    { name: "Feature Engineering", icon: FaFilter, color: "#3B82F6", category: "AI/ML & Generative AI" },

    // Authentication, Authorization & API Security
    { name: "JWT", icon: SiJsonwebtokens, color: "#D63AFF", category: "Auth & API Security" },
    { name: "RBAC", icon: FaUserShield, color: "#10B981", category: "Auth & API Security" },
    { name: "Auth & Authorization", icon: FaKey, color: "#F59E0B", category: "Auth & API Security" },
    { name: "API Security", icon: FaShieldAlt, color: "#3B82F6", category: "Auth & API Security" },

    // DevOps, Deployment & Tools
    { name: "Git", icon: SiGit, color: "#F05032", category: "DevOps & Tools" },
    { name: "GitHub", icon: SiGithub, color: "#181717", category: "DevOps & Tools" },
    { name: "Vercel", icon: SiVercel, color: "#000000", category: "DevOps & Tools" },
    { name: "Linux (Ubuntu)", icon: SiUbuntu, color: "#E95420", category: "DevOps & Tools" },
    { name: "VS Code", icon: VscCode, color: "#007ACC", category: "DevOps & Tools" },
    { name: "Cursor", icon: TbSparkles, color: "#6366F1", category: "DevOps & Tools" },
    { name: "Antigravity", icon: FaRobot, color: "#4285F4", category: "DevOps & Tools" },
    { name: "Lovable", icon: FaHeart, color: "#EC4899", category: "DevOps & Tools" },
    { name: "Postman", icon: SiPostman, color: "#FF6C37", category: "DevOps & Tools" },
    { name: "Jira", icon: SiJira, color: "#0052CC", category: "DevOps & Tools" },
  ];

  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="skills" className="section-skills section-accent relative py-20 overflow-hidden">
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-badge">Skills</span>
          <h2 className="section-title">Technical toolkit</h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Frontend craft, robust backend systems, databases, and AI/ML capabilities for scalable enterprise products.
          </p>
        </motion.div>

        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category}>
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-bold text-xs shadow-sm">
                  {category.substring(0, 2).toUpperCase()}
                </span>
                <h3 className="font-jakarta text-lg font-bold text-gray-900 dark:text-white">
                  {category}
                </h3>
                <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 via-gray-200 dark:via-gray-700 to-transparent" />
              </div>

              {/* Skill grid */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"
              >
                {skills
                  .filter((s) => s.category === category)
                  .map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.02 }}
                      whileHover={{ y: -3, scale: 1.02 }}
                      className="group relative glass-card p-3.5 overflow-hidden cursor-default transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/8"
                      style={{ ["--skill-color" as string]: skill.color }}
                    >
                      {/* Left accent bar */}
                      <div
                        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ backgroundColor: skill.color }}
                      />
                      {/* Hover glow */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-[0.04] transition-opacity duration-300 rounded-2xl"
                        style={{ backgroundColor: skill.color }}
                      />
                      <div className="flex items-center gap-3 pl-1">
                        <div className="relative h-9 w-9 flex-shrink-0">
                          <span
                            className="absolute inset-0 rounded-xl opacity-[0.12] group-hover:opacity-[0.22] transition-opacity duration-300"
                            style={{ backgroundColor: skill.color }}
                          />
                          <div className="relative flex h-full w-full items-center justify-center rounded-xl">
                            <skill.icon
                              className="w-4.5 h-4.5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                              style={{ color: skill.color }}
                            />
                          </div>
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white transition-colors truncate">
                          {skill.name}
                        </span>
                      </div>
                    </motion.div>
                  ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;