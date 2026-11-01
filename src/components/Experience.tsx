"use client";

import { motion } from "framer-motion";
import { FaBuilding, FaMapMarkerAlt, FaExternalLinkAlt, FaLevelUpAlt } from "react-icons/fa";

interface Position {
  title: string;
  period: string;
  duration: string;
  employmentType?: string;
  isPromoted?: boolean;
  description: string[];
  skills: string[];
}

interface CompanyExperience {
  company: string;
  companyUrl?: string;
  location: string;
  employmentType: string;
  workArrangement: string;
  totalDuration: string;
  overallPeriod: string;
  positions: Position[];
}

const Experience = () => {
  const experiences: CompanyExperience[] = [
    {
      company: "smartData Enterprises Inc.",
      companyUrl: "https://www.linkedin.com/company/562355/",
      location: "Sahibzada Ajit Singh Nagar, Punjab, India",
      employmentType: "Full-time",
      workArrangement: "On-site",
      totalDuration: "1 yr 2 mos",
      overallPeriod: "Oct 2025 – Present",
      positions: [
        {
          title: "Associate Level - 1",
          period: "Oct 2026 – Present",
          duration: "2 mos",
          employmentType: "Full-time",
          isPromoted: true,
          description: [
            "Promoted to Associate Level - 1, leading full-stack application development using React.js, TypeScript, Node.js, Python, FastAPI, and PostgreSQL.",
            "Architecting and deploying AI/ML solutions, including LLMs, RAG pipelines, and OpenAI API integrations for production systems.",
            "Directing database schema design, high-performance query optimization, and HIPAA-aligned security protocols (JWT authentication and RBAC).",
            "Overseeing end-to-end patient workflows and real-time medical data insights across flagship enterprise platforms.",
          ],
          skills: [
            "React.js",
            "TypeScript",
            "Python",
            "FastAPI",
            "PostgreSQL",
            "LLMs",
            "RAG Pipelines",
            "OpenAI APIs",
            "JWT / RBAC",
            "System Architecture",
          ],
        },
        {
          title: "Software Analyst",
          period: "Oct 2025 – Oct 2026",
          duration: "1 yr 1 mo",
          employmentType: "Full-time",
          description: [
            "Engineered responsive full-stack modules and RESTful APIs using React.js, Node.js, Express.js, and Python.",
            "Collaborated with cross-functional teams to build property and healthcare platforms with MySQL and PostgreSQL database operations.",
            "Implemented client-side features, automated data validation, and integrated machine learning inference endpoints.",
            "Participated in agile sprints, code reviews, and DevOps deployment workflows via Linux and Git.",
          ],
          skills: [
            "React.js",
            "Node.js",
            "Express.js",
            "RESTful APIs",
            "MySQL",
            "PostgreSQL",
            "Python",
            "Git",
            "Agile / Jira",
          ],
        },
      ],
    },
    {
      company: "KarvaTech Solutions",
      location: "Lucknow, Uttar Pradesh, India",
      employmentType: "Internship & Training",
      workArrangement: "On-site",
      totalDuration: "1 yr",
      overallPeriod: "Sep 2024 – Aug 2025",
      positions: [
        {
          title: "AI/ML Trainee",
          period: "Mar 2025 – Aug 2025",
          duration: "6 mos",
          employmentType: "Trainee",
          description: [
            "Developed and evaluated machine learning and deep learning models using Python, Scikit-learn, and TensorFlow.",
            "Performed data preprocessing, feature engineering, model training, evaluation, and hyperparameter tuning.",
            "Constructed classification and NLP models to process complex healthcare datasets and extract clinical insights.",
          ],
          skills: [
            "Python",
            "Scikit-learn",
            "TensorFlow",
            "Feature Engineering",
            "Deep Learning",
            "Data Preprocessing",
            "Hyperparameter Tuning",
          ],
        },
        {
          title: "Full Stack Developer Intern",
          period: "Sep 2024 – Mar 2025",
          duration: "7 mos",
          employmentType: "Internship",
          description: [
            "Developed responsive web applications using React.js, JavaScript, HTML, and CSS.",
            "Developed RESTful APIs using Node.js and Express.js and contributed to application testing, debugging, and deployment.",
            "Built responsive client modules, custom product catalogs, and administrative management workflows.",
          ],
          skills: [
            "React.js",
            "JavaScript",
            "Node.js",
            "Express.js",
            "RESTful APIs",
            "HTML5 / CSS3",
            "Testing & Debugging",
            "Deployment",
          ],
        },
      ],
    },
  ];

  return (
    <section id="experience" className="section-experience section-accent relative py-20 overflow-hidden">
      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-badge">Experience</span>
          <h2 className="section-title">Career Progression</h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Timeline of professional growth, promotions, and engineering impact.
          </p>
        </motion.div>

        {/* Outer timeline container */}
        <div className="relative max-w-4xl mx-auto space-y-12">
          {experiences.map((exp, companyIndex) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: companyIndex * 0.1 }}
              className="glass-card p-6 sm:p-8 relative overflow-hidden"
            >
              {/* Left accent color strip */}
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-500 to-violet-600 rounded-l-2xl" />

              {/* Company Header (LinkedIn style) */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-start gap-3.5">
                  <div className="relative h-12 w-12 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-center flex-shrink-0 text-indigo-600 dark:text-indigo-400 shadow-sm">
                    <FaBuilding className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-jakarta text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                        {exp.company}
                      </h3>
                      {exp.companyUrl && (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                          aria-label={`View ${exp.company} on LinkedIn`}
                        >
                          <FaExternalLinkAlt className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-xs text-gray-600 dark:text-gray-400">
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                        {exp.employmentType}
                      </span>
                      <span>•</span>
                      <span>{exp.totalDuration}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <FaMapMarkerAlt className="text-[10px]" />
                        {exp.location}
                      </span>
                      <span>•</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] bg-gray-100 dark:bg-gray-800 font-medium">
                        {exp.workArrangement}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start">
                  <span className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 rounded-full whitespace-nowrap shadow-sm">
                    {exp.overallPeriod}
                  </span>
                </div>
              </div>

              {/* Nested Positions Timeline (LinkedIn style progression) */}
              <div className="relative pt-6 pl-2 sm:pl-4">
                {/* Continuous vertical connector between positions */}
                {exp.positions.length > 1 && (
                  <div className="absolute left-[15px] sm:left-[23px] top-10 bottom-10 w-[2px] bg-gradient-to-b from-indigo-500 via-indigo-400 to-gray-200 dark:to-gray-700" />
                )}

                <div className="space-y-8">
                  {exp.positions.map((pos, posIndex) => (
                    <div key={pos.title} className="relative pl-8 sm:pl-10">
                      {/* Node Indicator on Timeline */}
                      <div className="absolute left-0 top-1.5 flex items-center justify-center">
                        {pos.isPromoted ? (
                          <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md ring-4 ring-indigo-100 dark:ring-indigo-950">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-40" />
                            <FaLevelUpAlt className="w-2.5 h-2.5 rotate-90" />
                          </span>
                        ) : (
                          <span className="h-4 w-4 rounded-full border-2 border-indigo-500 dark:border-indigo-400 bg-white dark:bg-gray-900 shadow-sm" />
                        )}
                      </div>

                      {/* Position Header */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-jakarta text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                            {pos.title}
                          </h4>
                          {pos.isPromoted && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm">
                              Promoted
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-semibold text-gray-800 dark:text-gray-200">
                            {pos.period}
                          </span>
                          <span className="text-gray-400">•</span>
                          <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                            {pos.duration}
                          </span>
                        </div>
                      </div>

                      {/* Role Descriptions */}
                      <div className="space-y-1.5 mt-3">
                        {pos.description.map((item, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-500/70 flex-shrink-0" />
                            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                              {item}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Skills Badges */}
                      <div className="mt-4 pt-3 flex flex-wrap gap-1.5">
                        {pos.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 text-[10px] font-semibold bg-gray-50 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 rounded-md border border-gray-200/80 dark:border-gray-700/80"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;