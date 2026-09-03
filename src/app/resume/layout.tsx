import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "View the professional resume of Mazharul Islam — Frontend-Focused MERN Stack Developer with expertise in React, Next.js, TypeScript, and Node.js.",
  openGraph: {
    title: "Resume | Mazharul Islam",
    description:
      "Professional resume of Mazharul Islam — a Frontend-Focused MERN Stack Developer.",
  },
};

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
