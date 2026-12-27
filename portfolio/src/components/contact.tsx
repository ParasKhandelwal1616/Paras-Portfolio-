'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Space_Grotesk } from 'next/font/google';
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-space-grotesk',
});

const LINKS = [
  {
    label: "Email",
    value: "parasprince161616@gmail.com",
    href: "mailto:parasprince161616@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 8989083778",
    href: "tel:+918989083778",
    icon: Phone,
  },
  {
    label: "Location",
    value: "Pune, India",
    href: undefined,
    icon: MapPin,
  },
  {
    label: "GitHub",
    value: "ParasKhandelwal1616",
    href: "https://github.com/ParasKhandelwal1616",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "paras-khandelwal",
    href: "https://www.linkedin.com/in/paras-khandelwal/",
    icon: Linkedin,
  },
];

const Contact = () => {
  return (
    <footer className={`${spaceGrotesk.variable} font-sans w-full bg-black px-6 md:px-12 pb-16 pt-8 relative overflow-hidden`}>
      <div className="max-w-7xl mx-auto relative z-10 border-t border-white/10 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-purple-400 font-mono mb-3">Get in touch</p>
            <h3 className="text-3xl md:text-5xl font-bold text-white">
              Paras <span className="text-purple-500">Khandelwal</span>
            </h3>
            <p className="text-gray-500 mt-3 text-sm md:text-base max-w-md">
              Trainee Engineer at omniXM — full-stack, data platforms, and agentic AI systems.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {LINKS.map((item) => {
              const Icon = item.icon;
              const inner = (
                <>
                  <Icon size={16} className="text-purple-400 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500">{item.label}</p>
                    <p className="text-sm text-gray-200">{item.value}</p>
                  </div>
                </>
              );

              if (!item.href) {
                return (
                  <div key={item.label} className="flex items-center gap-3 px-3 py-2">
                    {inner}
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors"
                >
                  {inner}
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Contact;
