"use client";

import { PaintbrushVertical, Code2, ServerCog, Zap, Layers, Terminal, Wrench, Cpu, Plug } from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiC,
  SiCplusplus,
  SiVercel,
} from "react-icons/si";
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaNpm,
  FaChrome,
} from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { SectionHeader } from "@/components/ui/section-header";
import { FrontendIcon, ArchitectureIcon } from "@/components/ui/icons";

const SERVICE_CARDS = [
  {
    title: "UI/UX Design",
    description:
      "Crafting visually engaging interfaces that feel intuitive and easy to navigate, with a focus on clean structure and a strong first impression.",
    icon: <PaintbrushVertical className="w-8 h-8 text-primary" />,
    skills: [
      { name: "Visual Design", icon: <FrontendIcon className="w-5 h-5 text-primary" /> },
      { name: "User Flow", icon: <ArchitectureIcon className="w-5 h-5 text-primary" /> },
      { name: "Responsive Layouts", icon: <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" /> },
    ],
  },
  {
    title: "Frontend Development",
    description:
      "Building polished frontend experiences with HTML, CSS, JavaScript, and React so each project feels fast, responsive, and modern.",
    icon: <Code2 className="w-8 h-8 text-primary" />,
    skills: [
      { name: "React.js", icon: <SiReact className="w-4 h-4 text-[#61DAFB]" /> },
      { name: "Next.js", icon: <SiNextdotjs className="w-4 h-4 text-foreground" /> },
      { name: "JavaScript", icon: <SiJavascript className="w-4 h-4 text-[#F7DF1E]" /> },
    ],
  },
  {
    title: "Backend Development",
    description:
      "Supporting modern web projects with dependable server-side logic, database handling, and secure API integration.",
    icon: <ServerCog className="w-8 h-8 text-primary" />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="w-4 h-4 text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="w-4 h-4 text-foreground" /> },
      { name: "MongoDB", icon: <SiMongodb className="w-4 h-4 text-[#47A248]" /> },
    ],
  },
];

const TECH_STACK = [
  {
    category: "Frontend",
    icon: <Layers className="w-5 h-5 text-primary" />,
    items: [
      { name: "React.js", icon: <SiReact className="w-4 h-4 text-[#61DAFB]" /> },
      { name: "Next.js", icon: <SiNextdotjs className="w-4 h-4 text-foreground" /> },
      { name: "JavaScript", icon: <SiJavascript className="w-4 h-4 text-[#F7DF1E]" /> },
      { name: "TypeScript", icon: <SiTypescript className="w-4 h-4 text-[#3178C6]" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" /> },
      { name: "HTML5", icon: <FaHtml5 className="w-4 h-4 text-[#E34F26]" /> },
      { name: "CSS3", icon: <FaCss3Alt className="w-4 h-4 text-[#1572B6]" /> },
      { name: "Bootstrap", icon: <FaBootstrap className="w-4 h-4 text-[#7952B3]" /> },
    ],
  },
  {
    category: "Backend & Database",
    icon: <ServerCog className="w-5 h-5 text-primary" />,
    items: [
      { name: "Node.js", icon: <FaNodeJs className="w-4 h-4 text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="w-4 h-4 text-foreground" /> },
      { name: "MongoDB", icon: <SiMongodb className="w-4 h-4 text-[#47A248]" /> },
      { name: "Firebase", icon: <SiFirebase className="w-4 h-4 text-[#FFCA28]" /> },
      { name: "REST APIs", icon: <Plug className="w-4 h-4 text-primary" /> },
    ],
  },
  {
    category: "Languages",
    icon: <Cpu className="w-5 h-5 text-primary" />,
    items: [
      { name: "JavaScript", icon: <SiJavascript className="w-4 h-4 text-[#F7DF1E]" /> },
      { name: "C", icon: <SiC className="w-4 h-4 text-[#A8B9CC]" /> },
      { name: "C++", icon: <SiCplusplus className="w-4 h-4 text-[#00599C]" /> },
      { name: "Python", icon: <FaPython className="w-4 h-4 text-[#3776AB]" /> },
    ],
  },
  {
    category: "Tools & Workflow",
    icon: <Wrench className="w-5 h-5 text-primary" />,
    items: [
      { name: "Git", icon: <FaGitAlt className="w-4 h-4 text-[#F05032]" /> },
      { name: "GitHub", icon: <FaGithub className="w-4 h-4 text-foreground" /> },
      { name: "VS Code", icon: <VscVscode className="w-4 h-4 text-[#007ACC]" /> },
      { name: "NPM", icon: <FaNpm className="w-4 h-4 text-[#CB3837]" /> },
      { name: "DevTools", icon: <FaChrome className="w-4 h-4 text-[#4285F4]" /> },
      { name: "Vercel", icon: <SiVercel className="w-3.5 h-3.5 text-foreground" /> },
    ],
  },
];

export function Skills() {
  return (
    <section id="services" className="relative py-24 bg-background overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-primary/15 dark:bg-primary/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 px-6 lg:px-10">
        <SectionHeader
          badge="What I Offer"
          title="My"
          titleAccent="Services"
          description="I build polished interfaces, interactive websites, and dependable web applications that feel smooth from the first click to launch."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICE_CARDS.map((service) => (
            <div
              key={service.title}
              className="premium-hover group relative p-8 border border-border bg-muted/20 rounded-xl transition-all hover:border-primary/30 hover:bg-muted/30"
            >
              <div className="absolute inset-0 bg-primary/0 rounded-xl transition-colors group-hover:bg-primary/2" />

              <div className="relative z-10">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3">
                  {service.icon}
                </div>

                <h4 className="text-2xl font-bold text-foreground mb-3">{service.title}</h4>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                <div className="flex flex-wrap gap-2">
                  {service.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="premium-hover px-3 py-1.5 bg-primary/5 border border-primary/10 rounded-md text-muted-foreground text-sm transition-colors hover:border-primary/30 hover:text-primary flex items-center gap-2"
                    >
                      {skill.icon}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute top-0 right-0 p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <Zap className="w-5 h-5 text-primary animate-pulse" />
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Showcase */}
        <div id="skills" className="mt-20 pt-16 border-t border-border/60">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-primary" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              Tech Stack
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-foreground flex items-center gap-3">
              <Terminal className="w-7 h-7 text-primary shrink-0" />
              Technologies I <span className="text-primary italic">Use</span>
            </h3>
            <p className="text-muted-foreground text-sm md:text-base max-w-md">
              The languages, frameworks, and tools I work with to turn ideas into production web apps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TECH_STACK.map((group) => (
              <div
                key={group.category}
                className="premium-hover p-6 border border-border bg-muted/20 rounded-xl hover:border-primary/30 hover:bg-muted/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    {group.icon}
                  </div>
                  <h4 className="text-base font-bold uppercase tracking-wider text-foreground">
                    {group.category}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold tracking-wide bg-background/80 border border-border rounded-lg text-foreground/90 hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      {tech.icon}
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
