"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp, Layers, Terminal } from "lucide-react";
import { projects, Project } from "@/data/portfolioData";

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Projects() {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedProjectId === id) {
      setExpandedProjectId(null);
    } else {
      setExpandedProjectId(id);
    }
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#09090B] relative scroll-mt-16">
      {/* Background glow decorator */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-r from-blue-500/3 via-purple-500/2 to-cyan-500/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Featured <span className="bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-zinc-500 text-sm font-mono tracking-wide">
            A showcase of my recent full stack applications and AI/ML experiments
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {projects.map((project: Project) => {
            const isExpanded = expandedProjectId === project.id;

            return (
              <motion.div
                key={project.id}
                layout="position"
                className="glass-card rounded-2xl border border-zinc-900 bg-zinc-950/40 overflow-hidden shadow-xl"
              >
                {/* Visual Placeholder (Simulated Editor/Browser UI) */}
                <div className="relative h-48 bg-gradient-to-br from-zinc-950 to-zinc-900 border-b border-zinc-900 overflow-hidden flex items-center justify-center group">
                  {/* Glowing backing overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-50 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  {/* Mock browser header */}
                  <div className="absolute top-0 inset-x-0 h-6 bg-zinc-900/80 border-b border-zinc-950 flex items-center px-3 justify-between">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                    </div>
                    <div className="text-[9px] font-mono text-zinc-600 truncate max-w-[120px]">{project.title.toLowerCase().replace(/\s+/g, '-')}.html</div>
                    <div className="w-4" />
                  </div>

                  {/* Aesthetic visual content */}
                  <div className="flex flex-col items-center justify-center p-6 text-center select-none">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-center mb-3 text-zinc-400 group-hover:text-blue-400 transition-colors duration-300">
                      {project.tech.includes("Machine Learning") || project.tech.includes("Python") ? (
                        <Terminal className="w-6 h-6" />
                      ) : (
                        <Layers className="w-6 h-6" />
                      )}
                    </div>
                    <h3 className="text-sm font-bold font-mono tracking-wider text-zinc-300 uppercase group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <div className="mt-2 flex gap-1.5 flex-wrap justify-center max-w-[280px]">
                      {project.tech.slice(0, 3).map((t, idx) => (
                        <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-500 border border-zinc-800">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Main Body */}
                <div className="p-6">
                  {/* Tech stack badge list */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-[10px] font-mono text-blue-300 font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Expandable Details Container */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-zinc-900 pt-5 mt-5"
                      >
                        {/* Deep-dive walkthrough */}
                        <div className="mb-5">
                          <h4 className="text-xs font-bold uppercase font-mono text-zinc-500 tracking-wider mb-2">
                            Overview & Implementation
                          </h4>
                          <p className="text-zinc-400 text-xs leading-relaxed font-light">
                            {project.details}
                          </p>
                        </div>

                        {/* Bulleted features list */}
                        <div className="mb-5">
                          <h4 className="text-xs font-bold uppercase font-mono text-zinc-500 tracking-wider mb-3">
                            Key Features
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-zinc-400 text-xs font-light">
                            {project.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Card Bottom Panel (CTAs and expand toggle) */}
                  <div className="flex items-center justify-between border-t border-zinc-900/60 pt-4 mt-4">
                    <div className="flex items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <GithubIcon /> Code
                      </a>
                      
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                        >
                          <ExternalLink className="w-4 h-4" /> Live Demo
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => toggleExpand(project.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-400 hover:text-white hover:bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800 transition-all cursor-pointer"
                    >
                      {isExpanded ? (
                        <>Collapse <ChevronUp className="w-3.5 h-3.5" /></>
                      ) : (
                        <>Details <ChevronDown className="w-3.5 h-3.5" /></>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
