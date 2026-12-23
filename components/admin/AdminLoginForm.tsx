"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, User } from "lucide-react";
import { AdhinathLogo } from "@/components/AdhinathLogo";
import { BackButton } from "@/components/BackButton";

export function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Sign in failed.");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md mb-3 flex justify-start">
        <BackButton fallbackHref="/" label="Back to Site" variant="light" />
      </div>
      <div className="w-full max-w-md rounded-[24px] border border-brand-border bg-white shadow-card overflow-hidden">
        <div className="bg-brand-dark px-6 py-7 text-center">
          <div className="flex justify-center">
            <AdhinathLogo />
          </div>
          <p className="mt-4 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#e6c7a8]">
            HOMESTAY ADMIN CMS
          </p>
          <h1 className="font-serif text-3xl font-medium text-white mt-1">
            Staff Sign In
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-username"
              className="block text-xs font-semibold text-brand-text mb-1.5"
            >
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-brand-border bg-brand-cream/40 pl-10 pr-3.5 py-2.5 text-sm text-brand-text focus:border-brand-bronze focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-brand-text mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-brand-border bg-brand-cream/40 pl-10 pr-3.5 py-2.5 text-sm text-brand-text focus:border-brand-bronze focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover disabled:opacity-60 text-white text-sm font-medium py-3 px-6 transition cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{loading ? "Signing In..." : "Sign In to Admin CMS"}</span>
          </button>

          <p className="text-[11px] text-center text-brand-muted pt-1">
            Configure credentials via <code>ADMIN_USERNAME</code> and{" "}
            <code>ADMIN_PASSWORD</code> in <code>.env.local</code>.
          </p>
        </form>
      </div>
    </div>
  );
}
