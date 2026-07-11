/**
 * app/layout.tsx — Root Layout (wraps every page)
 *
 * In the Next.js App Router, this file is the outer shell of your site.
 * It runs once and wraps ALL routes — think of it as the "frame" around
 * every page (navbar, footer, fonts, global CSS, etc.).
 *
 * This is a Server Component by default (no "use client"), which means
 * it renders on the server and sends HTML to the browser.
 */
import type { Metadata } from "next";
import Navbar from "@/components/layout/navbar/Navbar";
import "./globals.css";

/** SEO & browser tab info — exported metadata is picked up automatically by Next.js */
export const metadata: Metadata = {
  title: "Acme — Next.js Starter",
  description:
    "A production-ready Next.js starter with TypeScript, Tailwind CSS, and accessible navigation.",
};

export default function RootLayout({
  children,
}: {
  /** `children` is whatever page component is currently being rendered (e.g. page.tsx) */
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {/* Navbar appears on every page because it lives in the root layout */}
        <Navbar />
        {/* Each route's content is injected here as `children` */}
        <main>{children}</main>
      </body>
    </html>
  );
}
