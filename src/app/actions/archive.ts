"use server";

import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import {
  clearAdminSessionCookie,
  createSessionToken,
  isAdminAuthenticated,
  isAdminConfigured,
  setAdminSessionCookie,
  verifyAdminPassword,
} from "@/lib/admin-auth";
import {
  COLLECTIONS,
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECT_ITEMS,
} from "@/lib/portfolio-data";

function revalidatePortfolioPaths() {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/resume");
  revalidatePath("/admin");
}

async function requireAdminAndDb() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return { error: "Unauthorized. Please sign in again." as const, db: null };
  }
  const db = await getDb();
  if (!db) {
    return {
      error: "MongoDB is not configured. Add MONGODB_URI to your environment." as const,
      db: null,
    };
  }
  return { error: null, db };
}

export async function loginAdmin(password: string) {
  if (!isAdminConfigured()) {
    return {
      success: false,
      error: "ADMIN_PASSWORD is not set in environment variables.",
    };
  }

  if (!verifyAdminPassword(password)) {
    return { success: false, error: "Incorrect password." };
  }

  const token = createSessionToken();
  if (!token) {
    return { success: false, error: "Could not initialize admin session." };
  }

  await setAdminSessionCookie(token);
  revalidatePath("/admin");
  return { success: true };
}

export async function logoutAdmin() {
  await clearAdminSessionCookie();
  revalidatePath("/admin");
  return { success: true };
}

export async function seedInitialArchiveData() {
  const { error, db } = await requireAdminAndDb();
  if (error || !db) return { success: false, error };

  try {
    const now = new Date();
    const [eduCount, expCount, projCount] = await Promise.all([
      db.collection(COLLECTIONS.education).countDocuments(),
      db.collection(COLLECTIONS.experiences).countDocuments(),
      db.collection(COLLECTIONS.projects).countDocuments(),
    ]);

    if (eduCount === 0) {
      await db.collection(COLLECTIONS.education).insertMany(
        DEFAULT_EDUCATION.map((item) => ({
          institution: item.institution,
          degree: item.degree,
          duration: item.duration,
          details: item.details ?? "",
          order: item.order,
          createdAt: now,
          updatedAt: now,
        }))
      );
    }

    if (expCount === 0) {
      await db.collection(COLLECTIONS.experiences).insertMany(
        DEFAULT_EXPERIENCES.map((item) => ({
          company: item.company,
          role: item.role,
          location: item.location,
          duration: item.duration,
          description: item.description,
          achievements: item.achievements,
          stack: item.stack,
          order: item.order,
          createdAt: now,
          updatedAt: now,
        }))
      );
    }

    if (projCount === 0) {
      await db.collection(COLLECTIONS.projects).insertMany(
        DEFAULT_PROJECT_ITEMS.map((item) => ({
          title: item.title,
          description: item.description,
          image: item.image,
          tags: item.tags,
          liveUrl: item.liveUrl,
          githubUrl: item.githubUrl,
          serverGithubUrl: item.serverGithubUrl ?? "",
          featured: item.featured,
          order: item.order,
          createdAt: now,
          updatedAt: now,
        }))
      );
    }

    revalidatePortfolioPaths();
    return { success: true };
  } catch (err) {
    console.error("Seed error:", err);
    return { success: false, error: "Failed to import initial data into MongoDB." };
  }
}

const educationSchema = z.object({
  id: z.string().optional(),
  institution: z.string().trim().min(2, "Institution is required").max(160),
  degree: z.string().trim().min(2, "Degree is required").max(160),
  duration: z.string().trim().min(2, "Duration is required").max(80),
  details: z.string().trim().max(300).optional().default(""),
  order: z.coerce.number().int().min(0).max(999).default(0),
});

export async function saveEducation(input: z.input<typeof educationSchema>) {
  const { error, db } = await requireAdminAndDb();
  if (error || !db) return { success: false, error };

  const parsed = educationSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid education data." };
  }

  const { id, ...data } = parsed.data;
  const now = new Date();

  try {
    if (id && ObjectId.isValid(id)) {
      await db
        .collection(COLLECTIONS.education)
        .updateOne({ _id: new ObjectId(id) }, { $set: { ...data, updatedAt: now } });
    } else {
      await db
        .collection(COLLECTIONS.education)
        .insertOne({ ...data, createdAt: now, updatedAt: now });
    }
    revalidatePortfolioPaths();
    return { success: true };
  } catch (err) {
    console.error("Save education error:", err);
    return { success: false, error: "Failed to save study entry." };
  }
}

export async function deleteEducation(id: string) {
  const { error, db } = await requireAdminAndDb();
  if (error || !db) return { success: false, error };
  if (!ObjectId.isValid(id)) return { success: false, error: "Invalid entry ID." };

  try {
    await db.collection(COLLECTIONS.education).deleteOne({ _id: new ObjectId(id) });
    revalidatePortfolioPaths();
    return { success: true };
  } catch (err) {
    console.error("Delete education error:", err);
    return { success: false, error: "Failed to delete study entry." };
  }
}

const experienceSchema = z.object({
  id: z.string().optional(),
  company: z.string().trim().min(2, "Company name is required").max(140),
  role: z.string().trim().min(2, "Role is required").max(140),
  location: z.string().trim().min(2, "Location is required").max(120),
  duration: z.string().trim().min(2, "Duration is required").max(80),
  description: z.string().trim().min(5, "Description is required").max(800),
  achievements: z.array(z.string().trim().min(1)).max(10).default([]),
  stack: z.array(z.string().trim().min(1)).max(15).default([]),
  order: z.coerce.number().int().min(0).max(999).default(0),
});

export async function saveExperience(input: z.input<typeof experienceSchema>) {
  const { error, db } = await requireAdminAndDb();
  if (error || !db) return { success: false, error };

  const parsed = experienceSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid experience data." };
  }

  const { id, ...data } = parsed.data;
  const now = new Date();

  try {
    if (id && ObjectId.isValid(id)) {
      await db
        .collection(COLLECTIONS.experiences)
        .updateOne({ _id: new ObjectId(id) }, { $set: { ...data, updatedAt: now } });
    } else {
      await db
        .collection(COLLECTIONS.experiences)
        .insertOne({ ...data, createdAt: now, updatedAt: now });
    }
    revalidatePortfolioPaths();
    return { success: true };
  } catch (err) {
    console.error("Save experience error:", err);
    return { success: false, error: "Failed to save work experience." };
  }
}

export async function deleteExperience(id: string) {
  const { error, db } = await requireAdminAndDb();
  if (error || !db) return { success: false, error };
  if (!ObjectId.isValid(id)) return { success: false, error: "Invalid entry ID." };

  try {
    await db.collection(COLLECTIONS.experiences).deleteOne({ _id: new ObjectId(id) });
    revalidatePortfolioPaths();
    return { success: true };
  } catch (err) {
    console.error("Delete experience error:", err);
    return { success: false, error: "Failed to delete work experience." };
  }
}

const projectSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2, "Project title is required").max(140),
  description: z.string().trim().min(10, "Description is required").max(1000),
  image: z
    .string()
    .trim()
    .min(1, "Image path or URL is required")
    .refine((val) => val.startsWith("/") || val.startsWith("https://") || val.startsWith("http://"), {
      message: "Image must start with / or https://",
    }),
  tags: z.array(z.string().trim().min(1)).max(12).default([]),
  liveUrl: z.string().trim().url("Valid live URL is required"),
  githubUrl: z.string().trim().url("Valid GitHub URL is required"),
  serverGithubUrl: z
    .string()
    .trim()
    .optional()
    .default("")
    .refine((val) => val === "" || /^https?:\/\/.+/.test(val), {
      message: "Server GitHub URL must be a valid URL",
    }),
  featured: z.boolean().default(true),
  order: z.coerce.number().int().min(0).max(999).default(0),
});

export async function saveProject(input: z.input<typeof projectSchema>) {
  const { error, db } = await requireAdminAndDb();
  if (error || !db) return { success: false, error };

  const parsed = projectSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid project data." };
  }

  const { id, ...data } = parsed.data;
  const now = new Date();

  try {
    if (id && ObjectId.isValid(id)) {
      await db
        .collection(COLLECTIONS.projects)
        .updateOne({ _id: new ObjectId(id) }, { $set: { ...data, updatedAt: now } });
    } else {
      await db
        .collection(COLLECTIONS.projects)
        .insertOne({ ...data, createdAt: now, updatedAt: now });
    }
    revalidatePortfolioPaths();
    return { success: true };
  } catch (err) {
    console.error("Save project error:", err);
    return { success: false, error: "Failed to save project." };
  }
}

export async function deleteProject(id: string) {
  const { error, db } = await requireAdminAndDb();
  if (error || !db) return { success: false, error };
  if (!ObjectId.isValid(id)) return { success: false, error: "Invalid project ID." };

  try {
    await db.collection(COLLECTIONS.projects).deleteOne({ _id: new ObjectId(id) });
    revalidatePortfolioPaths();
    return { success: true };
  } catch (err) {
    console.error("Delete project error:", err);
    return { success: false, error: "Failed to delete project." };
  }
}
