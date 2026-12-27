'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Space_Grotesk } from 'next/font/google';
import { ExternalLink, FileText } from 'lucide-react';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-space-grotesk',
});

const EXPERIENCES = [
  {
    role: "Trainee Engineer",
    company: "omniXM (Bizlyzer India Pvt. Ltd.)",
    location: "Pune, India",
    date: "Aug 2026 — Present",
    description: [
      "Designed the system architecture for large-scale report generation, cutting end-to-end time from 40–50 minutes to 8–15 seconds.",
      "Ran a POC of 17 OLAP engines (BigQuery, Snowflake, ClickHouse, StarRocks +13) across 10 parameters, then completed the full data migration from Cosmos DB and the warehouse to BigQuery and redesigned the calculation layer for faster computation.",
      "Developed OmniSense, an agentic LLM analytics platform for a leading biotech client’s campus data: a multi-agent pipeline (Planner, Executor, Query, Calculations, Presenter, Validator) with RAG and prompt tuning, deployed on Azure.",
      "Shipped the omniXM Architecture Atlas, an interactive map of 55 CXM workflows, 900+ UI steps and 240+ APIs.",
    ],
    tech: ["BigQuery", "Snowflake", "Azure", "LLMs", "RAG", "Agentic AI", "TypeScript"],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Univ Technologies",
    location: "Delhi, India",
    date: "Apr 2026 — May 2026",
    description: [
      "Architected a multi-tenant SaaS platform with subdomain routing and cross-domain Firebase Auth, isolating tenants across 50+ institutes in production.",
      "Engineered an AI question-extraction pipeline (Gemini Pro Vision, OCR) converting PDFs and images into test data, cutting educator effort 90%+.",
      "Developed a drag-and-drop landing page builder (React, @dnd-kit) with live preview, letting non-technical owners launch branded sites with zero code.",
    ],
    tech: ["React", "Firebase", "Gemini", "OCR", "Next.js", "@dnd-kit"],
  },
  {
    role: "Full Stack Developer Intern",
    company: "CRITSO",
    location: "Mumbai, India",
    date: "Jul 2025 — Oct 2025",
    description: [
      "Delivered core modules for Accountify, a cloud billing and ERP platform for the diamond and jewelry industry, in an Agile team.",
      "Created an AI-powered form generation tool that cut internal template creation time from 2 days to under 2 minutes.",
      "Implemented a role-based access control (RBAC) system giving admins granular view, edit, delete, and print permissions per user and per form.",
    ],
    tech: ["React.js", "Next.js", "TypeScript", "REST APIs", "RBAC"],
    certificate: "https://drive.google.com/file/d/1LjfUPiEcWiYSLKnHXZbZed2gBUFGQ6P6/view?usp=sharing",
  },
  {
    role: "Frontend Developer | Contract",
    company: "CRITSO",
    location: "Mumbai, India",
    date: "Jun 2025 — Aug 2025",
    description: [
      "Launched bapjimaharaj.com solo, from UI/UX concept to production deployment, owning the full product lifecycle end-to-end.",
    ],
    tech: ["React", "Next.js", "Tailwind CSS", "UI/UX"],
  },
];

const Experience = () => {
  return (
    <section className={`${spaceGrotesk.variable} font-sans min-h-screen w-full bg-black py-32 px-6 md:px-12 relative overflow-hidden`}>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-9xl font-black text-white/5 uppercase tracking-tighter absolute -top-8 md:-top-20 left-0 select-none whitespace-nowrap overflow-hidden">
              EXPERIENCE
            </h2>
            <h3 className="text-3xl md:text-6xl font-bold text-white relative z-10">
              Professional <span className="text-purple-500">Journey</span>
            </h3>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-transparent mt-4 rounded-full" />
          </motion.div>
        </div>

        <div className="relative border-l border-white/10 ml-2 md:ml-6 space-y-12 md:space-y-16">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.role}-${exp.date}`}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-6 md:pl-12 group"
            >
              <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-purple-500 ring-4 ring-black transition-all duration-500 group-hover:scale-150 group-hover:shadow-[0_0_20px_#a855f7]" />

              <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl md:rounded-3xl p-5 md:p-10 border border-white/10 shadow-2xl transition-all duration-500 hover:border-purple-500/30 hover:shadow-purple-500/5 hover:-translate-y-1">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 md:mb-6 gap-3 md:gap-4">
                  <div>
                    <h3 className="text-xl md:text-3xl font-black text-white tracking-tight group-hover:text-purple-400 transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-lg md:text-xl text-purple-500 font-bold mt-1 tracking-wide">{exp.company}</p>
                    <p className="text-xs md:text-sm text-gray-500 font-medium mt-1">{exp.location}</p>
                  </div>
                  <div className="px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] md:text-sm font-bold text-gray-400 tracking-wider whitespace-nowrap self-start">
                    {exp.date}
                  </div>
                </div>

                <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                  {exp.description.map((bullet) => (
                    <li key={bullet} className="text-gray-400 text-xs md:text-base font-medium leading-relaxed flex items-start group/bullet">
                      <span className="text-purple-500 mr-3 md:mr-4 mt-1 md:mt-1.5 text-[10px] md:text-xs transition-transform duration-300 group-hover/bullet:translate-x-1">▹</span>
                      <span className="transition-colors duration-300 group-hover:text-gray-200">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 md:gap-6">
                  <div className="flex flex-wrap gap-1.5 md:gap-2 max-w-md">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 md:px-3 py-0.5 md:py-1 text-[8px] md:text-xs font-bold tracking-widest uppercase bg-purple-900/20 border border-purple-500/30 text-purple-300 rounded-full backdrop-blur-md transition-all duration-300 group-hover:border-purple-500/60 group-hover:bg-purple-900/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {exp.certificate && (
                    <a
                      href={exp.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-xl bg-purple-600 text-white text-[10px] md:text-sm font-bold hover:bg-purple-500 transition-all shadow-lg shadow-purple-900/20 whitespace-nowrap group/btn w-full md:w-auto"
                    >
                      <FileText size={16} className="md:w-[18px] md:h-[18px] transition-transform group-hover/btn:scale-110" />
                      View Certificate
                      <ExternalLink size={12} className="md:w-[14px] md:h-[14px] opacity-50" />
                    </a>
                  )}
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
