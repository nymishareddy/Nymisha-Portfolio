"use client";

import { motion, Variants } from "framer-motion";
import { Terminal, Layout, Database, Cloud } from "lucide-react";
import { skillList } from "@/data/portfolioData";

const categoryIcons: Record<string, any> = {
  "Languages": Terminal,
  "Frontend Development": Layout,
  "Backend & Databases": Database,
  "Cloud & Developer Tools": Cloud,
};

// Define color schemes for badges based on category color
const colorStyles: Record<string, { border: string; bg: string; text: string; glow: string }> = {
  cyan: {
    border: "border-cyan-500/25 hover:border-cyan-400/50",
    bg: "bg-cyan-500/5 hover:bg-cyan-500/10",
    text: "text-cyan-300",
    glow: "shadow-cyan-500/10"
  },
  blue: {
    border: "border-blue-500/25 hover:border-blue-400/50",
    bg: "bg-blue-500/5 hover:bg-blue-500/10",
    text: "text-blue-300",
    glow: "shadow-blue-500/10"
  },
  purple: {
    border: "border-purple-500/25 hover:border-purple-400/50",
    bg: "bg-purple-500/5 hover:bg-purple-500/10",
    text: "text-purple-300",
    glow: "shadow-purple-500/10"
  },
  emerald: {
    border: "border-emerald-500/25 hover:border-emerald-400/50",
    bg: "bg-emerald-500/5 hover:bg-emerald-500/10",
    text: "text-emerald-300",
    glow: "shadow-emerald-500/10"
  }
};

export default function TechStack() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#09090B] relative scroll-mt-16">
      {/* Background glow blur */}
      <div className="absolute bottom-12 right-12 w-80 h-80 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Tech <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">Stack</span>
          </h2>
          <p className="text-zinc-500 text-sm font-mono tracking-wide">
            Languages, frameworks, and developer tools I work with
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillList.map((cat, index) => {
            const Icon = categoryIcons[cat.category] || Terminal;
            const style = colorStyles[cat.color] || colorStyles.blue;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="glass-card p-6 rounded-2xl relative group overflow-hidden border border-zinc-900 bg-zinc-950/40 hover:scale-[1.02] hover:-translate-y-1 duration-300"
              >
                {/* Glow border background decoration */}
                <div className={`absolute -inset-px bg-gradient-to-br from-transparent via-transparent to-${cat.color}-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none`} />

                {/* Card Title Header */}
                <div className="flex items-center gap-3 mb-6 border-b border-zinc-900 pb-4">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-900 text-${cat.color}-400 border border-zinc-800`}>
                    <Icon className="w-5 h-5 animate-pulse" />
                  </div>
                  <h3 className="text-sm font-bold tracking-wider text-white uppercase">{cat.category}</h3>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill, sIdx) => (
                    <motion.div
                      key={sIdx}
                      whileHover={{ scale: 1.05 }}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${style.border} ${style.bg} ${style.text} ${style.glow} shadow-sm transition-all duration-300 cursor-default font-mono flex items-center`}
                    >
                      {skill.name}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
