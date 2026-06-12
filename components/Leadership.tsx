"use client";

import { motion } from "framer-motion";
import { Cloud, Code2, Users } from "lucide-react";
import Section from "./Section";

const ITEMS = [
  {
    icon: Cloud,
    org: "AWS Cloud Club @ York University",
    role: "Machine Learning Specialist",
    bullets: [
      "Developed PyTorch and SageMaker labs for 40+ students.",
      "Designed workshops comparing regression and classification models.",
      "Built end-to-end ML pipelines for training, inference, automation, and cloud deployment.",
    ],
    tags: ["PyTorch", "SageMaker", "AWS", "Workshops"],
    accent: "from-amber-300/30 to-accent-cyan/20",
  },
  {
    icon: Code2,
    org: "Google Developer Group on Campus @ York",
    role: "Technical Team Member",
    bullets: [
      "Helped plan technical workshops, coding sessions, and developer events.",
      "Contributed beginner-friendly programming activities to grow the community.",
      "Supported technical resources and student engagement throughout the year.",
    ],
    tags: ["Community", "Workshops", "Mentoring"],
    accent: "from-accent-blue/30 to-accent-violet/20",
  },
];

export default function Leadership() {
  return (
    <Section
      id="leadership"
      eyebrow="Leadership & Community"
      title={
        <>
          Building <span className="gradient-text">communities</span>, not just projects.
        </>
      }
      description="I care about lifting the people around me. These roles are where I teach, mentor, and contribute beyond my own work."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {ITEMS.map((it, i) => (
          <motion.div
            key={it.org}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            className="glass glass-hover p-7 relative overflow-hidden"
          >
            <div
              className={`absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-60 bg-gradient-to-br ${it.accent}`}
              aria-hidden
            />
            <div className="relative flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl grid place-items-center bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 border border-white/10">
                <it.icon size={20} className="text-accent-cyan" />
              </div>
              <div>
                <h3 className="font-semibold text-white">{it.org}</h3>
                <p className="text-sm text-gray-400 flex items-center gap-2 mt-0.5">
                  <Users size={13} /> {it.role}
                </p>
              </div>
            </div>
            <ul className="relative space-y-2 mt-4">
              {it.bullets.map((b) => (
                <li
                  key={b}
                  className="text-sm text-gray-300 leading-relaxed flex gap-2"
                >
                  <span className="text-accent-cyan mt-1.5 w-1 h-1 rounded-full bg-accent-cyan shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="relative mt-5 flex flex-wrap gap-2">
              {it.tags.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
