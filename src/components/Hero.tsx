"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, FileDown, ArrowRight, ArrowDown } from "lucide-react";
import { personalDetails } from "@/data/portfolioData";

const GithubIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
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

const LinkedinIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const typingPhrases = [
  "Computer Science Engineer",
  "Full Stack Developer",
  "AI & Cloud Enthusiast",
  "Building Scalable Solutions"
];

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typedText, setTypedText] = useState("");
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Custom typing animation effect
  useEffect(() => {
    const currentPhrase = typingPhrases[phraseIndex];
    
    if (!isDeleting && charIndex === currentPhrase.length) {
      // Pause at full word
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
      return;
    }

    const typingSpeed = isDeleting ? 40 : 100;
    const timeout = setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex]);

  useEffect(() => {
    setTypedText(typingPhrases[phraseIndex].substring(0, charIndex));
  }, [charIndex, phraseIndex]);

  // Spotlight pointer effect
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleScrollToSection = (targetId: string) => {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8 bg-[#09090B]"
    >
      {/* Glow Spotlight Effect */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-10"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.08), transparent 75%)`
          }}
        />
      )}

      {/* Floating Blobs (Background) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 blur-[100px] rounded-full animate-pulse-glow-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/8 blur-[100px] rounded-full animate-pulse-glow-medium" />
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-cyan-500/6 blur-[90px] rounded-full animate-pulse-glow-fast" />
      </div>

      <div className="max-w-4xl mx-auto text-center z-20 relative flex flex-col items-center">
        {/* Hello Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          Hello, I'm
        </motion.div>

        {/* Large Name */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4"
        >
          {personalDetails.name}
        </motion.h1>

        {/* Professional Role - Typing */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-10 sm:h-12 text-lg sm:text-2xl font-mono text-zinc-400 font-medium tracking-wide flex items-center mb-6"
        >
          <span>{typedText}</span>
          <span className="w-1.5 h-5 ml-1 bg-cyan-400 animate-[blink_0.8s_step-end_infinite]" />
        </motion.div>

        {/* Short Statement */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-sm sm:text-base text-zinc-400 max-w-xl mb-10 leading-relaxed font-light"
        >
          Building Full Stack & AI-powered applications. Passionate about software development, cloud services, and clean scalable systems.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={() => handleScrollToSection("projects")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold shadow-lg shadow-blue-500/20 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group"
          >
            View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => handleScrollToSection("contact")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 text-zinc-300 hover:text-white text-sm font-semibold hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            Contact Me <Mail className="w-4 h-4" />
          </button>

          <a
            href={personalDetails.resumeUrl}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 text-zinc-300 hover:text-white text-sm font-semibold hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            Download Resume <FileDown className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex items-center gap-5 mt-12"
        >
          <a
            href={personalDetails.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 hover:bg-zinc-900/50 transition-all duration-300 cursor-pointer"
            title="GitHub"
          >
            <GithubIcon />
          </a>
          <a
            href={personalDetails.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 hover:bg-zinc-900/50 transition-all duration-300 cursor-pointer"
            title="LinkedIn"
          >
            <LinkedinIcon />
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-20">
        <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-zinc-500">Scroll</span>
        <button
          onClick={() => handleScrollToSection("about")}
          className="p-1 rounded-full border border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700 transition-colors animate-scroll-bounce cursor-pointer"
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
}
