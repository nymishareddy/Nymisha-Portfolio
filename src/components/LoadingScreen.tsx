"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [text, setText] = useState("Initializing system...");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const textStates = [
      { p: 0, t: "Initializing system..." },
      { p: 25, t: "Fetching experience data..." },
      { p: 55, t: "Loading project files..." },
      { p: 80, t: "Polishing interface..." },
      { p: 100, t: "Welcome to my portfolio." },
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < textStates.length - 1) {
        currentStep++;
        setText(textStates[currentStep].t);
        setProgress(textStates[currentStep].p);
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 500); // Brief pause at 100%
      }
    }, 350);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090B]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
    >
      <div className="relative flex flex-col items-center max-w-xs w-full px-4">
        {/* Glow backdrop */}
        <div className="absolute -inset-12 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-2xl rounded-full pointer-events-none" />
        
        {/* Circular progress loader */}
        <div className="relative w-20 h-20 mb-8 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="34"
              className="stroke-zinc-900"
              strokeWidth="2.5"
              fill="transparent"
            />
            <motion.circle
              cx="40"
              cy="40"
              r="34"
              className="stroke-blue-500"
              strokeWidth="3"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 34}
              animate={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - progress / 100) }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute text-xs font-mono text-zinc-400 font-bold">{progress}%</div>
        </div>

        {/* Brand Text */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-base font-semibold tracking-[0.2em] bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400 bg-clip-text text-transparent mb-3"
        >
          C. NYMISHA REDDY
        </motion.h1>

        {/* Informative Text */}
        <motion.p
          key={text}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-mono text-zinc-500 text-center tracking-wide min-h-[1.5rem]"
        >
          {text}
        </motion.p>
      </div>
    </motion.div>
  );
}
