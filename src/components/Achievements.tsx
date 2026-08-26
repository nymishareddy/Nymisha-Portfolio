"use client";

import { motion, Variants } from "framer-motion";
import { Star, Award, Calendar } from "lucide-react";
import { achievements, Achievement } from "@/data/portfolioData";

export default function Achievements() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#09090B] relative scroll-mt-16">
      {/* Background glow decorator */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Key <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-zinc-500 text-sm font-mono tracking-wide">
            Highlights of my technical projects, hackathons, and self-learning journey
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-zinc-800 ml-4 sm:ml-6 pl-6 sm:pl-8 py-2">
          {/* Vertical Glowing Line overlay */}
          <div className="absolute top-0 left-[-1px] w-[2px] h-full bg-gradient-to-b from-blue-500 via-purple-500 to-transparent pointer-events-none" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-10"
          >
            {achievements.map((ach: Achievement, index: number) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative group"
              >
                {/* Timeline node */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#09090B] border border-blue-500 flex items-center justify-center group-hover:scale-125 duration-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping absolute" />
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                </div>

                {/* Achievement Card */}
                <div className="glass-card p-6 rounded-2xl border border-zinc-900 bg-zinc-950/40 relative overflow-hidden group-hover:border-zinc-800 duration-300">
                  {/* Internal Glow on Card Hover */}
                  <div className="absolute -inset-px bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-cyan-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
                        <Award className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-white tracking-wide group-hover:text-cyan-300 transition-colors">
                        {ach.title}
                      </h3>
                    </div>

                    {ach.date && (
                      <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-mono text-zinc-500 bg-zinc-900/60 border border-zinc-850 px-2 py-0.5 rounded">
                        <Calendar className="w-3 h-3" /> {ach.date}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
