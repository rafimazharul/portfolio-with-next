import { GraduationCap, Award } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { getEducation, getProjects } from "@/lib/portfolio-data";

const TRAINING = [
  {
    platform: "Programming Hero",
    course: "Complete Web Development",
    badge: "Batch 7",
  },
  {
    platform: "Genuity Training",
    course: "Web Design and Development",
    badge: "Certified",
  },
];

export async function About() {
  const [education, projects] = await Promise.all([getEducation(), getProjects()]);

  const stats = [
    { value: "1+", label: "Year Experience" },
    { value: `${projects.length}+`, label: "Featured Projects" },
    { value: "100%", label: "Dedication" },
  ];

  return (
    <section id="about" className="relative py-24 bg-background overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-[10%] left-[5%] w-100 h-100 bg-primary/15 dark:bg-primary/35 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <SectionHeader badge="Get to Know Me" title="About" titleAccent="Me" />

        {/* Top 2-Column Balanced Grid: Bio/Stats (Left) + Education (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-12 items-start">
          {/* Left: Bio & Stats */}
          <div>
            <div className="space-y-4 text-muted-foreground text-base leading-relaxed max-w-xl">
              <p>
                I&apos;m <span className="text-foreground font-semibold">Mazharul Islam Rafi</span>, a frontend web developer focused on creating intuitive interfaces and polished digital experiences.
              </p>
              <p>
                I have hands-on experience with <span className="text-primary font-medium">JavaScript, React.js, and modern frontend workflows</span>. I enjoy solving problems efficiently and turning designs into responsive, user-friendly websites.
              </p>
              <p>
                I&apos;m also expanding my backend knowledge with <span className="text-foreground font-semibold">Node.js, Express.js, and MongoDB</span> as I continue building toward a stronger MERN stack foundation.
              </p>
            </div>

            {/* Stats Row */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group p-4 border border-border bg-muted/20 rounded-xl hover:border-primary/40 hover:bg-muted/30 transition-all text-center"
                >
                  <p className="text-3xl font-black text-primary leading-none mb-1">{stat.value}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education */}
          <div>
            <h4 className="text-foreground font-bold text-2xl mb-5 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              Education
            </h4>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="premium-shadow group relative p-5 border border-border bg-muted/20 rounded-xl transition-all hover:border-primary/30 hover:bg-muted/30"
                >
                  <div className="flex justify-between items-start mb-1.5 gap-3">
                    <h5 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {edu.degree}
                    </h5>
                    <span className="text-xs font-bold text-primary border border-primary/20 bg-primary/5 rounded-md px-3 py-1 shrink-0">
                      {edu.duration}
                    </span>
                  </div>
                  <p className="text-muted-foreground font-medium text-sm">{edu.institution}</p>
                  {edu.details && (
                    <p className="text-xs text-muted-foreground/80 mt-2">{edu.details}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Compact Training & Certifications Strip */}
        <div className="mt-12 pt-10 border-t border-border/60">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <h4 className="text-foreground font-bold text-xl">
              Training &amp; Certifications
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TRAINING.map((train) => (
              <div
                key={train.platform}
                className="premium-hover group flex items-center justify-between gap-4 p-5 border border-border bg-muted/20 rounded-xl transition-all hover:border-primary/30 hover:bg-muted/30"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-base font-bold text-foreground group-hover:text-primary transition-colors truncate">
                      {train.platform}
                    </h5>
                    <p className="text-sm text-muted-foreground font-medium truncate">
                      {train.course}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-md shrink-0">
                  {train.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
