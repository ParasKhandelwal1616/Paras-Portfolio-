'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Space_Grotesk } from 'next/font/google';
import { Award, GraduationCap } from 'lucide-react';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-space-grotesk',
});

const EDUCATION = [
  {
    school: "MITS Gwalior",
    place: "Gwalior, Madhya Pradesh, India",
    dates: "2023 — 2027",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    detail: "CGPA: 7.2",
  },
  {
    school: "IIT Madras",
    place: "Madras, Tamil Nadu, India",
    dates: "2024 — 2026",
    degree: "BS in Data Science",
    detail: "Foundation Level completed",
  },
];

const HONORS = [
  "Rank 1/350 — Codathon 2.0 inter-college coding competition, organized by IETE",
  "120-day streak: 250+ C++ DSA solutions, projects and interview prep, documented daily on LinkedIn",
  "Open-source contributor to CCExtractor/ccsync — Taskwarrior III sync app; authored a GSoC 2026 proposal",
  "Development Lead, Heritage & Tourism Club (MITS-DU) — led 5 developers on a MERN quiz platform (200+ concurrent users)",
];

const Education = () => {
  return (
    <section className={`${spaceGrotesk.variable} font-sans w-full bg-black py-24 md:py-32 px-6 md:px-12 relative overflow-hidden`}>
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-9xl font-black text-white/5 uppercase tracking-tighter absolute -top-8 md:-top-20 left-0 select-none whitespace-nowrap overflow-hidden">
              EDUCATION
            </h2>
            <h3 className="text-3xl md:text-6xl font-bold text-white relative z-10">
              Education & <span className="text-purple-500">Honors</span>
            </h3>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-transparent mt-4 rounded-full" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          {EDUCATION.map((ed, index) => (
            <motion.div
              key={ed.school}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/10 hover:border-purple-500/30 transition-all"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-purple-900/30 border border-purple-500/30 text-purple-300">
                    <GraduationCap size={20} />
                  </div>
                  <h4 className="text-xl md:text-2xl font-black text-white">{ed.school}</h4>
                </div>
                <span className="text-[10px] md:text-xs font-bold text-gray-400 tracking-wider whitespace-nowrap px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  {ed.dates}
                </span>
              </div>
              <p className="text-purple-400 font-semibold text-sm md:text-base">{ed.degree}</p>
              <p className="text-gray-500 text-xs md:text-sm mt-1">{ed.place}</p>
              <p className="text-gray-300 text-sm mt-4">{ed.detail}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-10 border border-white/10"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-purple-900/30 border border-purple-500/30 text-purple-300">
              <Award size={20} />
            </div>
            <h4 className="text-2xl md:text-3xl font-black text-white">Honors</h4>
          </div>
          <ul className="space-y-4">
            {HONORS.map((item) => (
              <li key={item} className="text-gray-400 text-sm md:text-base font-medium leading-relaxed flex items-start">
                <span className="text-purple-500 mr-3 mt-1 text-xs">▹</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
