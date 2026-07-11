/**
 * app/not-found.tsx — 404 Page (shown when a route doesn't exist)
 *
 * Next.js renders this when:
 *  - A user visits a URL with no matching page.tsx
 *  - You call `notFound()` from next/navigation in server code
 */
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center text-foreground">
      <h1 className="text-3xl font-semibold sm:text-4xl">Page not found</h1>
      <p className="mt-4 max-w-xl text-sm text-slate-600 dark:text-slate-400">
        The page you’re looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
      >
        Back to home
      </Link>
    </div>
  );
}
