"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Lock, Loader2, ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { loginAdmin } from "@/app/actions/archive";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;

    setLoading(true);
    try {
      const res = await loginAdmin(password);
      if (res.success) {
        toast.success("Welcome back, Rafi!");
        router.refresh();
      } else {
        toast.error(res.error || "Login failed.");
      }
    } catch {
      toast.error("Could not sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6 pt-28 pb-16 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-120 h-120 bg-primary/15 dark:bg-primary/30 rounded-full blur-[130px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <Card className="border-border bg-muted/10 premium-shadow">
          <CardHeader className="space-y-3 pb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Lock className="w-5 h-5 text-primary" />
            </div>
            <CardTitle className="text-3xl font-black uppercase tracking-tight">
              Archive <span className="text-primary">Admin</span>
            </CardTitle>
            <p className="text-base text-muted-foreground">
              Sign in to manage your study, work experience, and projects.
            </p>
          </CardHeader>

          <CardContent>
            {!configured ? (
              <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 text-base text-muted-foreground space-y-2">
                <p className="font-bold text-primary uppercase text-xs tracking-widest">
                  Setup Required
                </p>
                <p>
                  Add <code className="text-foreground">ADMIN_PASSWORD_HASH</code> (or{" "}
                  <code className="text-foreground">ADMIN_PASSWORD</code>) and{" "}
                  <code className="text-foreground">MONGODB_URI</code> to your{" "}
                  <code className="text-foreground">.env.local</code> (and Vercel environment
                  variables), then restart the server.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label
                    htmlFor="admin-password"
                    className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground block"
                  >
                    Admin Password
                  </label>
                  <div className="relative">
                    <Input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your admin password"
                      className="bg-background h-12 pr-12 text-base md:text-lg"
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors p-1"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
                <Button
                  type="submit"
                  variant="hero"
                  className="w-full h-12 text-sm uppercase tracking-widest"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    "Unlock Dashboard"
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
