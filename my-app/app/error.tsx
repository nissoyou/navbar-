/**
 * app/error.tsx — Error Boundary (catches runtime errors in this route segment)
 *
 * MUST be a Client Component ("use client") because it uses useEffect and
 * an onClick handler. Next.js automatically wraps your page in this component
 * when something throws during rendering.
 *
 * Props provided by Next.js:
 *  - error: the Error object that was thrown
 *  - reset: function to retry rendering the failed segment
 */
"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  // Log the error to the browser console for debugging (visible in DevTools)
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center text-foreground">
      <h1 className="text-3xl font-semibold sm:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-xl text-sm text-slate-600 dark:text-slate-400">
        An unexpected error occurred. Please try refreshing the page or come
        back later.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
      >
        Try again
      </button>
    </div>
  );
}
