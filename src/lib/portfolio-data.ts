import { getDb } from "@/lib/mongodb";
import { PROJECTS as DEFAULT_PROJECTS } from "@/lib/data";

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  details?: string;
  order: number;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  description: string;
  achievements: string[];
  stack: string[];
  order: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  serverGithubUrl?: string;
  featured: boolean;
  order: number;
}

export const DEFAULT_EDUCATION: EducationItem[] = [
  {
    id: "wub-bsc-cse",
    institution: "World University of Bangladesh",
    degree: "B.Sc in Engineering - CSE",
    duration: "2024 – Present",
    details: "Semester 8th | CGPA: 3.46/4.00 (Till 7th Semester)",
    order: 1,
  },
  {
    id: "hpi-diploma",
    institution: "Hajigonj Polytechnic Institute",
    degree: "Diploma in Engineering - Computer Technology",
    duration: "2018 – 2022",
    details: "CGPA: 3.76/4.00 | Bangladesh Technical Education Board",
    order: 2,
  },
];

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: "softvence-it",
    company: "Softvence IT LTD.",
    role: "Asst. Manager - Business Development",
    location: "Dhaka, Bangladesh",
    duration: "Mar 2025 – Sep 2026",
    description:
      "Driving freelance account growth, gig optimization, and strategic client positioning to increase visibility, conversions, and sales.",
    achievements: [
      "Specialized in analyzing Fiverr gigs and optimizing profiles to improve visibility, conversions, and sales.",
      "Focused on growing freelance accounts through strategic tweaks, smart positioning, and consistent performance tracking.",
    ],
    stack: ["Business Development", "Profile Optimization", "Analytics", "Client Strategy"],
    order: 1,
  },
  {
    id: "kohinoor-company",
    company: "Kohinoor & Company",
    role: "Junior Accountant",
    location: "Dhaka, Bangladesh",
    duration: "Feb 2024 – Nov 2024",
    description:
      "Managed company financial accounts, quotations, work orders, and product inventory operations with accuracy.",
    achievements: [
      "Served as the accountant for the company, responsible for maintaining all types of accounts.",
      "Prepared price quotations, handled work orders, and managed product inventories.",
    ],
    stack: ["Accounting", "Quotations", "Work Orders", "Inventory Management"],
    order: 2,
  },
];

export const DEFAULT_PROJECT_ITEMS: ProjectItem[] = DEFAULT_PROJECTS.map((p, idx) => ({
  id: p.id,
  title: p.title,
  description: p.description,
  image: p.image,
  tags: [...p.tags],
  liveUrl: p.liveUrl,
  githubUrl: p.githubUrl,
  serverGithubUrl:
    p.id === "fooduzzi"
      ? "https://github.com/rafimazharul/fooduzziserver"
      : p.id === "toy-planet"
        ? "https://github.com/rafimazharul/toyplanetserver"
        : "",
  featured: true,
  order: idx + 1,
}));

export const COLLECTIONS = {
  education: "portfolio_education",
  experiences: "portfolio_experiences",
  projects: "portfolio_projects",
} as const;

export async function getEducation(): Promise<EducationItem[]> {
  try {
    const db = await getDb();
    if (!db) return DEFAULT_EDUCATION;

    const docs = await db
      .collection(COLLECTIONS.education)
      .find({})
      .sort({ order: 1, createdAt: -1 })
      .toArray();

    if (docs.length === 0) return DEFAULT_EDUCATION;

    return docs.map((d) => ({
      id: d._id.toString(),
      institution: String(d.institution ?? ""),
      degree: String(d.degree ?? ""),
      duration: String(d.duration ?? ""),
      details: d.details ? String(d.details) : "",
      order: Number(d.order ?? 0),
    }));
  } catch (err) {
    console.error("Failed to fetch education from MongoDB:", err);
    return DEFAULT_EDUCATION;
  }
}

export async function getExperiences(): Promise<ExperienceItem[]> {
  try {
    const db = await getDb();
    if (!db) return DEFAULT_EXPERIENCES;

    const docs = await db
      .collection(COLLECTIONS.experiences)
      .find({})
      .sort({ order: 1, createdAt: -1 })
      .toArray();

    if (docs.length === 0) return DEFAULT_EXPERIENCES;

    return docs.map((d) => ({
      id: d._id.toString(),
      company: String(d.company ?? ""),
      role: String(d.role ?? ""),
      location: String(d.location ?? ""),
      duration: String(d.duration ?? ""),
      description: String(d.description ?? ""),
      achievements: Array.isArray(d.achievements) ? d.achievements.map(String) : [],
      stack: Array.isArray(d.stack) ? d.stack.map(String) : [],
      order: Number(d.order ?? 0),
    }));
  } catch (err) {
    console.error("Failed to fetch experiences from MongoDB:", err);
    return DEFAULT_EXPERIENCES;
  }
}

export async function getProjects(): Promise<ProjectItem[]> {
  try {
    const db = await getDb();
    if (!db) return DEFAULT_PROJECT_ITEMS;

    const docs = await db
      .collection(COLLECTIONS.projects)
      .find({})
      .sort({ order: 1, createdAt: -1 })
      .toArray();

    if (docs.length === 0) return DEFAULT_PROJECT_ITEMS;

    return docs.map((d) => ({
      id: d._id.toString(),
      title: String(d.title ?? ""),
      description: String(d.description ?? ""),
      image: String(d.image ?? "/assets/fooduzzi.png"),
      tags: Array.isArray(d.tags) ? d.tags.map(String) : [],
      liveUrl: String(d.liveUrl ?? ""),
      githubUrl: String(d.githubUrl ?? ""),
      serverGithubUrl: d.serverGithubUrl ? String(d.serverGithubUrl) : "",
      featured: d.featured !== false,
      order: Number(d.order ?? 0),
    }));
  } catch (err) {
    console.error("Failed to fetch projects from MongoDB:", err);
    return DEFAULT_PROJECT_ITEMS;
  }
}

export async function getAdminArchiveSnapshot() {
  const db = await getDb();
  if (!db) {
    return {
      connected: false,
      isEmpty: true,
      education: [] as EducationItem[],
      experiences: [] as ExperienceItem[],
      projects: [] as ProjectItem[],
    };
  }

  const [eduDocs, expDocs, projDocs] = await Promise.all([
    db.collection(COLLECTIONS.education).find({}).sort({ order: 1, createdAt: -1 }).toArray(),
    db.collection(COLLECTIONS.experiences).find({}).sort({ order: 1, createdAt: -1 }).toArray(),
    db.collection(COLLECTIONS.projects).find({}).sort({ order: 1, createdAt: -1 }).toArray(),
  ]);

  const education: EducationItem[] = eduDocs.map((d) => ({
    id: d._id.toString(),
    institution: String(d.institution ?? ""),
    degree: String(d.degree ?? ""),
    duration: String(d.duration ?? ""),
    details: d.details ? String(d.details) : "",
    order: Number(d.order ?? 0),
  }));

  const experiences: ExperienceItem[] = expDocs.map((d) => ({
    id: d._id.toString(),
    company: String(d.company ?? ""),
    role: String(d.role ?? ""),
    location: String(d.location ?? ""),
    duration: String(d.duration ?? ""),
    description: String(d.description ?? ""),
    achievements: Array.isArray(d.achievements) ? d.achievements.map(String) : [],
    stack: Array.isArray(d.stack) ? d.stack.map(String) : [],
    order: Number(d.order ?? 0),
  }));

  const projects: ProjectItem[] = projDocs.map((d) => ({
    id: d._id.toString(),
    title: String(d.title ?? ""),
    description: String(d.description ?? ""),
    image: String(d.image ?? "/assets/fooduzzi.png"),
    tags: Array.isArray(d.tags) ? d.tags.map(String) : [],
    liveUrl: String(d.liveUrl ?? ""),
    githubUrl: String(d.githubUrl ?? ""),
    serverGithubUrl: d.serverGithubUrl ? String(d.serverGithubUrl) : "",
    featured: d.featured !== false,
    order: Number(d.order ?? 0),
  }));

  return {
    connected: true,
    isEmpty: education.length === 0 && experiences.length === 0 && projects.length === 0,
    education,
    experiences,
    projects,
  };
}
