/**
 * MobileNav.tsx
 *
 * A Client Component by necessity: it owns open/closed state, listens for
 * keyboard events, and manipulates document.body — none of that exists on
 * the server. It's scoped to exactly the part of the UI that needs it.
 *
 * FIX: the panel is now rendered through a React Portal directly into
 * document.body via createPortal. Previously it relied on `position: fixed`
 * while nested inside the header. If any ancestor (a sticky/animated
 * <header>, a wrapper with backdrop-blur + transform, etc.) has
 * `transform`, `filter`, `perspective`, or `will-change: transform`, that
 * ancestor becomes a new containing block for `fixed` elements — so the
 * panel stops positioning relative to the viewport and can end up clipped,
 * zero-height, or hidden behind other content. Portaling to <body> removes
 * that dependency entirely, so the menu will render correctly no matter
 * what the header does with CSS.
 *
 * Accessibility behavior implemented here:
 *  - Toggle button exposes aria-expanded + aria-controls so screen readers
 *    know what it operates on and whether it's currently open.
 *  - The panel uses role="dialog" + aria-modal="true" so it reads as a
 *    modal overlay, not just more page content.
 *  - Escape closes the panel and returns focus to the toggle button.
 *  - Focus is moved into the panel on open (first link) and back to the
 *    trigger on close — this is the "focus management" half of a modal;
 *    a full focus trap loops Tab at the panel's edges (implemented below
 *    via onKeyDown against the first/last focusable elements).
 *  - Body scroll is locked while the panel is open so background content
 *    can't be scrolled behind the overlay.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import NavLink from "./NavLink";
import type { NavLinkItem } from "./navigation.config";

interface MobileNavProps {
  links: NavLinkItem[];
}

const PANEL_ID = "mobile-nav-panel";

function Menu(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  );
}

function X(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

export default function MobileNav({ links }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Portals need a browser document, which doesn't exist during SSR.
  // Mount is flipped on the client after first render, so the very first
  // client render matches the server render (no hydration mismatch), and
  // the portal target is only touched once we know `document` is safe.
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const toggleMenu = () => {
    setIsOpen((previous) => !previous);
    // Re-focus after the click has already registered — unlike doing this
    // in onTouchStart, this doesn't risk swallowing the synthetic click
    // event on iOS Safari.
    triggerRef.current?.focus();
  };

  // Lock body scroll while the panel is open, and restore on unmount /
  // close so navigating away or toggling never leaves scroll stuck.
  useEffect(() => {
    if (!isOpen) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.paddingRight = originalBodyPaddingRight;
    };
  }, [isOpen]);

  // Move focus into the panel when it opens.
  useEffect(() => {
    if (isOpen) {
      firstLinkRef.current?.focus();
    }
  }, [isOpen]);

  // Escape-to-close, attached globally only while open.
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Simple focus trap: if Tab/Shift+Tab would move focus outside the
  // panel's focusable elements, wrap it back around instead.
  function handlePanelKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !panelRef.current) return;

    const focusable = panelRef.current.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    if (focusable.length === 0) return;

    const first = focusable[0]!;
    const last = focusable[focusable.length - 1]!;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const panel = isOpen && (
    <>
      {/* Backdrop — clicking it closes the panel, same as Escape */}
      <div
        className="fixed inset-0 top-16 z-40 bg-foreground/30 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none"
        aria-hidden="true"
        onClick={close}
      />

      <div
        id={PANEL_ID}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        onKeyDown={handlePanelKeyDown}
        className="fixed inset-x-0 top-16 z-50 origin-top border-b border-border bg-surface p-4 shadow-lg transition-all duration-200 ease-out motion-reduce:transition-none"
      >
        <ul className="flex flex-col gap-1" role="list">
          {links.map((link, index) => (
            <li key={link.href}>
              <NavLink
                ref={index === 0 ? firstLinkRef : undefined}
                link={link}
                onNavigate={close}
                className="block w-full py-3 text-base"
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  return (
    <div className="relative z-[60] md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={toggleMenu}
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        aria-label={isOpen ? "Close main menu" : "Open main menu"}
        className="relative z-[60] flex h-10 w-10 items-center justify-center rounded-md text-foreground outline-none transition-colors touch-manipulation hover:bg-muted/10 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <Menu className="h-6 w-6" aria-hidden="true" />
        )}
      </button>

      {mounted && panel ? createPortal(panel, document.body) : null}
    </div>
  );
}