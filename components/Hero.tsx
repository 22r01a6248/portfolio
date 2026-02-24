export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center px-6 md:px-12 relative"
    >
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-end">
        {/* Left */}
        <div>
          <p className="hero-label font-mono text-xs tracking-widest text-muted uppercase mb-6">
            // B.Tech CS &amp; Cyber Security · 2022 – 2026
          </p>
          <h1 className="hero-h1 text-5xl md:text-7xl font-light tracking-tight leading-none mb-6">
            Ravi Teja
            <br />
            <em>Muppirisetty</em>
          </h1>
          <p className="hero-desc text-base text-muted max-w-xs leading-relaxed mb-10">
            Passionate about coding, problem-solving, and creating practical tech
            solutions. Skilled in Java, Python, JavaScript & Cybersecurity.
          </p>
          <div className="hero-cta flex flex-wrap gap-4 items-center">
            <a
              href="#projects"
              className="font-mono text-xs tracking-widest px-7 py-3 bg-fg text-bg border border-fg hover:bg-transparent hover:text-fg transition-all duration-200"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="font-mono text-xs tracking-widest px-7 py-3 bg-transparent text-fg border border-fg hover:bg-fg hover:text-bg transition-all duration-200"
            >
              Contact Me
            </a>
            <a
              href="https://ravi-summit-showcase.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-widest text-muted border-b border-line pb-0.5 hover:border-fg hover:text-fg transition-all duration-200"
            >
              Portfolio ↗
            </a>
          </div>
        </div>

        {/* Right – stat grid */}
        <div className="hero-right">
          <div className="grid grid-cols-2 gap-px border border-line">
            {[
              { num: "7.82", label: "CGPA / 10" },
              { num: "2+", label: "Live Project" },
              { num: "5+", label: "Certifications" },
              { num: "2026", label: "Graduating" },
            ].map((s, i) => (
              <div
                key={i}
                className={`p-8 border-line ${i % 2 === 0 ? "border-r" : ""} ${
                  i < 2 ? "border-b" : ""
                }`}
              >
                <span className="font-mono text-4xl font-light block mb-2">
                  {s.num}
                </span>
                <span className="font-mono text-xs tracking-wider text-muted">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="scroll-line" />
        <span className="font-mono text-xs tracking-widest text-muted uppercase">
          scroll
        </span>
      </div>
    </section>
  );
}
