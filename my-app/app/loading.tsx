/**
 * app/loading.tsx — Loading UI (shown while a page is being fetched/rendered)
 *
 * Next.js displays this automatically while the route's content is loading.
 * It's a Server Component — keep it simple (no spinners that need state).
 */
export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <p className="text-base font-medium">Loading…</p>
    </div>
  );
}
