"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import CanvasParticles from "@/components/CanvasParticles";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Intro Loading Overlay */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Portfolio Workspace */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative min-h-screen bg-[#09090B] text-zinc-100 flex flex-col overflow-x-hidden selection:bg-purple-500/30 selection:text-purple-200"
        >
          {/* Performance optimized background particle network */}
          <CanvasParticles />

          {/* Sticky Header Nav */}
          <Navbar />

          {/* Portfolio Sections */}
          <main className="flex-grow z-10 relative">
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Certifications />
            <Achievements />
            <Education />
            <Contact />
          </main>

          {/* Footer bar */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}
