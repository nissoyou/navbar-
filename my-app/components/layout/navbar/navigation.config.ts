/**
 * navigation.config.ts
 *
 * Single source of truth for the navbar's link structure.
 * This file has NO "use client" directive and imports nothing from React,
 * so it is safe to import from Server Components, Client Components,
 * middleware, or even a future sitemap generator — it's just data.
 *
 * To reuse this navbar in a new project, this is usually the ONLY file
 * you need to edit.
 */

export interface NavLinkItem {
  /** Text shown to the user */
  label: string;
  /** Internal route (App Router path) or external URL */
  href: string;
  /** Set true for links that point off-site (adds target/rel automatically) */
  external?: boolean;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const SITE_CONFIG = {
  name: "Acme",
  /** Route the logo/wordmark links back to */
  homeHref: "/",
};