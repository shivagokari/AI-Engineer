import type { ReactNode } from 'react';

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={`${keyPrefix}-b-${idx}`}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={`${keyPrefix}-c-${idx}`} className="inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

/**
 * Renders lightweight markdown (**bold**, `inline code`, and ```fenced blocks```)
 * cleanly without exposing raw markdown punctuation.
 */
export function RichText({ text }: { text: string }) {
  const segments = text.split(/(```[\s\S]*?```)/g);
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.startsWith('```') && seg.endsWith('```') && seg.length >= 6) {
          const inner = seg.slice(3, -3).replace(/^[a-zA-Z]+\r?\n/, '').trim();
          return (
            <pre key={`blk-${idx}`} className="code-block" style={{ margin: '8px 0', fontSize: '0.82rem' }}>
              <code>{inner}</code>
            </pre>
          );
        }
        return <span key={`txt-${idx}`}>{renderInline(seg, `seg-${idx}`)}</span>;
      })}
    </>
  );
}
