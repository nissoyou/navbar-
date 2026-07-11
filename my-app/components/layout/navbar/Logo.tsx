/**
 * Logo.tsx
 *
 * Deliberately a Server Component (no "use client" directive).
 * It renders static markup only — there's no state, no event handlers,
 * no browser API access — so it costs zero JavaScript in the client bundle.
 * Swap the <span> for a <Image> logo mark if your project has one.
 */
import Link from "next/link";
import { SITE_CONFIG } from "./navigation.config";

export default function Logo() {
  return (
    <Link
      href={SITE_CONFIG.homeHref}
      className="flex items-center gap-2 rounded-md text-lg font-bold tracking-tight text-foreground outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
      aria-label={`${SITE_CONFIG.name} — Go to homepage`}
    >
      <span
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-sm font-bold text-background"
        aria-hidden="true"
      >
        {SITE_CONFIG.name.charAt(0)}
      </span>
      <span>{SITE_CONFIG.name}</span>
    </Link>
  );
}
