"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Briefcase,
  Database,
  FolderKanban,
  GraduationCap,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import type { EducationItem, ExperienceItem, ProjectItem } from "@/lib/portfolio-data";
import {
  deleteEducation,
  deleteExperience,
  deleteProject,
  logoutAdmin,
  saveEducation,
  saveExperience,
  saveProject,
  seedInitialArchiveData,
} from "@/app/actions/archive";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Tab = "projects" | "experience" | "education";

interface AdminDashboardProps {
  connected: boolean;
  isEmpty: boolean;
  education: EducationItem[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
}

export function AdminDashboard({
  connected,
  isEmpty,
  education,
  experiences,
  projects,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = React.useState<Tab>("projects");
  const [busy, setBusy] = React.useState(false);

  // Education form state
  const [eduForm, setEduForm] = React.useState({
    id: "",
    institution: "",
    degree: "",
    duration: "",
    details: "",
    order: 1,
  });

  // Experience form state
  const [expForm, setExpForm] = React.useState({
    id: "",
    company: "",
    role: "",
    location: "Dhaka, Bangladesh",
    duration: "",
    description: "",
    achievementsText: "",
    stackText: "",
    order: 1,
  });

  // Project form state
  const [projForm, setProjForm] = React.useState({
    id: "",
    title: "",
    description: "",
    image: "/assets/fooduzzi.png",
    tagsText: "",
    liveUrl: "",
    githubUrl: "",
    serverGithubUrl: "",
    featured: true,
    order: 1,
  });

  const resetEduForm = () =>
    setEduForm({
      id: "",
      institution: "",
      degree: "",
      duration: "",
      details: "",
      order: education.length + 1,
    });

  const resetExpForm = () =>
    setExpForm({
      id: "",
      company: "",
      role: "",
      location: "Dhaka, Bangladesh",
      duration: "",
      description: "",
      achievementsText: "",
      stackText: "",
      order: experiences.length + 1,
    });

  const resetProjForm = () =>
    setProjForm({
      id: "",
      title: "",
      description: "",
      image: "/assets/fooduzzi.png",
      tagsText: "",
      liveUrl: "",
      githubUrl: "",
      serverGithubUrl: "",
      featured: true,
      order: projects.length + 1,
    });

  const handleSeed = async () => {
    setBusy(true);
    try {
      const res = await seedInitialArchiveData();
      if (res.success) {
        toast.success("Initial portfolio data imported to MongoDB!");
        router.refresh();
      } else {
        toast.error(res.error || "Could not seed data.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setBusy(true);
    await logoutAdmin();
    toast.success("Signed out.");
    router.refresh();
    setBusy(false);
  };

  const handleSaveEducation = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await saveEducation({
        id: eduForm.id || undefined,
        institution: eduForm.institution,
        degree: eduForm.degree,
        duration: eduForm.duration,
        details: eduForm.details,
        order: Number(eduForm.order) || 0,
      });
      if (res.success) {
        toast.success(eduForm.id ? "Study updated!" : "Study added!");
        resetEduForm();
        router.refresh();
      } else {
        toast.error(res.error || "Failed to save study.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteEducation = async (id: string) => {
    if (!confirm("Delete this study entry?")) return;
    setBusy(true);
    try {
      const res = await deleteEducation(id);
      if (res.success) {
        toast.success("Study deleted.");
        router.refresh();
      } else {
        toast.error(res.error || "Failed to delete.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const achievements = expForm.achievementsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      const stack = expForm.stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await saveExperience({
        id: expForm.id || undefined,
        company: expForm.company,
        role: expForm.role,
        location: expForm.location,
        duration: expForm.duration,
        description: expForm.description,
        achievements,
        stack,
        order: Number(expForm.order) || 0,
      });
      if (res.success) {
        toast.success(expForm.id ? "Experience updated!" : "Experience added!");
        resetExpForm();
        router.refresh();
      } else {
        toast.error(res.error || "Failed to save experience.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    if (!confirm("Delete this work experience?")) return;
    setBusy(true);
    try {
      const res = await deleteExperience(id);
      if (res.success) {
        toast.success("Experience deleted.");
        router.refresh();
      } else {
        toast.error(res.error || "Failed to delete.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const tags = projForm.tagsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await saveProject({
        id: projForm.id || undefined,
        title: projForm.title,
        description: projForm.description,
        image: projForm.image,
        tags,
        liveUrl: projForm.liveUrl,
        githubUrl: projForm.githubUrl,
        serverGithubUrl: projForm.serverGithubUrl,
        featured: projForm.featured,
        order: Number(projForm.order) || 0,
      });
      if (res.success) {
        toast.success(projForm.id ? "Project updated!" : "Project added!");
        resetProjForm();
        router.refresh();
      } else {
        toast.error(res.error || "Failed to save project.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    setBusy(true);
    try {
      const res = await deleteProject(id);
      if (res.success) {
        toast.success("Project deleted.");
        router.refresh();
      } else {
        toast.error(res.error || "Failed to delete.");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-background pt-28 pb-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[50%] h-[40%] bg-primary/10 dark:bg-primary/25 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-2">
              Private Archive Dashboard
            </p>
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
              Manage <span className="text-primary">Portfolio</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link href="/" target="_blank">
                View Live Site <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </Button>
            <Button variant="nav" size="sm" onClick={handleLogout} disabled={busy}>
              <LogOut className="w-3.5 h-3.5 mr-1.5" />
              Logout
            </Button>
          </div>
        </div>

        {/* MongoDB Connection / Seed Status */}
        {!connected ? (
          <div className="p-5 rounded-2xl border border-primary/30 bg-primary/5 flex items-start gap-4">
            <Database className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <p className="font-bold text-primary uppercase text-xs tracking-widest">
                MongoDB Not Connected
              </p>
              <p className="text-muted-foreground">
                Add <code className="text-foreground">MONGODB_URI</code> to{" "}
                <code className="text-foreground">.env.local</code> (and Vercel Environment
                Variables) to start saving Study, Work Experience, and Projects live.
              </p>
            </div>
          </div>
        ) : isEmpty ? (
          <div className="p-5 rounded-2xl border border-primary/30 bg-primary/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-bold text-foreground">MongoDB is connected &amp; empty</p>
                <p className="text-muted-foreground">
                  Import your current Study, Experience, and Projects in one click so you can edit
                  them here.
                </p>
              </div>
            </div>
            <Button variant="hero" size="sm" onClick={handleSeed} disabled={busy}>
              {busy ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              Import Current Data
            </Button>
          </div>
        ) : null}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={tab === "projects" ? "hero" : "outline"}
            onClick={() => setTab("projects")}
          >
            <FolderKanban className="w-4 h-4 mr-2" />
            Projects ({projects.length})
          </Button>
          <Button
            variant={tab === "experience" ? "hero" : "outline"}
            onClick={() => setTab("experience")}
          >
            <Briefcase className="w-4 h-4 mr-2" />
            Work Experience ({experiences.length})
          </Button>
          <Button
            variant={tab === "education" ? "hero" : "outline"}
            onClick={() => setTab("education")}
          >
            <GraduationCap className="w-4 h-4 mr-2" />
            Study ({education.length})
          </Button>
        </div>

        {/* PROJECTS TAB */}
        {tab === "projects" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Card className="lg:col-span-5 border-border bg-muted/10">
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase tracking-tight flex items-center justify-between">
                  <span>{projForm.id ? "Edit Project" : "Add Project"}</span>
                  {projForm.id && (
                    <Button variant="ghost" size="xs" onClick={resetProjForm}>
                      Cancel Edit
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveProject} className="space-y-4">
                  <Input
                    placeholder="Project Title (e.g. Fooduzzi)"
                    value={projForm.title}
                    onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                    required
                  />
                  <Textarea
                    placeholder="Short project description"
                    value={projForm.description}
                    onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
                    rows={3}
                    required
                  />
                  <Input
                    placeholder="Image path or URL (e.g. /assets/fooduzzi.png or https://...)"
                    value={projForm.image}
                    onChange={(e) => setProjForm({ ...projForm, image: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Tags (comma separated: React, Next.js, MongoDB)"
                    value={projForm.tagsText}
                    onChange={(e) => setProjForm({ ...projForm, tagsText: e.target.value })}
                  />
                  <Input
                    type="url"
                    placeholder="Live Demo URL (https://...)"
                    value={projForm.liveUrl}
                    onChange={(e) => setProjForm({ ...projForm, liveUrl: e.target.value })}
                    required
                  />
                  <Input
                    type="url"
                    placeholder="GitHub Client URL (https://github.com/rafimazharul/...)"
                    value={projForm.githubUrl}
                    onChange={(e) => setProjForm({ ...projForm, githubUrl: e.target.value })}
                    required
                  />
                  <Input
                    type="url"
                    placeholder="GitHub Server URL (optional)"
                    value={projForm.serverGithubUrl}
                    onChange={(e) => setProjForm({ ...projForm, serverGithubUrl: e.target.value })}
                  />
                  <div className="flex items-center justify-between gap-4">
                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      <input
                        type="checkbox"
                        checked={projForm.featured}
                        onChange={(e) => setProjForm({ ...projForm, featured: e.target.checked })}
                        className="accent-primary"
                      />
                      Show on Home
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase text-muted-foreground">Order</span>
                      <Input
                        type="number"
                        className="w-20"
                        value={projForm.order}
                        onChange={(e) =>
                          setProjForm({ ...projForm, order: Number(e.target.value) })
                        }
                      />
                    </div>
                  </div>
                  <Button type="submit" variant="hero" className="w-full" disabled={busy || !connected}>
                    {busy ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                    {projForm.id ? "Update Project" : "Add Project"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="lg:col-span-7 space-y-4">
              {projects.length === 0 ? (
                <p className="text-sm text-muted-foreground p-6 border border-dashed border-border rounded-xl">
                  No projects saved in MongoDB yet. Add one or click &quot;Import Current Data&quot; above.
                </p>
              ) : (
                projects.map((p) => (
                  <div
                    key={p.id}
                    className="p-5 rounded-xl border border-border bg-muted/10 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-foreground">{p.title}</h3>
                        {p.featured && (
                          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-primary/10 text-primary">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{p.description}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-border text-muted-foreground"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="outline"
                        size="icon-sm"
                        aria-label={`Edit ${p.title}`}
                        onClick={() =>
                          setProjForm({
                            id: p.id,
                            title: p.title,
                            description: p.description,
                            image: p.image,
                            tagsText: p.tags.join(", "),
                            liveUrl: p.liveUrl,
                            githubUrl: p.githubUrl,
                            serverGithubUrl: p.serverGithubUrl ?? "",
                            featured: p.featured,
                            order: p.order,
                          })
                        }
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="icon-sm"
                        aria-label={`Delete ${p.title}`}
                        onClick={() => handleDeleteProject(p.id)}
                        disabled={busy}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {tab === "experience" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Card className="lg:col-span-5 border-border bg-muted/10">
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase tracking-tight flex items-center justify-between">
                  <span>{expForm.id ? "Edit Experience" : "Add Experience"}</span>
                  {expForm.id && (
                    <Button variant="ghost" size="xs" onClick={resetExpForm}>
                      Cancel Edit
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveExperience} className="space-y-4">
                  <Input
                    placeholder="Role / Job Title"
                    value={expForm.role}
                    onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Company Name"
                    value={expForm.company}
                    onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                    required
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Duration (e.g. Mar 2025 – Present)"
                      value={expForm.duration}
                      onChange={(e) => setExpForm({ ...expForm, duration: e.target.value })}
                      required
                    />
                    <Input
                      placeholder="Location"
                      value={expForm.location}
                      onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                      required
                    />
                  </div>
                  <Textarea
                    placeholder="Short role summary"
                    value={expForm.description}
                    onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                    rows={2}
                    required
                  />
                  <Textarea
                    placeholder="Achievements (one bullet point per line)"
                    value={expForm.achievementsText}
                    onChange={(e) => setExpForm({ ...expForm, achievementsText: e.target.value })}
                    rows={3}
                  />
                  <Input
                    placeholder="Skills / Focus (comma separated)"
                    value={expForm.stackText}
                    onChange={(e) => setExpForm({ ...expForm, stackText: e.target.value })}
                  />
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-xs font-bold uppercase text-muted-foreground">Order</span>
                    <Input
                      type="number"
                      className="w-20"
                      value={expForm.order}
                      onChange={(e) => setExpForm({ ...expForm, order: Number(e.target.value) })}
                    />
                  </div>
                  <Button type="submit" variant="hero" className="w-full" disabled={busy || !connected}>
                    {busy ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                    {expForm.id ? "Update Experience" : "Add Experience"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="lg:col-span-7 space-y-4">
              {experiences.length === 0 ? (
                <p className="text-sm text-muted-foreground p-6 border border-dashed border-border rounded-xl">
                  No work experience saved in MongoDB yet.
                </p>
              ) : (
                experiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-5 rounded-xl border border-border bg-muted/10 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <h3 className="font-bold text-foreground">{exp.role}</h3>
                      <p className="text-sm font-semibold text-primary">
                        {exp.company} · <span className="text-muted-foreground">{exp.duration}</span>
                      </p>
                      <p className="text-sm text-muted-foreground pt-1">{exp.description}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="outline"
                        size="icon-sm"
                        aria-label={`Edit ${exp.company}`}
                        onClick={() =>
                          setExpForm({
                            id: exp.id,
                            company: exp.company,
                            role: exp.role,
                            location: exp.location,
                            duration: exp.duration,
                            description: exp.description,
                            achievementsText: exp.achievements.join("\n"),
                            stackText: exp.stack.join(", "),
                            order: exp.order,
                          })
                        }
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="icon-sm"
                        aria-label={`Delete ${exp.company}`}
                        onClick={() => handleDeleteExperience(exp.id)}
                        disabled={busy}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* EDUCATION / STUDY TAB */}
        {tab === "education" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Card className="lg:col-span-5 border-border bg-muted/10">
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase tracking-tight flex items-center justify-between">
                  <span>{eduForm.id ? "Edit Study" : "Add Study"}</span>
                  {eduForm.id && (
                    <Button variant="ghost" size="xs" onClick={resetEduForm}>
                      Cancel Edit
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveEducation} className="space-y-4">
                  <Input
                    placeholder="Degree / Program (e.g. B.Sc in CSE)"
                    value={eduForm.degree}
                    onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Institution Name"
                    value={eduForm.institution}
                    onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Duration (e.g. 2024 – Present)"
                    value={eduForm.duration}
                    onChange={(e) => setEduForm({ ...eduForm, duration: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Details / CGPA (optional)"
                    value={eduForm.details}
                    onChange={(e) => setEduForm({ ...eduForm, details: e.target.value })}
                  />
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-xs font-bold uppercase text-muted-foreground">Order</span>
                    <Input
                      type="number"
                      className="w-20"
                      value={eduForm.order}
                      onChange={(e) => setEduForm({ ...eduForm, order: Number(e.target.value) })}
                    />
                  </div>
                  <Button type="submit" variant="hero" className="w-full" disabled={busy || !connected}>
                    {busy ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                    {eduForm.id ? "Update Study" : "Add Study"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="lg:col-span-7 space-y-4">
              {education.length === 0 ? (
                <p className="text-sm text-muted-foreground p-6 border border-dashed border-border rounded-xl">
                  No study entries saved in MongoDB yet.
                </p>
              ) : (
                education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-5 rounded-xl border border-border bg-muted/10 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <h3 className="font-bold text-foreground">{edu.degree}</h3>
                      <p className="text-sm font-semibold text-primary">
                        {edu.institution} · <span className="text-muted-foreground">{edu.duration}</span>
                      </p>
                      {edu.details && (
                        <p className="text-xs text-muted-foreground pt-1">{edu.details}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="outline"
                        size="icon-sm"
                        aria-label={`Edit ${edu.degree}`}
                        onClick={() =>
                          setEduForm({
                            id: edu.id,
                            institution: edu.institution,
                            degree: edu.degree,
                            duration: edu.duration,
                            details: edu.details ?? "",
                            order: edu.order,
                          })
                        }
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="icon-sm"
                        aria-label={`Delete ${edu.degree}`}
                        onClick={() => handleDeleteEducation(edu.id)}
                        disabled={busy}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
