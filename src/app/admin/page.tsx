import type { Metadata } from "next";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { getAdminArchiveSnapshot } from "@/lib/portfolio-data";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Archive",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();

  if (!authed) {
    return <AdminLogin configured={isAdminConfigured()} />;
  }

  const snapshot = await getAdminArchiveSnapshot();

  return (
    <AdminDashboard
      connected={snapshot.connected}
      isEmpty={snapshot.isEmpty}
      education={snapshot.education}
      experiences={snapshot.experiences}
      projects={snapshot.projects}
    />
  );
}
