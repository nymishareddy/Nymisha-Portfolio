"use client";

import { motion, Variants } from "framer-motion";
import * as Icons from "lucide-react";
import { certifications, Certification } from "@/data/portfolioData";

export default function Certifications() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#09090B] relative scroll-mt-16">
      {/* Background glow accent */}
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-blue-500/3 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Certifications & <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Credentials</span>
          </h2>
          <p className="text-zinc-500 text-sm font-mono tracking-wide">
            Recognitions and learning milestones in AI, Cloud, and Web Development
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Credentials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certifications.map((cert: Certification, index: number) => {
            // Dynamically lookup the Lucide icon from the string reference
            const LucideIcon = (Icons as any)[cert.iconName] || Icons.Award;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="glass-card p-6 rounded-2xl border border-zinc-900 bg-zinc-950/45 hover:-translate-y-1 duration-300 relative group overflow-hidden flex flex-col justify-between"
              >
                {/* Decorative glowing gradient inside card */}
                <div className="absolute -inset-px bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Badge & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 text-cyan-400 group-hover:text-blue-400 group-hover:border-blue-500/35 transition-colors duration-300">
                      <LucideIcon className="w-5.5 h-5.5" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-500 bg-zinc-900/60 border border-zinc-800/80 px-2.5 py-1 rounded-md">
                      Verified
                    </span>
                  </div>

                  {/* Title and Issuer */}
                  <h3 className="text-sm font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors duration-300 mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono tracking-wide mb-6">
                    {cert.issuer}
                  </p>
                </div>

                {/* Interactive link */}
                <div className="border-t border-zinc-900/80 pt-4 flex items-center justify-between mt-auto">
                  {cert.credentialUrl && cert.credentialUrl !== "#" ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      Verify Credential <Icons.ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-zinc-600">Project Credential</span>
                  )}
                </div>
              </motion.div>
            );
          })}

          {/* Easy Add Placeholder Card */}
          <motion.div
            variants={cardVariants}
            className="border border-dashed border-zinc-800 bg-zinc-950/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center select-none opacity-60 hover:opacity-100 hover:border-zinc-700 hover:bg-zinc-950/20 transition-all duration-300 min-h-[190px]"
          >
            <div className="w-10 h-10 rounded-full border border-dashed border-zinc-800 flex items-center justify-center mb-3 text-zinc-500">
              <Icons.Plus className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-bold text-zinc-400 uppercase font-mono tracking-wider">
              More Coming Soon
            </h3>
            <p className="text-[10px] text-zinc-600 max-w-[200px] mt-1 leading-normal font-light">
              Add certificates and badges directly in the portfolio data array.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
