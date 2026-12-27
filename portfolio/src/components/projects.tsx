'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const PROJECTS = [
  {
    title: "Runforge",
    description: "AI-powered CI/CD diagnosis GitHub App. Groq analyzes failed workflows and posts root-cause fixes on PRs, cutting debug time from 50–60 min to under 2. Async webhook pipeline (BullMQ, Redis) answers GitHub in <100ms. Live on the GitHub Apps Marketplace — 57+ real CI failures across 7+ repos.",
    image: null,
    tech: ["Node.js", "TypeScript", "BullMQ", "Redis", "MongoDB", "Groq AI"],
    github: "https://github.com/ParasKhandelwal1616/Runforge",
    link: "https://github.com/ParasKhandelwal1616/Runforge",
  },
  {
    title: "NexusIDE",
    description: "Collaborative cloud code editor with a Docker sandbox for Python, C++, Java and JS at sub-500ms latency. Real-time editing via Yjs CRDTs and WebSockets, live cursors, and multi-user sync under 50ms. Full-stack CI/CD and a MongoDB architecture that cut project load times by 40%.",
    image: "/NexusIDE.png",
    tech: ["Next.js", "TypeScript", "Docker", "Node.js", "Socket.io", "Yjs", "MongoDB"],
    github: "https://github.com/ParasKhandelwal1616/Colabrative-IDE",
    link: "https://nexus-ide-v1.vercel.app",
  },
  {
    title: "Sentinel EWS",
    description: "Disaster early warning system with real-time WebSocket broadcasting, an offline-first IndexedDB vault for zero-signal environments, and multimodal AI for autonomous threat verification.",
    image: "/sentenalews.png",
    tech: ["Next.js", "Node.js", "IndexedDB", "WebSockets", "Gemini AI"],
    github: "https://github.com/ParasKhandelwal1616/sentinel-ews",
    link: "https://sentinel-ews.vercel.app",
  },
  {
    title: "RestForge API Workspace",
    description: "Collaborative API testing and documentation workspace. Multiple developers can concurrently build, test, and debug REST endpoints with synchronized request state.",
    image: "/api testing.png",
    tech: ["React", "Node.js", "Socket.io", "Express", "Tailwind CSS"],
    github: "https://github.com/ParasKhandelwal1616/API-Collabe-testing",
    link: "https://api-collabe-testing-972m.vercel.app/",
  },
  {
    title: "MITS Freshers Portal",
    description: "Event management and registration platform for the incoming freshman class — concurrent registrations, dynamic ticketing, and a live event dashboard.",
    image: "/Mits fressers.png",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
    github: "https://github.com/ParasKhandelwal1616/MITS-Fresher",
    link: "https://mits-fresher.vercel.app",
  },
  {
    title: "Heritage & Tourism Club",
    description: "Official club platform and MERN quiz app led as Development Lead — 5 developers, 200+ concurrent users, component-driven architecture and production deploys.",
    image: "/club.png",
    tech: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS", "Vercel"],
    github: "https://github.com/ParasKhandelwal1616/Heritage-Tourism-Web-Portal",
    link: "https://heritage-tourism-web-portal-tv5t.vercel.app/",
  },
];

const ProjectCard = ({ project, index }: { project: typeof PROJECTS[0], index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isTap, setIsTap] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { damping: 20, stiffness: 150 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { damping: 20, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsTap(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setIsTap(!isTap)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{
        perspective: '1000px',
      }}
      className="group relative w-full h-[380px] md:h-[480px] rounded-3xl cursor-pointer"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative w-full h-full rounded-3xl overflow-hidden border border-white/10 bg-black shadow-2xl ${isTap ? 'border-purple-500/50' : ''}`}
      >
        {/* Background Image - Zoom corrected */}
        <div className="absolute inset-0 z-0">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className={`object-cover transition-opacity duration-700 ${isTap ? 'opacity-40' : 'opacity-90'} group-hover:opacity-40`}
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br from-purple-950 via-indigo-950 to-black transition-opacity duration-700 ${isTap ? 'opacity-50' : 'opacity-100'} group-hover:opacity-50`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_#8b5cf640,_transparent_50%)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-5xl md:text-7xl font-black text-white/10 tracking-tighter uppercase">{project.title}</span>
              </div>
            </div>
          )}
        </div>

        {/* Static Bottom Gradient for readability */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-2 ${isTap ? 'opacity-100' : 'opacity-60'} group-hover:opacity-100 transition-opacity duration-500`} />

        {/* Content Layer */}
        <div className="relative z-10 h-full p-6 md:p-8 flex flex-col justify-end" style={{ transform: 'translateZ(40px)' }}>
          {/* Tech Tags */}
          <div className={`flex flex-wrap gap-2 mb-3 md:mb-4 ${isTap ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100`}>
            {project.tech.map((t) => (
              <span key={t} className="px-2 md:px-3 py-1 text-[8px] md:text-[10px] font-bold tracking-widest uppercase bg-purple-900/80 border border-purple-400/50 text-white rounded-full backdrop-blur-md">
                {t}
              </span>
            ))}
          </div>
          
          {/* Title */}
          <h3 className={`text-xl md:text-3xl font-black text-white mb-2 tracking-tight transition-all duration-500 ${isTap ? 'translate-y-0' : 'translate-y-12 md:translate-y-16'} group-hover:translate-y-0`}>
            {project.title}
          </h3>
          
          {/* Description & Buttons */}
          <div className={`${isTap ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-200`}>
            <p className="text-gray-200 text-xs md:text-sm font-medium leading-relaxed mb-4 md:mb-6 line-clamp-2 md:line-clamp-3">
              {project.description}
            </p>

            <div className="flex gap-3 md:gap-4">
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-[10px] md:text-sm font-semibold hover:bg-white/20 transition-all"
              >
                <Github size={16} className="md:w-[18px] md:h-[18px]" />
                Code
              </a>
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 rounded-xl bg-purple-600 text-white text-[10px] md:text-sm font-semibold hover:bg-purple-500 transition-all shadow-lg shadow-purple-900/20"
              >
                <ExternalLink size={16} className="md:w-[18px] md:h-[18px]" />
                Demo
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section className="min-h-screen w-full bg-black py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-9xl font-black text-white/5 uppercase tracking-tighter absolute -top-10 md:-top-20 left-0 select-none">
              PROJECTS
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold text-white relative z-10">
              Featured <span className="text-purple-500">Projects</span>
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-transparent mt-4 rounded-full" />
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
