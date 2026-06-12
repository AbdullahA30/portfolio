"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar, ChevronRight } from "lucide-react";
import Section from "./Section";

const ROLES = [
  {
    company: "Amazon",
    role: "Data Analyst Extern",
    period: "March 2026 – April 2026",
    location: "Remote",
    color: "from-orange-400/40 to-yellow-300/30",
    bullets: [
      "Analyzed 50K+ employee feedback records using Python and SQL to surface engagement trends.",
      "Built preprocessing pipelines for unstructured text data, cutting manual preparation time by ~45%.",
      "Performed exploratory data analysis across 10+ feedback categories.",
      "Presented findings to support process-improvement recommendations for stakeholders.",
    ],
    tags: ["Python", "SQL", "Pandas", "EDA", "NLP"],
  },
  {
    company: "Kiwi Charge",
    role: "Machine Learning Engineer Intern",
    period: "September 2025 – April 2026",
    location: "Toronto, ON",
    color: "from-emerald-400/40 to-accent-cyan/30",
    bullets: [
      "Prototyped a LiDAR + vision ML perception stack in Python and C++ for real-time object detection at 20+ FPS.",
      "Trained and integrated deep-learning detection models into the perception pipeline.",
      "Improved detection consistency by ~25% across varied lighting and motion conditions.",
      "Reduced perception noise by 40% through point-cloud segmentation optimization.",
      "Operated in Agile sprints with Jira, collaborating across robotics and software teams.",
    ],
    tags: [
      "PyTorch",
      "OpenCV",
      "ROS2",
      "LiDAR",
      "C++",
      "Agile",
    ],
  },
  {
    company: "Wayfair",
    role: "Data Analyst Extern",
    period: "March 2026 – April 2026",
    location: "Remote",
    color: "from-violet-400/40 to-accent-blue/30",
    bullets: [
      "Analyzed rug-category trends, competitor activity, and customer design preferences across 5+ market sources.",
      "Identified demand patterns and whitespace opportunities to inform merchandising strategy.",
      "Built automated n8n workflows for collecting and summarizing market data, reducing manual research time by ~40%.",
      "Created a live Google Sheets market-intelligence dashboard with 50+ trend signals.",
    ],
    tags: ["n8n", "Google Sheets", "Market Intel", "Automation"],
  },
];

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          Roles where I shipped <span className="gradient-text">measurable impact</span>.
        </>
      }
      description="Internships and externships across data analytics, ML engineering, and market intelligence — with concrete outcomes, not just job descriptions."
    >
      <div className="relative">
        <div
          className="absolute left-5 md:left-8 top-2 bottom-2 w-px bg-gradient-to-b from-accent-cyan/60 via-accent-violet/40 to-transparent"
          aria-hidden
        />
        <div className="space-y-8">
          {ROLES.map((r, i) => (
            <motion.div
              key={r.company + r.role}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="relative pl-14 md:pl-20"
            >
              <div className="absolute left-0 md:left-3 top-2 w-11 h-11 rounded-xl border border-white/15 grid place-items-center bg-navy-900 shadow-[0_0_30px_-10px_rgba(34,211,238,0.5)]">
                <Briefcase size={18} className="text-accent-cyan" />
              </div>

              <div className="glass glass-hover p-6 md:p-8 overflow-hidden relative">
                <div
                  className={`absolute -top-10 -right-10 w-44 h-44 rounded-full blur-3xl opacity-50 bg-gradient-to-br ${r.color}`}
                  aria-hidden
                />
                <div className="flex flex-wrap items-start justify-between gap-3 relative">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white">
                      {r.role}{" "}
                      <span className="text-gray-400 font-medium">
                        · {r.company}
                      </span>
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} /> {r.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} /> {r.location}
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 relative">
                  {r.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-gray-300 leading-relaxed"
                    >
                      <ChevronRight
                        size={16}
                        className="text-accent-cyan mt-1 shrink-0"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 relative">
                  {r.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
