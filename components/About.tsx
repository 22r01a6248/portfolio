import Reveal from "./Reveal";

export default function About() {
  const education = [
    {
      degree: "B.Tech — Computer Science & Cyber Security",
      institution: "CMR Institute of Technology, Hyderabad",
      year: "2022 – 2026",
      score: "CGPA: 7.82 / 10",
    },
    {
      degree: "Intermediate (12th Standard)",
      institution: "Sri Chaitanya Junior Kalasa, Hyderabad",
      year: "2022",
      score: "65%",
    },
    {
      degree: "Secondary School (10th Standard)",
      institution: "Sri Chaitanya, Hyderabad",
      year: "2020",
      score: "95%",
    },
  ];

  return (
    <section id="about" className="py-28 px-6 md:px-12 border-t border-line">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 md:gap-24 items-start">
        <div className="font-mono text-xs tracking-widest text-muted uppercase md:sticky md:top-24">
          <span className="block text-line mb-2">01</span>
          About
        </div>
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight leading-tight mb-8">
            Building solutions,
            <br />
            one line at a time.
          </h2>
          <p className="text-[#444] text-base leading-relaxed mb-6">
            I&apos;m Ravi Teja, a final-year B.Tech student in Computer Science and
            Cyber Security at CMR Institute of Technology, Hyderabad (2022–2026).
            I&apos;m passionate about coding, problem-solving, and creating practical
            tech solutions that make a real difference.
          </p>
          <p className="text-[#444] text-base leading-relaxed mb-10">
            Skilled in Java, Python, and JavaScript, I enjoy exploring new
            technologies — from full-stack web development to cybersecurity
            fundamentals like Zero Trust, cloud security, and network analysis.
            I&apos;m actively looking for opportunities to apply my skills and grow as
            a developer.
          </p>

          {/* Education timeline */}
          <div className="border-t border-line pt-8">
            <p className="font-mono text-xs tracking-widest text-muted uppercase mb-6">
              Education
            </p>
            <div className="flex flex-col gap-6">
              {education.map((e) => (
                <div
                  key={e.degree}
                  className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-1 pb-6 border-b border-line last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="text-base font-light text-fg mb-0.5">{e.degree}</p>
                    <p className="text-sm text-muted">{e.institution}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="font-mono text-xs text-muted tracking-wider">{e.year}</p>
                    <p className="font-mono text-xs text-fg tracking-wider mt-1">{e.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* External links */}
          <div className="flex flex-wrap gap-6 font-mono text-xs tracking-wider mt-10">
            <a
              href="https://github.com/22r01a6248"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg border-b border-line pb-0.5 hover:border-fg transition-colors duration-200"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/ravi-teja-muppirisetty-2852362a4/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg border-b border-line pb-0.5 hover:border-fg transition-colors duration-200"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://ravi-summit-showcase.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg border-b border-line pb-0.5 hover:border-fg transition-colors duration-200"
            >
              Portfolio Site ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
