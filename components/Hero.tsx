"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 grid-pattern" aria-hidden />
      <div className="absolute inset-0 bg-hero-glow" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="chip mb-6 border-accent-cyan/30 bg-accent-cyan/5 text-accent-cyan"
            >
              <Sparkles size={14} className="mr-2" />
              Open to Summer 2027 internships
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]"
            >
              Hi, I'm <span className="gradient-text">Abdullah Syed-Ali</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-5 text-lg sm:text-xl text-gray-300 max-w-2xl"
            >
              Computer Engineering Student · Data Analyst · Machine Learning &
              AI Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-5 text-gray-400 max-w-2xl leading-relaxed"
            >
              I'm a Computer Engineering student at York University with
              experience in data analytics, machine learning, computer vision,
              and cloud-based AI systems. I've shipped projects across employee
              feedback analysis, market intelligence dashboards, ML perception
              stacks, and internship job market analytics — turning raw data
              into intelligent, decision-ready systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="#projects" className="btn-primary">
                View Projects <ArrowRight size={16} />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FileDown size={16} /> View Resume
              </a>
              <a href="#contact" className="btn-secondary">
                <Mail size={16} /> Contact Me
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-8 flex items-center gap-3"
            >
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 grid place-items-center rounded-xl border border-white/10 bg-white/[0.03] hover:border-accent-cyan/40 hover:text-accent-cyan transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 grid place-items-center rounded-xl border border-white/10 bg-white/[0.03] hover:border-accent-cyan/40 hover:text-accent-cyan transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <span className="text-sm text-gray-500 ml-2">
                Milton, Ontario · York University, Lassonde · Class of 2027
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4"
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-accent-cyan/30 via-accent-blue/20 to-accent-violet/30 rounded-3xl blur-2xl opacity-70 animate-float" />
              <div className="relative glass p-6 rounded-3xl">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-3 h-3 rounded-full bg-red-400/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <span className="w-3 h-3 rounded-full bg-green-400/80" />
                  <span className="ml-3 text-xs text-gray-500">
                    abdullah@portfolio:~
                  </span>
                </div>
                <pre className="text-xs leading-relaxed text-gray-300 font-mono whitespace-pre-wrap">
{`> whoami
abdullah_syed_ali

> stack
python · sql · pytorch · tensorflow
react · fastapi · node · aws · azure
opencv · ros2 · lidar · pandas

> currently
building ML perception, analytics
dashboards & cloud-native systems

> seeking
Data / ML / SWE / AI-Cloud internships`}
                </pre>
                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl border border-white/10 p-3">
                    <div className="text-xl font-bold gradient-text">50K+</div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500">
                      Records Analyzed
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 p-3">
                    <div className="text-xl font-bold gradient-text">20+</div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500">
                      FPS Perception
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 p-3">
                    <div className="text-xl font-bold gradient-text">40%</div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500">
                      Noise Reduced
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
