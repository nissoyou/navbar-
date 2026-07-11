/**
 * lib/utils.ts
 *
 * Minimal, dependency-free class-name combiner.
 * Filters out falsy values (false, undefined, null, "") so you can write
 * conditional Tailwind classes without pulling in clsx + tailwind-merge.
 *
 * If your project already uses clsx/tailwind-merge, feel free to swap
 * this implementation out — every component in this blueprint only
 * depends on the `cn` export, not this specific implementation.
 */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}