"use client";
import { useEffect, useState } from "react";

const links = ["About", "Projects", "Skills", "Certifications", "Contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between bg-bg transition-all duration-300 ${
        scrolled ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <a href="#hero" className="font-mono text-sm tracking-wider text-fg">
        ravi.dev
      </a>
      <div className="hidden md:flex gap-8">
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="font-mono text-xs tracking-widest text-muted hover:text-fg transition-colors duration-200"
          >
            {l}
          </a>
        ))}
      </div>
      {/* Mobile resume link */}
      <a
        href="https://github.com/22r01a6248"
        target="_blank"
        rel="noopener noreferrer"
        className="md:hidden font-mono text-xs tracking-widest text-muted hover:text-fg transition-colors"
      >
        GitHub ↗
      </a>
    </nav>
  );
}
