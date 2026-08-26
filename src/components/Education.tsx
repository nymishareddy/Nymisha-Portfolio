"use client";

import { motion, Variants } from "framer-motion";
import { GraduationCap, Award, MapPin } from "lucide-react";
import { educationList, type Education as EducationItem } from "@/data/portfolioData";

export default function Education() {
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
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#09090B] relative scroll-mt-16">
      {/* Background glow decorator */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-blue-500/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Education <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Timeline</span>
          </h2>
          <p className="text-zinc-500 text-sm font-mono tracking-wide">
            My academic foundation and educational milestones
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Education Stack */}
        <div className="relative border-l border-zinc-800 ml-4 sm:ml-6 pl-6 sm:pl-8 py-2">
          {/* Vertical Timeline Path */}
          <div className="absolute top-0 left-[-1px] w-[2px] h-full bg-gradient-to-b from-purple-500 via-blue-500 to-transparent pointer-events-none" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-10"
          >
            {educationList.map((edu: EducationItem, index: number) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="relative group"
              >
                {/* Node */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#09090B] border border-purple-500 flex items-center justify-center group-hover:scale-125 duration-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                </div>

                {/* Card */}
                <div className="glass-card p-6 rounded-2xl border border-zinc-900 bg-zinc-950/40 relative overflow-hidden group-hover:border-zinc-800 duration-300">
                  {/* Decorative glowing gradient inside card */}
                  <div className="absolute -inset-px bg-gradient-to-br from-purple-500/0 via-blue-500/0 to-cyan-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Header content */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 font-medium">
                        {edu.field}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5">
                      <span className="text-[10px] sm:text-xs font-mono font-semibold text-purple-400 bg-purple-500/5 border border-purple-500/20 px-2.5 py-1 rounded-md w-fit">
                        {edu.duration}
                      </span>
                    </div>
                  </div>

                  {/* School Name & Location */}
                  <div className="flex items-center gap-2 text-zinc-500 text-xs sm:text-sm mb-4">
                    <span className="font-semibold text-zinc-400">{edu.institution}</span>
                  </div>

                  {/* Grade Badge */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div className="text-xs">
                      <span className="text-zinc-500 font-mono mr-1">{edu.gradeLabel}:</span>
                      <span className="text-white font-bold font-mono bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
