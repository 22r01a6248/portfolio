import Reveal from "./Reveal";

const projects = [
  {
    num: "01",
    title: "ShareWear — Web Application",
    year: "2024",
    desc: "A sustainable clothing and food donation platform enabling users to share, exchange, or donate clothing within a community. Features secure user authentication, clothing upload & browsing, and item request workflows.",
    highlights: [
      "Secure user authentication system",
      "Clothing upload, browse & request flow",
      "Focused on reducing fast-fashion waste",
      "Scalable community-sharing architecture",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Python", "MongoDB", "Git"],
    link: "https://github.com/22r01a6248/micro",
    linkLabel: "View on GitHub",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 md:px-12 border-t border-line">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="flex justify-between items-end mb-14 pb-6 border-b border-line">
            <div>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight">
                Projects
              </h2>
              <p className="font-mono text-xs text-muted tracking-wider mt-2">
                Building real solutions as a student developer
              </p>
            </div>
            <p className="font-mono text-xs tracking-widest text-muted hidden md:block">
              2022 — 2026
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-0">
          {projects.map((p, i) => (
            <Reveal key={p.num} delay={i * 80}>
              <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-12 items-start py-10 border-b border-line">
                <span className="font-mono text-xs text-muted tracking-wider pt-1">
                  {p.num}
                </span>
                <div>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                    <h3 className="text-2xl md:text-3xl font-light tracking-tight">
                      {p.title}
                    </h3>
                    <span className="font-mono text-xs text-muted tracking-wider shrink-0">
                      {p.year}
                    </span>
                  </div>
                  <p className="text-sm text-[#444] leading-relaxed max-w-2xl mb-5">
                    {p.desc}
                  </p>
                  {/* Highlights */}
                  <ul className="flex flex-col gap-1.5 mb-6">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-muted">
                        <span className="font-mono text-xs mt-0.5 text-fg">—</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  {/* Tags */}
                  <div className="flex gap-2 flex-wrap mb-6">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs tracking-wider px-2.5 py-1 bg-tag-bg text-muted rounded-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {/* Link */}
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-fg border border-fg px-5 py-2.5 hover:bg-fg hover:text-bg transition-all duration-200"
                  >
                    {p.linkLabel} ↗
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* More projects coming soon */}
        <Reveal delay={100}>
          <div className="mt-10 py-10 border border-dashed border-line flex items-center justify-center">
            <p className="font-mono text-xs tracking-widest text-muted text-center">
              More projects in progress — check{" "}
              <a
                href="https://github.com/22r01a6248"
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg border-b border-line hover:border-fg transition-colors"
              >
                GitHub ↗
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
