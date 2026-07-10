/**
 * Client-side URL metadata resolution.
 *
 * Browsers block cross-origin fetches of arbitrary sites' HTML (CORS), so we
 * can't reliably scrape <title> tags for any URL the user pastes. Instead we
 * do the best-effort thing a production app actually ships: parse the
 * hostname, derive a readable name from it, and resolve a favicon through a
 * public favicon service that isn't subject to CORS for <img> tags.
 */

const FALLBACK_TLDS = new Set(['com', 'net', 'org', 'io', 'co', 'ai', 'app', 'dev', 'new', 'sh']);

/** Normalizes user input into a URL, prepending https:// if no scheme was given. */
export function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function isValidUrl(raw: string): boolean {
  if (!raw.trim()) return false;
  try {
    const url = new URL(normalizeUrl(raw));
    return Boolean(url.hostname && url.hostname.includes('.'));
  } catch {
    return false;
  }
}

/** Turns "www.cursor.com" -> "cursor.com", "app.bolt.new" -> "bolt.new" (best-effort). */
export function getDomain(raw: string): string | null {
  try {
    const url = new URL(normalizeUrl(raw));
    return url.hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

/** "cursor.com" -> "Cursor", "github.com" -> "Github", "bolt.new" -> "Bolt" */
export function guessNameFromDomain(domain: string): string {
  const withoutTld = domain.split('.').slice(0, -1).join('.') || domain;
  const primary = withoutTld.split('.').pop() ?? withoutTld;
  const words = primary.split(/[-_]/).filter(Boolean);
  return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

/** Resolves a crisp favicon via Google's public favicon service (no CORS issues on <img>). */
export function getFaviconUrl(domain: string, size: 32 | 64 | 128 = 64): string {
  return `https://www.google.com/s2/favicons?sz=${size}&domain=${encodeURIComponent(domain)}`;
}

export interface ResolvedUrlMetadata {
  url: string;
  domain: string;
  title: string;
  favicon: string;
}

/** Best-effort metadata resolution from a raw pasted URL — pure, synchronous, no network. */
export function resolveUrlMetadata(raw: string): ResolvedUrlMetadata | null {
  const normalized = normalizeUrl(raw);
  const domain = getDomain(normalized);
  if (!domain) return null;

  return {
    url: normalized,
    domain,
    title: guessNameFromDomain(domain),
    favicon: getFaviconUrl(domain),
  };
}

/** True if the string looks like a bare domain fragment worth attempting to resolve. */
export function looksLikeUrlAttempt(raw: string): boolean {
  const trimmed = raw.trim();
  if (trimmed.length < 3) return false;
  const hasDot = trimmed.includes('.');
  const lastSegment = trimmed.split('.').pop()?.toLowerCase() ?? '';
  return hasDot && (FALLBACK_TLDS.has(lastSegment) || lastSegment.length >= 2);
}
