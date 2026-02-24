import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ravi Teja Muppirisetty — Developer Portfolio",
  description:
    "B.Tech CS & Cyber Security student at CMR Institute of Technology. Skilled in Python and Cybersecurity.",
  openGraph: {
    title: "Ravi Teja Muppirisetty — Developer Portfolio",
    description: "B.Tech CS & Cyber Security |  Python  · Cybersecurity",
    url: "https://ravi-summit-showcase.vercel.app/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
