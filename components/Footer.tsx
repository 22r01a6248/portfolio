export default function Footer() {
  return (
    <footer className="px-6 md:px-12 py-10 border-t border-line">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-xs tracking-wider text-muted">
          © {new Date().getFullYear()} Ravi Teja Muppirisetty. All rights reserved.
        </p>
        <div className="flex gap-8">
          {[
            { label: "GitHub", href: "https://github.com/22r01a6248" },
            { label: "LinkedIn", href: "https://linkedin.com/in/ravi-teja-muppirisetty-2852362a4/" },
            { label: "Portfolio", href: "https://ravi-summit-showcase.vercel.app/" },
            { label: "Email", href: "mailto:ravi2182003@gmail.com" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("mailto") ? undefined : "_blank"}
              rel={l.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="font-mono text-xs tracking-wider text-muted hover:text-fg transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
