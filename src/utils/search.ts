import type { ToolWithCategory } from '@/types';

/** True if a tool matches the query across name, domain, notes, and category. */
export function toolMatchesQuery(tool: ToolWithCategory, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const haystack = [tool.title, tool.url, tool.notes ?? '', tool.description ?? '', tool.category?.name ?? '']
    .join(' ')
    .toLowerCase();

  return haystack.includes(q);
}

export function filterTools(tools: ToolWithCategory[], query: string): ToolWithCategory[] {
  if (!query.trim()) return tools;
  return tools.filter((tool) => toolMatchesQuery(tool, query));
}

export interface HighlightSegment {
  text: string;
  matched: boolean;
}

/** Splits text into segments so the UI can render matched portions distinctly. */
export function splitForHighlight(text: string, query: string): HighlightSegment[] {
  const q = query.trim();
  if (!q) return [{ text, matched: false }];

  const lowerText = text.toLowerCase();
  const lowerQuery = q.toLowerCase();
  const segments: HighlightSegment[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    const matchIndex = lowerText.indexOf(lowerQuery, cursor);
    if (matchIndex === -1) {
      segments.push({ text: text.slice(cursor), matched: false });
      break;
    }
    if (matchIndex > cursor) {
      segments.push({ text: text.slice(cursor, matchIndex), matched: false });
    }
    segments.push({ text: text.slice(matchIndex, matchIndex + q.length), matched: true });
    cursor = matchIndex + q.length;
  }

  return segments;
}
