/**
 * DesktopNav.tsx
 *
 * A Server Component that composes Client Components (NavLink).
 * This is a key Next.js pattern: a parent doesn't need "use client" just
 * because one of its children does. The server renders the <ul> structure
 * and static markup; only the individual NavLink anchors hydrate.
 *
 * Hidden below the `md` breakpoint — MobileNav takes over at that point.
 */
import NavLink from "./NavLink";
import type { NavLinkItem } from "./navigation.config";

interface DesktopNavProps {
  links: NavLinkItem[];
}

export default function DesktopNav({ links }: DesktopNavProps) {
  return (
    <ul className="hidden items-center gap-1 md:flex" role="list">
      {links.map((link) => (
        <li key={link.href}>
          <NavLink link={link} />
        </li>
      ))}
    </ul>
  );
}