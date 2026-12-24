import React from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-primary/5 py-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-muted-foreground font-medium text-sm">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
          <Link href="/#about" className="hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/#services" className="hover:text-primary transition-colors">
            Services
          </Link>
          <Link href="/#experience" className="hover:text-primary transition-colors">
            Experience
          </Link>
          <Link href="/#projects" className="hover:text-primary transition-colors">
            Projects
          </Link>
          <Link href="/#contact" className="hover:text-primary transition-colors">
            Contact
          </Link>
          <Link
            href="/admin"
            aria-label="Admin Archive Dashboard"
            title="Admin Archive"
            className="opacity-40 hover:opacity-100 hover:text-primary transition-all"
          >
            <Lock className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
