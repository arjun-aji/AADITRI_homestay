import Link from "next/link";
import { Home } from "lucide-react";
import { BackButton } from "@/components/BackButton";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-brand-cream flex flex-col items-center justify-center p-6 text-center">
      <p className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-bronze">
        404 • PAGE NOT FOUND
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl font-medium text-brand-text mt-2">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-sm text-brand-muted max-w-md">
        The page or package you&apos;re looking for may have moved or been
        updated in the CMS.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <BackButton fallbackHref="/" label="Back" variant="light" />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover text-white text-xs font-medium px-5 py-2 transition"
        >
          <Home className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Go to Home</span>
        </Link>
      </div>
    </main>
  );
}
