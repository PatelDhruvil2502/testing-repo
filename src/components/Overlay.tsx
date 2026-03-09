"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);

  // We are putting the overlay text sections *on top* of the canvas,
  // spanning the same 500vh height so they scroll exactly alongside it.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Section 1: 0% to 20%
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -150]);

  // Section 2: 25% to 55%
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.55], [100, -100]);

  // Section 3: 60% to 90%
  const opacity3 = useTransform(scrollYProgress, [0.6, 0.7, 0.8, 0.9], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.6, 0.9], [100, -100]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-10 w-full h-[500vh] pointer-events-none">
      
      {/* SECTION 1: 0% */}
      <motion.div 
        style={{ opacity: opacity1, y: y1 }}
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center p-8 text-center"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white drop-shadow-2xl mb-4">
          DHRUVIL PATEL
        </h1>
        <p className="text-xl md:text-2xl text-white/80 font-medium tracking-wide">
          Senior Creative Developer
        </p>
      </motion.div>

      {/* SECTION 2: 30% */}
      <motion.div 
        style={{ opacity: opacity2, y: y2 }}
        className="sticky top-0 h-screen w-full flex flex-col items-start justify-center p-8 md:p-24 lg:p-32"
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl drop-shadow-xl text-left leading-tight">
          I build <span className="text-white/60 italic">digital</span><br/>experiences.
        </h2>
        <div className="w-24 h-1 bg-white mt-8 opacity-50" />
      </motion.div>

      {/* SECTION 3: 60% */}
      <motion.div 
        style={{ opacity: opacity3, y: y3 }}
        className="sticky top-0 h-screen w-full flex flex-col items-end justify-center p-8 md:p-24 lg:p-32 text-right"
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl drop-shadow-xl leading-tight">
          Bridging the gap between <br />
          <span className="text-white/60 italic">design</span> & <span className="text-white/60 italic">engineering</span>.
        </h2>
        <div className="w-24 h-1 bg-white mt-8 opacity-50 self-end" />
      </motion.div>

    </div>
  );
}
