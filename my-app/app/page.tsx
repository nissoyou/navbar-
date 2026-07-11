/**
 * app/page.tsx — Home Page (route: "/")
 *
 * Files named `page.tsx` inside the `app/` folder become routes automatically.
 * This one maps to the root URL `/`.
 *
 * This is a Server Component: no "use client" means zero extra JavaScript
 * for interactivity — only the <Link> components need client hydration.
 */
import Link from "next/link";

/** Static content array — defined outside the component so it's not recreated on every render */
const features = [
  {
    title: "Server-first page rendering",
    description:
      "Use the App Router and server components for fast, SEO-friendly pages with minimal client-side JavaScript.",
  },
  {
    title: "Accessible navigation",
    description:
      "A responsive navigation system with keyboard support, focus management, and mobile menu state isolation.",
  },
  {
    title: "Type-safe architecture",
    description:
      "Fully typed TypeScript code across routes, components, and configuration for confident refactoring.",
  },
  {
    title: "Tailwind-powered styling",
    description:
      "Composable utility-based styles with a clean global theme and modern responsive layout patterns.",
  },
];

export default function Home() {
  return (
    /* Use a <div> here — layout.tsx already wraps pages in a single <main> */
    <div className="min-h-screen bg-background px-6 py-10 text-foreground sm:px-8 lg:px-12">
      <section className="mx-auto flex max-w-6xl flex-col gap-10 lg:gap-16">
        <div className="rounded-[2rem] border border-border bg-surface p-10 shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)] dark:border-slate-800 dark:bg-slate-950">
          <div className="max-w-3xl space-y-6">
            <p className="inline-flex rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-200">
              Next.js · TypeScript · Tailwind CSS
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              A production-ready Next.js starter optimized for performance.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              This starter app follows current Next.js App Router best
              practices, with a clean component structure, responsive
              navigation, and minimal client bundle weight.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="#features"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                Explore features
              </Link>
              <Link
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Next.js docs
              </Link>
            </div>
          </div>
        </div>

        <section id="features" className="grid gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-[1.75rem] border border-border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-950"
            >
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
                {feature.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {feature.description}
              </p>
            </article>
          ))}
        </section>
      </section>
    </div>
  );
}
