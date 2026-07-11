/**
 * NavLink.tsx
 *
 * This is the smallest possible Client Component boundary.
 * It MUST be a Client Component because usePathname() reads browser
 * navigation state that only exists once the app is running on the client.
 *
 * Keeping the boundary this small (rather than marking the whole Navbar
 * "use client") means only this tiny file ships extra JS for hydration —
 * the Logo, layout wrapper, and link data all stay server-rendered.
 */
"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavLinkItem } from "./navigation.config";

interface NavLinkProps {
  link: NavLinkItem;
  /** Called on click — used by MobileNav to close the panel after navigation */
  onNavigate?: () => void;
  className?: string;
}

// forwardRef lets a parent (e.g. MobileNav) grab a real DOM node reference
// to the underlying <a> — used to move keyboard focus into the panel when
// it opens, without resorting to unsafe ref casts.
const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(function NavLink(
  { link, onNavigate, className },
  ref,
) {
  const pathname = usePathname();

  // Treat "/" as an exact match only; treat nested routes (e.g. /blog/post-1)
  // as "active" when their parent link (/blog) is highlighted.
  const isActive =
    link.href === "/"
      ? pathname === "/"
      : pathname === link.href || pathname.startsWith(`${link.href}/`);

  const sharedProps = link.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link
      href={link.href}
      ref={ref}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      aria-label={
        link.external ? `${link.label} (opens in a new tab)` : undefined
      }
      className={cn(
        "rounded-md px-3 py-2 text-sm font-medium outline-none transition-colors",
        "focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
        isActive ? "text-foreground" : "text-muted hover:text-foreground",
        className,
      )}
      {...sharedProps}
    >
      {link.label}
    </Link>
  );
});

export default NavLink;
