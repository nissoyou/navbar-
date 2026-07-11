/**
 * NavbarShell.tsx
 *
 * This demonstrates the "pass Server Components as children into a Client
 * Component" pattern recommended by the Next.js docs. Navbar.tsx (a Server
 * Component) renders <Logo />, <DesktopNav /> and <MobileNav /> and passes
 * the *already-rendered* result in as `children`. NavbarShell only needs
 * client interactivity for ONE thing — detecting scroll position to toggle
 * a background/shadow — so that's the only reason this file has "use client".
 *
 * Crucially, wrapping children like this does NOT force Logo/DesktopNav to
 * become Client Components. React Server Components can be passed as props
 * to Client Components and still render on the server.
 */
"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NavbarShellProps {
  children: ReactNode;
}

const SCROLL_THRESHOLD = 8;

export default function NavbarShell({ children }: NavbarShellProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useLayoutEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    }

    // Run once on mount in case the page loads already scrolled
    // (e.g. anchor-link navigation or a refresh mid-page).
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-16 border-b transition-colors duration-200",
        isScrolled
          ? "border-border bg-surface/80 backdrop-blur-md"
          : "border-transparent bg-surface",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {children}
      </nav>
    </header>
  );
}
