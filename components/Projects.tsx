"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Globe,
  LineChart,
  Users,
  Workflow,
} from "lucide-react";
import Section from "./Section";

const PROJECTS = [
  {
    icon: Workflow,
    title: "Internship Job Market Analytics Dashboard",
    blurb:
      "Interactive dashboard analyzing 500+ internship postings by skill demand, company, location, job title, and posting trends.",
    bullets: [
      "Cleaned and structured raw job-posting data into a queryable schema.",
      "Extracted technical skills directly from job descriptions with NLP heuristics.",
      "Stored job-skill relationships in SQLite for fast slice-and-dice queries.",
      "Built skill-gap analysis and job-match scoring against a candidate profile.",
    ],
    stack: ["Python", "Pandas", "SQLite", "Streamlit", "Plotly"],
    accent: "from-accent-cyan/30 to-accent-blue/20",
    github: "https://github.com/",
    demo: "#",
  },
  {
    icon: LineChart,
    title: "Customer Churn Analytics Dashboard",
    blurb:
      "Analytics + ML dashboard over 1,000+ customer records that explains and predicts churn risk.",
    bullets: [
      "Cleaned and feature-engineered customer data across multiple sources.",
      "Analyzed churn by demographics, subscription type, usage, and support tickets.",
      "Trained logistic regression and random forest models for churn classification.",
      "Generated customer-level churn risk scores and surfaced the strongest drivers.",
    ],
    stack: ["Python", "Pandas", "Scikit-learn", "SQLite", "Streamlit"],
    accent: "from-accent-violet/30 to-accent-blue/20",
    github: "https://github.com/",
    demo: "#",
  },
  {
    icon: Users,
    title: "IBM C4 Cross Capstone Website",
    blurb:
      "Production website for a food-security initiative built with 6 groups and 50+ students.",
    bullets: [
      "Built the frontend with React and CSS3 for a clean, responsive UX.",
      "Tested RESTful API integrations across services from partner teams.",
      "Improved SEO, contributing to ~20% growth in web traffic.",
      "Deployed on Google Cloud infrastructure with the engineering team.",
    ],
    stack: ["React", "JavaScript", "CSS3", "Node.js", "REST APIs", "GCP"],
    accent: "from-emerald-400/30 to-accent-cyan/20",
    github: "https://github.com/",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected Projects"
      title={
        <>
          Things I've <span className="gradient-text">built and shipped</span>.
        </>
      }
      description="Each project pairs real data, an end-to-end pipeline, and a usable interface — not just a notebook."
    >
      <div className="grid lg:grid-cols-3 gap-6">
        {PROJECTS.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            className="group glass glass-hover p-6 flex flex-col relative overflow-hidden"
          >
            <div
              className={`absolute -top-16 -right-16 w-44 h-44 rounded-full blur-3xl opacity-60 bg-gradient-to-br ${p.accent} transition-opacity duration-500 group-hover:opacity-100`}
              aria-hidden
            />

            <div className="relative flex items-center justify-between mb-5">
              <div className="w-12 h-12 rounded-xl grid place-items-center bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 border border-white/10">
                <p.icon size={20} className="text-accent-cyan" />
              </div>
              <div className="flex gap-2">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 grid place-items-center rounded-lg border border-white/10 bg-white/[0.03] hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors"
                  aria-label="GitHub repository"
                >
                  <Github size={15} />
                </a>
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 grid place-items-center rounded-lg border border-white/10 bg-white/[0.03] hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors"
                  aria-label="Live demo"
                >
                  <Globe size={15} />
                </a>
              </div>
            </div>

            <h3 className="relative text-lg font-semibold text-white leading-snug">
              {p.title}
            </h3>
            <p className="relative mt-2 text-sm text-gray-400 leading-relaxed">
              {p.blurb}
            </p>

            <ul className="relative mt-4 space-y-1.5">
              {p.bullets.map((b) => (
                <li
                  key={b}
                  className="text-sm text-gray-300 leading-relaxed flex gap-2"
                >
                  <span className="text-accent-cyan mt-1.5 w-1 h-1 rounded-full bg-accent-cyan shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="relative mt-5 flex flex-wrap gap-2 pt-5 border-t border-white/5">
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>

            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-5 inline-flex items-center gap-1 text-sm text-accent-cyan hover:text-white transition-colors w-fit"
            >
              View project <ArrowUpRight size={14} />
            </a>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
