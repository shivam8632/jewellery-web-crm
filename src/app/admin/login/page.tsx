"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setAdminAuth } from "@/lib/storage";
import { toast } from "sonner";

const ADMIN_EMAIL = "admin@luxejewels.com";
const ADMIN_PASSWORD = "admin123";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setAdminAuth({
        email,
        token: `token-${Date.now()}`,
      });
      toast.success("Login successful");
      router.push("/admin");
    } else {
      toast.error("Invalid email or password");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <Gem className="h-12 w-12 text-amber-500" />
            <span className="text-2xl font-semibold text-white">Luxe Jewels</span>
          </Link>
          <p className="text-amber-200/70 mt-2">Admin Dashboard</p>
        </div>

        <div className="p-8 rounded-xl border border-amber-900/30 bg-amber-950/10">
          <h1 className="text-2xl font-bold text-center mb-6">Sign In</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-black/50 border-amber-900/30 mt-2"
                placeholder="admin@luxejewels.com"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-black/50 border-amber-900/30 mt-2"
                placeholder="••••••••"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-600 hover:bg-amber-500 text-black font-semibold"
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
          <p className="text-xs text-amber-200/50 mt-4 text-center">
            Demo: admin@luxejewels.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
}
