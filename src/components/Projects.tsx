"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "E-Commerce Reimagined",
    category: "Web Development / 3D",
    description: "A futuristic headless commerce experience utilizing React Three Fiber and Next.js.",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2694&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Financial Dashboard",
    category: "Product Design",
    description: "Real-time analytics and data visualization for a global fintech startup.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "AI Chat Interface",
    category: "UI/UX Architecture",
    description: "A clean, performant, and highly interactive ChatGPT-like interface built from scratch.",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c34a62820?q=80&w=2574&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Virtual Reality Portal",
    category: "Creative Technology",
    description: "Immersive WebXR experiences delivered seamlessly across modern browsers.",
    image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?q=80&w=2670&auto=format&fit=crop",
  }
];

export default function Projects() {
  return (
    <section className="relative z-20 bg-[#121212] pt-24 pb-48 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-24">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
        >
          <div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-4">
              Selected Work
            </h2>
            <p className="text-lg text-white/50 max-w-md">
              A collection of digital platforms, immersive experiences, and scalable software solutions.
            </p>
          </div>
          <button className="flex items-center gap-2 text-white pb-2 border-b border-white/30 hover:border-white transition-colors uppercase tracking-widest text-sm font-medium">
            View Archive <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-6 bg-white/5 border border-white/10">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10" />
              </div>
              
              <div className="flex flex-col gap-2 relative">
                <p className="text-white/40 uppercase tracking-widest text-xs font-semibold">
                  {project.category}
                </p>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-white group-hover:text-white/80 transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-6 h-6 text-white/30 group-hover:text-white transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <p className="text-white/60 text-sm md:text-base max-w-sm mt-2">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
