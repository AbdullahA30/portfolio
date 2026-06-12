"use client";

import { motion } from "framer-motion";
import {
  Boxes,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Eye,
  Globe,
} from "lucide-react";
import Section from "./Section";

const GROUPS = [
  {
    icon: Code2,
    title: "Programming Languages",
    items: ["Python", "Java", "C", "C++", "SQL", "R", "JavaScript", "HTML", "CSS"],
  },
  {
    icon: Database,
    title: "Data & Analytics",
    items: [
      "Pandas",
      "NumPy",
      "Excel",
      "Power BI",
      "Tableau",
      "SQLite",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning & AI",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "LLMs", "Claude", "OpenAI"],
  },
  {
    icon: Cloud,
    title: "Cloud & Tools",
    items: [
      "AWS",
      "Azure",
      "Athena",
      "S3",
      "Glue",
      "Git",
      "Docker",
      "Jira",
      "Agile",
      "SDLC",
    ],
  },
  {
    icon: Globe,
    title: "Web & Backend",
    items: ["React", "Next.js", "FastAPI", "Node.js", "REST APIs"],
  },
  {
    icon: Eye,
    title: "Computer Vision & Robotics",
    items: [
      "OpenCV",
      "ROS2",
      "LiDAR",
      "Point Cloud Segmentation",
      "Computer Vision",
    ],
  },
];

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills & Tools"
      title={
        <>
          The <span className="gradient-text">stack</span> I build with.
        </>
      }
      description="A practical, full-stack toolkit across data, ML, cloud, and software — chosen for the things I actually ship."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {GROUPS.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="glass glass-hover p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg grid place-items-center bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 border border-white/10">
                <g.icon size={18} className="text-accent-cyan" />
              </div>
              <h3 className="font-semibold text-white">{g.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span key={it} className="chip">
                  {it}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-8 glass p-6 flex items-start gap-4"
      >
        <Boxes size={20} className="text-accent-cyan mt-1 shrink-0" />
        <p className="text-gray-300 text-sm leading-relaxed">
          I move comfortably across the stack —{" "}
          <span className="text-white">data cleaning &amp; feature engineering</span>,{" "}
          <span className="text-white">model training &amp; evaluation</span>,{" "}
          <span className="text-white">dashboarding</span>, and{" "}
          <span className="text-white">cloud deployment</span> — so I can take an
          idea from notebook to product.
        </p>
      </motion.div>
    </Section>
  );
}
