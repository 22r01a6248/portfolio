import Reveal from "./Reveal";

const certs = [
  {
    title: "Python Programming - Self Paced",
    issuer: "GeeksforGeeks",
    date: "2025",
    category: "Programming",
    link: "https://media.geeksforgeeks.org/courses/certificates/98b141c00b715cb0fee3f60b415a5e2d.pdf",
    desc: "Completed Python programming course covering coding fundamentals and problem solving.",
  },
  {
    title: "Deloitte Cyber Job Simulation",
    issuer: "Deloitte",
    date: "Dec 2025",
    category: "Cybersecurity",
    link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_TCkXMfXosZ4d3uBAE_1765766309230_completion_certificate.pdf",
    desc: "Completed hands-on cybersecurity simulation demonstrating real-world security tasks and practical industry workflows.",
  },
  {
    title: "Network Fundamentals Badge",
    issuer: "Networking Authority",
    date: "2025",
    category: "Networking",
    link: "#",
    desc: "Learned IP addressing, protocols, network connectivity, and troubleshooting basics for enterprise environments.",
  },
  {
    title: "Fundamentals of Cyber Security (EDU-102)",
    issuer: "Zscaler",
    date: "2026",
    category: "Cybersecurity",
    link: "https://verify.skilljar.com/c/jfbxaatk622k",
    desc: "Studied cybersecurity concepts, Zero Trust fundamentals, malware analysis, and risk analysis principles.",
  },
  {
    title: "Cloud Security Fundamentals",
    issuer: "Palo Alto Networks",
    date: "2026",
    category: "Cloud",
    link: "https://www.linkedin.com/in/ravi-teja-muppirisetty-2852362a4/overlay/Certifications/469124220/treasury/?profileId=ACoAAElcdQUBR-vNFMCFp90J081xygxoCF7JseQ",
    desc: "Gained foundational knowledge of cloud security architecture, data protection strategies, and cloud threat mitigation.",
  },
];

const categoryColor: Record<string, string> = {
  Cybersecurity: "bg-[#f0ede6] text-[#6b5e4e]",
  Networking: "bg-[#e8f0ea] text-[#3d6b50]",
  Cloud: "bg-[#e6eaf0] text-[#3d4f6b]",
  Programming: "bg-[#efe8ff] text-[#5a3ea6]",
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-28 px-6 md:px-12 border-t border-line">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="flex justify-between items-end mb-14 pb-6 border-b border-line">
            <div>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight">
                Certifications
              </h2>
              <p className="font-mono text-xs text-muted tracking-wider mt-2">
                Assessments & professional training
              </p>
            </div>

            <p className="font-mono text-xs tracking-widest text-muted hidden md:block">
              2025 — 2026
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line">
          {certs.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <a
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-bg p-8 flex flex-col gap-4 h-full hover:bg-[#f7f7f7] transition cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`font-mono text-xs tracking-wider px-2.5 py-1 rounded-sm ${
                      categoryColor[c.category] ?? "bg-tag-bg text-muted"
                    }`}
                  >
                    {c.category}
                  </span>

                  <span className="font-mono text-xs text-muted tracking-wider shrink-0">
                    {c.date}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-light tracking-tight mb-1">
                    {c.title}
                  </h3>
                  <p className="font-mono text-xs text-muted tracking-wider">
                    {c.issuer}
                  </p>
                </div>

                <p className="text-sm text-[#555] leading-relaxed">{c.desc}</p>

                <span className="text-xs font-mono mt-auto text-muted">
                  View Certificate ↗
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}