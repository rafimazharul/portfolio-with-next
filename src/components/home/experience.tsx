import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { getExperiences } from "@/lib/portfolio-data";

export async function Experience() {
  const experiences = await getExperiences();

  return (
    <section id="experience" className="relative py-20 bg-background overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-[20%] left-[10%] w-120 h-120 bg-primary/15 dark:bg-primary/30 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <SectionHeader
          badge="Career Path"
          title="Work"
          titleAccent="Experience"
          description="My professional journey across business development, operations, and modern web development."
        />

        <div className="max-w-4xl">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="relative pl-8 md:pl-12 border-l border-border pb-8 last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-2.25 top-0 w-4.5 h-4.5 bg-background border-4 border-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)]" />

              <div className="group relative p-8 border border-border bg-muted/20 rounded-xl transition-all hover:border-primary/30 hover:bg-muted/30">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h4 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-3">
                      <Briefcase className="w-6 h-6 text-primary shrink-0" />
                      {exp.role}
                    </h4>
                    <p className="text-lg font-semibold text-foreground/80 mt-1">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 text-sm text-muted-foreground font-medium">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {exp.description}
                </p>

                {exp.achievements.length > 0 && (
                  <div className="space-y-3">
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <p className="text-foreground/80 text-sm leading-relaxed">
                          {achievement}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {exp.stack.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-border/50">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                      Key Focus
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-primary/5 border border-primary/15 rounded-md text-xs font-bold text-primary/80 uppercase tracking-widest"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
