import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6 pt-24 pb-16 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-120 h-120 bg-primary/15 dark:bg-primary/30 rounded-full blur-[130px] pointer-events-none" />
      <div className="relative z-10 text-center max-w-lg space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
          Error 404
        </p>
        <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tight text-foreground">
          Page Not <span className="text-primary">Found</span>
        </h1>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="pt-2">
          <Button variant="hero" asChild>
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
