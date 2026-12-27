'use client';

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const TECH_ASSETS = [
  { name: "React", url: "/Images/react.png" },
  { name: "Next.js", url: "/Images/next.png" },
  { name: "TypeScript", url: "/Images/ts.png" },
  { name: "Node.js", url: "/Images/node.png" },
  { name: "Express", url: "/Images/express.png" },
  { name: "MongoDB", url: "/Images/mdb.png" },
  { name: "Docker", url: "/Images/docker.png" },
  { name: "Redis", url: "/Images/radis.png" },
  { name: "FastAPI", url: "/Images/fastapi.png" },
  { name: "MySQL", url: "/Images/mysql.png" },
  { name: "C++", url: "/Images/cpp.png" },
  { name: "Socket.io", url: "/Images/io.png" },
  { name: "Tailwind", url: "/Images/tailwind.png" },
  { name: "Python", url: "/Images/py.jpeg" },
  { name: "Redux", url: "/Images/redux.png" },
  { name: "JS", url: "/Images/js.png" },
  { name: "SQL", url: "/Images/sql.png" },
];

const STEP = 360 / TECH_ASSETS.length;

const TechStack = () => {
  const { ref: containerRef, inView } = useInView({ threshold: 0.15, triggerOnce: false });
  const [radius, setRadius] = useState(380);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      if (width < 640) setRadius(Math.round(width * 0.55));
      else if (width < 1024) setRadius(420);
      else setRadius(520);
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section
      ref={containerRef}
      className="h-screen w-full relative bg-black overflow-hidden flex flex-col items-center justify-center"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_#8b5cf618_0%,_transparent_55%)]" />

      <div className="absolute top-16 left-0 w-full px-10 z-20 pointer-events-none">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-6xl md:text-9xl font-black text-white/5 uppercase tracking-tighter absolute -top-10 md:-top-20 left-10 select-none">Technical</h2>
          <h3 className="text-4xl md:text-6xl font-bold text-white relative z-10">Technical <span className="text-purple-500">Stack</span></h3>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-transparent mt-4 rounded-full" />
        </motion.div>
      </div>

      <div
        className="relative z-10 w-full h-[420px] md:h-[520px] flex items-center justify-center"
        style={{ perspective: "1100px" }}
      >
        <div className={`relative w-0 h-0 tech-orbit ${inView ? "" : "is-paused"}`}>
          {TECH_ASSETS.map((tech, i) => (
            <article
              key={tech.name}
              className="absolute left-0 top-0 w-28 h-40 md:w-36 md:h-52 -ml-14 md:-ml-[72px] -mt-20 md:-mt-[104px] rounded-2xl border border-white/10 bg-[#0c0c12] flex flex-col items-center justify-center gap-3 p-4"
              style={{
                transform: `rotateY(${i * STEP}deg) translateZ(${radius}px)`,
                backfaceVisibility: "hidden",
              }}
            >
              <div className="relative w-14 h-14 md:w-20 md:h-20">
                <Image
                  src={tech.url}
                  alt={tech.name}
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <h4 className="text-white font-mono text-[9px] md:text-[11px] font-bold tracking-[0.18em] uppercase text-center opacity-70">
                {tech.name}
              </h4>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
