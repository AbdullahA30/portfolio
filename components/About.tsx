"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Cloud,
  Database,
  GraduationCap,
  LineChart,
  Sparkles,
} from "lucide-react";
import Section from "./Section";

const PILLARS = [
  {
    icon: Database,
    title: "Data Analytics",
    body: "Turning raw, messy data into clean pipelines, dashboards, and insights that drive decisions.",
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning & AI",
    body: "Training, evaluating, and deploying ML models — from classical scikit-learn to deep learning and LLM workflows.",
  },
  {
    icon: Cloud,
    title: "Cloud & Software",
    body: "Building cloud-native systems on AWS and Azure with Python, FastAPI, React, and modern DevOps practices.",
  },
];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title={
        <>
          A builder at the intersection of <span className="gradient-text">data, ML, and cloud</span>.
        </>
      }
      description="I'm a Computer Engineering student at York University's Lassonde School of Engineering, graduating April 2027. I love working at the boundary between data and software — building things that turn raw data into intelligent, useful products."
    >
      <div className="grid lg:grid-cols-5 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 glass p-8"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 border border-white/10">
              <GraduationCap size={20} className="text-accent-cyan" />
            </div>
            <div>
              <div className="font-semibold">York University</div>
              <div className="text-sm text-gray-400">
                Lassonde School of Engineering
              </div>
            </div>
          </div>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-gray-500">Program</span>
              <span>B.Eng. Computer Engineering</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-gray-500">Graduation</span>
              <span>April 2027</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-gray-500">Location</span>
              <span>Milton, Ontario</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Focus</span>
              <span>Data · ML · Cloud · Robotics</span>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <Sparkles size={16} className="text-accent-cyan mt-1 shrink-0" />
            <p className="text-sm text-gray-300">
              Experience across <strong className="text-white">Amazon</strong>,{" "}
              <strong className="text-white">Wayfair</strong>,{" "}
              <strong className="text-white">Kiwi Charge</strong>,{" "}
              <strong className="text-white">AWS Cloud Club</strong>,{" "}
              <strong className="text-white">Google Developer Group</strong>,
              and the <strong className="text-white">IBM C4 Cross Capstone</strong>.
            </p>
          </div>
        </motion.div>

        <div className="lg:col-span-3 grid sm:grid-cols-1 gap-5">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass glass-hover p-6 flex gap-5 items-start"
            >
              <div className="w-12 h-12 rounded-xl shrink-0 grid place-items-center bg-gradient-to-br from-accent-cyan/15 to-accent-violet/15 border border-white/10">
                <p.icon size={20} className="text-accent-cyan" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-white">{p.title}</h3>
                <p className="text-gray-400 mt-1 leading-relaxed">{p.body}</p>
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="glass p-6 flex items-center gap-4"
          >
            <LineChart size={22} className="text-accent-cyan shrink-0" />
            <p className="text-gray-300 text-sm leading-relaxed">
              My goal: contribute to teams building{" "}
              <span className="text-white font-medium">
                production-grade data and AI systems
              </span>{" "}
              — combining strong analytics fundamentals with hands-on engineering.
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
