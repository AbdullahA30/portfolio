"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
} from "lucide-react";
import { FormEvent, useState } from "react";
import Section from "./Section";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = encodeURIComponent(String(data.get("name") ?? ""));
    const email = encodeURIComponent(String(data.get("email") ?? ""));
    const message = encodeURIComponent(String(data.get("message") ?? ""));
    const body = `From: ${name} <${email}>%0D%0A%0D%0A${message}`;
    window.location.href = `mailto:abdullahsyedali30@gmail.com?subject=Portfolio%20Contact%20from%20${name}&body=${body}`;
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      form.reset();
    }, 400);
  }

  return (
    <Section
      id="contact"
      eyebrow="Get in Touch"
      title={
        <>
          Let's <span className="gradient-text">build something</span> together.
        </>
      }
      description="I'm actively looking for Data Analyst, Machine Learning, Software Engineering, and AI/Cloud internships. If that's you — say hi."
    >
      <div className="grid lg:grid-cols-5 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 glass p-7 flex flex-col gap-5"
        >
          <a
            href="mailto:abdullahsyedali30@gmail.com"
            className="flex items-start gap-4 group"
          >
            <div className="w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 border border-white/10 group-hover:border-accent-cyan/40 transition">
              <Mail size={18} className="text-accent-cyan" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-gray-500">
                Email
              </div>
              <div className="text-white group-hover:text-accent-cyan transition">
                abdullahsyedali30@gmail.com
              </div>
            </div>
          </a>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 border border-white/10">
              <MapPin size={18} className="text-accent-cyan" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-gray-500">
                Location
              </div>
              <div className="text-white">Milton, Ontario · Canada</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary justify-center text-sm"
            >
              <Linkedin size={15} /> LinkedIn
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary justify-center text-sm"
            >
              <Github size={15} /> GitHub
            </a>
          </div>

          <p className="text-sm text-gray-400 leading-relaxed mt-2">
            Prefer email? I usually reply within a day. For internship
            opportunities, please include the role and team — happy to share my
            resume and project deep-dives.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-3 glass p-7 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs uppercase tracking-wider text-gray-400">
                Name
              </span>
              <input
                name="name"
                required
                placeholder="Your name"
                className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-accent-cyan/60 outline-none text-white placeholder:text-gray-500 transition"
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-wider text-gray-400">
                Email
              </span>
              <input
                type="email"
                name="email"
                required
                placeholder="you@company.com"
                className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-accent-cyan/60 outline-none text-white placeholder:text-gray-500 transition"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-gray-400">
              Message
            </span>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me about the role, team, or project..."
              className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-accent-cyan/60 outline-none text-white placeholder:text-gray-500 transition resize-none"
            />
          </label>

          <div className="flex items-center justify-between gap-4 flex-wrap">
            <p className="text-xs text-gray-500">
              Submitting opens your mail client with the message pre-filled.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-60"
            >
              {submitted ? (
                <>
                  <CheckCircle2 size={16} /> Sent
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
