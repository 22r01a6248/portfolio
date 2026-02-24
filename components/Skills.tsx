"use client";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";

const skillGroups = [
  {
    label: "Languages",
    items: [
      { name: "Java", pct: 80 },
      { name: "Python", pct: 78 },
      { name: "JavaScript", pct: 75 },
    ],
  },
  {
    label: "Web Dev",
    items: [
      { name: "HTML & CSS", pct: 88 },
      { name: "Node.js", pct: 65 },
      { name: "Django", pct: 60 },
    ],
  },
  {
    label: "Cybersecurity",
    items: [
      { name: "Network Security", pct: 72 },
      { name: "Zero Trust", pct: 68 },
      { name: "Risk Analysis", pct: 65 },
    ],
  },
  {
    label: "Tools & Cloud",
    items: [
      { name: "Git & GitHub", pct: 85 },
      { name: "MongoDB", pct: 70 },
      { name: "Cloud Security", pct: 65 },
    ],
  },
];

export default function Skills() {
  const gridRef = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          gridRef.current?.querySelectorAll(".skill-bar").forEach((bar) => {
            (bar as HTMLElement).classList.add("animate");
          });
        }
      },
      { threshold: 0.3 }
    );
    if (gridRef.current) observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-28 px-6 md:px-12 bg-fg text-bg">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 pb-6 border-b border-[#333]">
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-bg mb-4 md:mb-0">
              Skills &amp;
              <br />
              Technologies
            </h2>
            <p className="font-mono text-xs text-[#666] tracking-wider max-w-[220px] text-left md:text-right leading-relaxed">
              Technologies I study and build with as a CS &amp; Cyber Security student.
            </p>
          </div>
        </Reveal>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#222]">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 100}>
              <div className="p-8 md:p-10 bg-fg">
                <p className="font-mono text-xs tracking-widest text-[#555] uppercase mb-6">
                  {group.label}
                </p>
                <div className="flex flex-col gap-5">
                  {group.items.map((item) => (
                    <div key={item.name} className="flex justify-between items-center">
                      <span className="text-sm text-[#ccc]">{item.name}</span>
                      <div className="w-20 h-px bg-[#2a2a2a] relative">
                        <div
                          className="skill-bar"
                          style={{ "--target-width": `${item.pct}%` } as React.CSSProperties}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
