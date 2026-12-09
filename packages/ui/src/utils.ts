/** Joins class names, skipping empty values. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Is this link the current page? Exact match, or a parent section (`/docs` is current
 * on `/docs/intro`). The home link `/` only matches exactly.
 */
export function isCurrent(href: string, current: string): boolean {
  const path = href.split(/[?#]/)[0];
  if (path === "/") return current === "/";
  return current === path || current.startsWith(path + "/");
}

export type NavLink = { href: string; label: string };
