"use client";

import { FileDown, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 mt-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-sm text-gray-400">
          Built by <span className="text-white font-medium">Abdullah Syed-Ali</span>{" "}
          · © {year}
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 grid place-items-center rounded-lg border border-white/10 bg-white/[0.03] hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 grid place-items-center rounded-lg border border-white/10 bg-white/[0.03] hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume"
            className="w-10 h-10 grid place-items-center rounded-lg border border-white/10 bg-white/[0.03] hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors"
          >
            <FileDown size={16} />
          </a>
          <a
            href="mailto:abdullahsyedali30@gmail.com"
            aria-label="Email"
            className="w-10 h-10 grid place-items-center rounded-lg border border-white/10 bg-white/[0.03] hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
