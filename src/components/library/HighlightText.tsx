import { splitForHighlight } from '@utils/search';

interface HighlightTextProps {
  text: string;
  query: string;
  className?: string;
}

export default function HighlightText({ text, query, className }: HighlightTextProps) {
  const segments = splitForHighlight(text, query);

  return (
    <span className={className}>
      {segments.map((segment, i) =>
        segment.matched ? (
          <mark
            key={i}
            className="rounded-[3px] bg-accent/30 text-text-primary [text-decoration:none]"
          >
            {segment.text}
          </mark>
        ) : (
          <span key={i}>{segment.text}</span>
        )
      )}
    </span>
  );
}
