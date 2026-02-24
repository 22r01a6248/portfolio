"use client";
import { useState } from "react";
import Reveal from "./Reveal";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/22r01a6248",
    handle: "@22r01a6248",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/ravi-teja-muppirisetty-2852362a4/",
    handle: "ravi-teja-muppirisetty",
  },
  {
    label: "Portfolio",
    href: "https://ravi-summit-showcase.vercel.app/",
    handle: "ravi-summit-showcase.vercel.app",
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-28 px-6 md:px-12 border-t border-line">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
        {/* Left info */}
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight leading-tight mb-6">
            Let&apos;s connect
            <br />
            <em>&amp; collaborate.</em>
          </h2>
          <p className="text-muted text-sm leading-relaxed mb-10">
            I&apos;m open to internships, entry-level roles, freelance projects, and
            interesting collaborations. Feel free to reach out — I&apos;d love to
            connect!
          </p>

          {/* Contact details */}
          <div className="flex flex-col gap-3 mb-10">
            <a
              href="mailto:ravi2182003@gmail.com"
              className="font-mono text-sm tracking-wider text-fg hover:text-muted transition-colors duration-200"
            >
              ravi2182003@gmail.com
            </a>
            <a
              href="tel:+919515143770"
              className="font-mono text-sm tracking-wider text-fg hover:text-muted transition-colors duration-200"
            >
              +91 95151 43770
            </a>
          </div>

          {/* Social links */}
          <div className="flex flex-col gap-4 border-t border-line pt-8">
            <p className="font-mono text-xs tracking-widest text-muted uppercase mb-2">
              Find me online
            </p>
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-between items-center group"
              >
                <span className="font-mono text-xs tracking-widest text-muted uppercase group-hover:text-fg transition-colors duration-200">
                  {s.label}
                </span>
                <span className="font-mono text-xs text-muted group-hover:text-fg transition-colors duration-200">
                  {s.handle} ↗
                </span>
              </a>
            ))}
          </div>
        </Reveal>

        {/* Right form */}
        <Reveal delay={100}>
          <form onSubmit={handleSubmit} className="flex flex-col">
            {[
              { label: "Your Name", type: "text", placeholder: "Jane Smith", required: true },
              { label: "Email Address", type: "email", placeholder: "jane@company.com", required: true },
              { label: "Subject", type: "text", placeholder: "Internship / Collaboration", required: false },
            ].map((f) => (
              <div key={f.label} className="border-b border-line py-5">
                <label className="font-mono text-xs tracking-widest text-muted uppercase block mb-2">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  required={f.required}
                  className="w-full bg-transparent border-none outline-none font-sans text-base font-light text-fg placeholder:text-[#ccc]"
                />
              </div>
            ))}
            <div className="border-b border-line py-5">
              <label className="font-mono text-xs tracking-widest text-muted uppercase block mb-2">
                Message
              </label>
              <textarea
                placeholder="Tell me about the opportunity or project..."
                className="w-full bg-transparent border-none outline-none font-sans text-base font-light text-fg placeholder:text-[#ccc] resize-none min-h-[100px]"
              />
            </div>
            <div className="flex justify-end mt-8">
              <button
                type="submit"
                className={`font-mono text-xs tracking-widest px-7 py-3 border transition-all duration-200 ${
                  sent
                    ? "bg-[#333] text-bg border-[#333]"
                    : "bg-fg text-bg border-fg hover:bg-transparent hover:text-fg"
                }`}
              >
                {sent ? "Sent ✓" : "Send Message →"}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
