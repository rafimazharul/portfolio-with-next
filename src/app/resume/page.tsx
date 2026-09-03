"use client";

import { Button } from "@/components/ui/button";
import { 
  GithubIcon, 
  LinkedinIcon, 
} from "@/components/ui/icons";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Download, 
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Wrench,
  User,
  Zap,
  Globe
} from "lucide-react";
import Link from "next/link";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-background pt-32 pb-24 relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-[50%] h-[50%] bg-primary/15 dark:bg-primary/35 rounded-full blur-[120px] pointer-events-none z-0" />
      
      <div className="container mx-auto px-6 lg:px-10 max-w-5xl relative z-10">
        {/* Navigation / Actions */}
        <div className="mb-12 flex items-center justify-between">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-300 group text-xs font-bold uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Portfolio
          </Link>
          
          <Link 
            href="/assets/Mazharul_Islam_Resume.pdf" 
            target="_blank"
            download="Mazharul_Islam_Resume.pdf"
          >
            <Button 
              variant="hero" 
              size="sm" 
              className="rounded-xl h-10 px-6"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </Link>
        </div>

        {/* Resume Paper Container */}
        <div className="bg-muted/10 border border-border rounded-3xl overflow-hidden shadow-2xl shadow-primary/5">
          {/* Header Section */}
          <div className="p-6 md:p-8 border-b border-border bg-muted/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl -mr-32 -mt-32" />
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-1">
                  Mazharul Islam <span className="text-primary">Rafi</span>
                </h1>
                <p className="text-sm md:text-base font-bold text-muted-foreground uppercase tracking-widest">
                  Backend Engineer | Web Application Developer
                </p>
              </div>
              <div className="flex flex-col gap-1.5 text-left md:text-right md:items-end text-xs md:text-sm">
                <div className="flex items-center gap-2 text-muted-foreground font-medium">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  Dhaka, Bangladesh
                </div>
                <div className="flex items-center gap-2 text-muted-foreground font-medium">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                  +88 018511-61908
                </div>
                <div className="flex items-center gap-2 text-muted-foreground font-medium underline decoration-primary/30">
                  <Mail className="w-3.5 h-3.5 text-primary" />
                  mazharulrafi@gmail.com
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border/50 flex flex-wrap gap-5">
              <Link href="https://www.linkedin.com/in/rafimazharul/" target="_blank" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">
                <LinkedinIcon className="w-3.5 h-3.5" /> LinkedIn
              </Link>
              <Link href="https://mazharul.bro.bd" target="_blank" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">
                <Globe className="w-3.5 h-3.5" /> Portfolio
              </Link>
            </div>
          </div>

          <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column */}
            <div className="lg:col-span-8 space-y-12">
              {/* Summary */}
              <section>
                <h2 className="text-xl font-black uppercase tracking-widest mb-6 flex items-center gap-3">
                  <User className="w-5 h-5 text-primary" />
                  Career Objective
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                  To work with a positive attitude in an organization where I can prove myself by working in a challenging environment and explore my full potential by upholding the company objectives and fulfilling both organizational and personal goals.
                </p>
              </section>

              {/* Experience */}
              <section>
                <h2 className="text-xl font-black uppercase tracking-widest mb-6 flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Experience
                </h2>
                <div className="space-y-8">
                  <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-primary/30">
                    <div className="absolute -left-1 top-2 w-2 h-2 rounded-full bg-primary" />
                    <div className="flex flex-col md:flex-row justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">Asst. Manager - Business Development</h3>
                        <p className="text-primary font-bold">Softvence IT LTD.</p>
                      </div>
                      <div className="text-right md:text-right">
                        <p className="font-bold text-sm uppercase tracking-widest">Mar 2025 – Sep 2026</p>
                      </div>
                    </div>
                    <ul className="space-y-3 text-muted-foreground list-disc list-outside ml-4">
                      <li>Specialize in analyzing Fiverr gigs and optimizing profiles to improve visibility, conversions, and sales.</li>
                      <li>Focus on growing freelance accounts through strategic tweaks, smart positioning, and consistent performance tracking.</li>
                    </ul>
                  </div>

                  <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-primary/30">
                    <div className="absolute -left-1 top-2 w-2 h-2 rounded-full bg-primary" />
                    <div className="flex flex-col md:flex-row justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">Junior Accountant</h3>
                        <p className="text-primary font-bold">Kohinoor & Company</p>
                      </div>
                      <div className="text-right md:text-right">
                        <p className="font-bold text-sm uppercase tracking-widest">Feb 2024 – Nov 2024</p>
                      </div>
                    </div>
                    <ul className="space-y-3 text-muted-foreground list-disc list-outside ml-4">
                      <li>Served as the accountant for the company, responsible for maintaining all types of accounts.</li>
                      <li>Prepared price quotations, handled work orders, and managed product inventories.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Projects */}
              <section>
                <h2 className="text-xl font-black uppercase tracking-widest mb-6 flex items-center gap-3">
                  <Zap className="w-5 h-5 text-primary" />
                  Projects
                </h2>
                <div className="space-y-8">
                  <div className="group">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold">Fooduzz</h3>
                      <div className="flex gap-4">
                        <Link href="https://chef-recipe-hunter-c9371.web.app/" target="_blank" className="text-xs font-bold text-primary hover:underline">Live Demo</Link>
                        <Link href="https://github.com/rafimazharul/fooduzziclient" target="_blank" className="text-xs font-bold text-primary hover:underline">Client GitHub</Link>
                        <Link href="https://github.com/rafimazharul/fooduzziserver" target="_blank" className="text-xs font-bold text-primary hover:underline">Server GitHub</Link>
                      </div>
                    </div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">React.js, Firebase, Express.js</p>
                    <ul className="space-y-2 text-muted-foreground text-sm list-disc list-outside ml-4">
                      <li>A web app project that lets users find and view cooking recipes.</li>
                    </ul>
                  </div>

                  <div className="group">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold">ToyPlanet</h3>
                      <div className="flex gap-4">
                        <Link href="https://toy-marketplace-bb34b.web.app/" target="_blank" className="text-xs font-bold text-primary hover:underline">Live Demo</Link>
                        <Link href="https://github.com/rafimazharul/toyplanetclient" target="_blank" className="text-xs font-bold text-primary hover:underline">Client GitHub</Link>
                        <Link href="https://github.com/rafimazharul/toyplanetserver" target="_blank" className="text-xs font-bold text-primary hover:underline">Server GitHub</Link>
                      </div>
                    </div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">React.js, Firebase, Express.js, MongoDB</p>
                    <ul className="space-y-2 text-muted-foreground text-sm list-disc list-outside ml-4">
                      <li>An online toy marketplace web app where users can view, add, and manage toy products.</li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-4 space-y-12">
              {/* Skills */}
              <section>
                <h2 className="text-base font-black uppercase tracking-widest mb-5 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-primary" />
                  Professional Skills
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-3">Hard Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {["Management Skills", "Leadership", "Problem-Solving Ability"].map(s => (
                        <span key={s} className="px-3 py-1 bg-muted/20 border border-border rounded-md text-[10px] font-bold uppercase tracking-widest">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-3">Programming Languages</h3>
                    <div className="flex flex-wrap gap-2">
                      {["JavaScript", "C Programming", "C++", "Python"].map(s => (
                        <span key={s} className="px-3 py-1 bg-muted/20 border border-border rounded-md text-[10px] font-bold uppercase tracking-widest">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-3">Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                      {["HTML", "CSS", "Bootstrap", "Tailwind CSS", "React JS"].map(s => (
                        <span key={s} className="px-3 py-1 bg-muted/20 border border-border rounded-md text-[10px] font-bold uppercase tracking-widest">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-3">Familiar</h3>
                    <div className="flex flex-wrap gap-2">
                      {["Express JS", "MongoDB"].map(s => (
                        <span key={s} className="px-3 py-1 bg-muted/20 border border-border rounded-md text-[10px] font-bold uppercase tracking-widest">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-3">Tools</h3>
                    <div className="flex flex-wrap gap-2">
                      {["VS Code", "Git Bash", "GitHub", "NPM", "Chrome DevTools"].map(s => (
                        <span key={s} className="px-3 py-1 bg-muted/20 border border-border rounded-md text-[10px] font-bold uppercase tracking-widest">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Education */}
              <section>
                <h2 className="text-base font-black uppercase tracking-widest mb-5 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  Education
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-foreground">B.Sc in Engineering - CSE</h3>
                    <p className="text-xs text-muted-foreground font-bold">World University of Bangladesh</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">Semester 8th | CGPA: 3.46/4.00 (Till 7th Semester)</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary mt-1">2024 - Present</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">Diploma in Engineering - Computer Technology</h3>
                    <p className="text-xs text-muted-foreground font-bold">Hajigonj Polytechnic Institute</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">CGPA: 3.76/4.00 | Bangladesh Technical Education Board</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary mt-1">2018 - 2022</p>
                  </div>
                </div>
              </section>

              {/* Certifications */}
              <section>
                <h2 className="text-base font-black uppercase tracking-widest mb-5 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-primary" />
                  Certifications
                </h2>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground font-medium">Web Design and Development — Genuity Training</p>
                  <p className="text-sm text-muted-foreground font-medium">Complete Web Development — Programming Hero</p>
                </div>
              </section>

              {/* Languages */}
              <section>
                <h2 className="text-base font-black uppercase tracking-widest mb-5 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary" />
                  Languages
                </h2>
                <div className="space-y-2 text-sm font-bold">
                  <div className="flex justify-between">
                    <span className="uppercase tracking-widest text-muted-foreground">Bengali</span>
                    <span className="text-primary">Fluent</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="uppercase tracking-widest text-muted-foreground">English</span>
                    <span className="text-primary">Fluent</span>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}