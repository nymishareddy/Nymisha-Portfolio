"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code, Brain, Cloud, Rocket, Compass } from "lucide-react";
import { personalDetails } from "@/data/portfolioData";

export default function About() {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Computer Science Graduate",
      description: "B.Tech from Keshav Memorial Institute of Technology (KMIT)."
    },
    {
      icon: Code,
      title: "Full Stack Developer",
      description: "Passionate about building scalable frontends and secure, performant backends."
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "Experienced with predictive modeling, NLP, and Generative AI technologies."
    },
    {
      icon: Cloud,
      title: "Cloud & Dev Tools",
      description: "Familiar with AWS services, deployment pipelines, and database designs."
    },
    {
      icon: Rocket,
      title: "Quick Learner",
      description: "Eager to learn new tools and frameworks, adapting rapidly to team needs."
    },
    {
      icon: Compass,
      title: "Problem Solver",
      description: "Analytical mindset focused on building practical solutions to real-world issues."
    }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#09090B] relative scroll-mt-16">
      {/* Background glow accent */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            About <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Syntax Highlighted Editor Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 w-full"
          >
            <div className="w-full rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950/80 shadow-2xl backdrop-blur-md">
              {/* IDE Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/60 border-b border-zinc-800/80">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-xs text-zinc-500 font-mono">aboutMe.json</div>
                <div className="w-12" /> {/* Spacer */}
              </div>

              {/* IDE Content */}
              <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed text-zinc-400 overflow-x-auto">
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">1</span>
                  <span>{"{"}</span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">2</span>
                  <span className="pl-4">
                    <span className="text-blue-400">"name"</span>: <span className="text-emerald-400">"C. Nymisha Reddy"</span>,
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">3</span>
                  <span className="pl-4">
                    <span className="text-blue-400">"role"</span>: <span className="text-emerald-400">"Computer Science Graduate"</span>,
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">4</span>
                  <span className="pl-4">
                    <span className="text-blue-400">"location"</span>: <span className="text-emerald-400">"Hyderabad, India"</span>,
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">5</span>
                  <span className="pl-4">
                    <span className="text-blue-400">"interests"</span>: [
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">6</span>
                  <span className="pl-8">
                    <span className="text-purple-400">"Full Stack Web Development"</span>,
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">7</span>
                  <span className="pl-8">
                    <span className="text-purple-400">"Generative AI & ML"</span>,
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">8</span>
                  <span className="pl-8">
                    <span className="text-purple-400">"Cloud Solutions (AWS, OCI)"</span>
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">9</span>
                  <span className="pl-4">],</span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">10</span>
                  <span className="pl-4">
                    <span className="text-blue-400">"currentlySeeking"</span>: <span className="text-cyan-400">"Software Engineer Roles"</span>,
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">11</span>
                  <span className="pl-4">
                    <span className="text-blue-400">"openToOpportunities"</span>: <span className="text-amber-500">true</span>
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-600 select-none mr-4 w-4 text-right">12</span>
                  <span>{"}"}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Description and Structured Grid */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
              Computer Science Engineer & Full-Stack Developer
            </h3>
            
            <p className="text-zinc-400 font-light leading-relaxed mb-8">
              {personalDetails.summary}
            </p>

            {/* Structured highlight grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 hover:border-zinc-800 hover:bg-zinc-900/10 transition-all duration-300"
                >
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-0.5">{item.title}</h4>
                    <p className="text-xs text-zinc-500 leading-normal">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
