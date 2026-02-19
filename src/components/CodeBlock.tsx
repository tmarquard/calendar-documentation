import { useState } from 'react';

export default function CodeBlock({ code, language = 'json' }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={{ position: 'relative', marginTop: 8 }}>
      <div style={{
        background: '#0f172a',
        borderRadius: 6,
        padding: '12px 16px',
        overflowX: 'auto',
        fontSize: 13,
        lineHeight: 1.6,
      }}>
        <div style={{ color: '#94a3b8', fontSize: 11, marginBottom: 6, fontFamily: 'monospace' }}>
          {language}
        </div>
        <pre style={{ margin: 0, color: '#e2e8f0', fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace", whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          <Highlight code={code} language={language} />
        </pre>
      </div>
      <button
        onClick={handleCopy}
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          background: copied ? '#16a34a' : '#334155',
          color: '#e2e8f0',
          border: 'none',
          borderRadius: 4,
          padding: '3px 10px',
          fontSize: 11,
          cursor: 'pointer',
          transition: 'background 0.2s',
        }}
      >
        {copied ? 'Copied!' : 'Copy'}
      </button>
    </div>
  );
}

function Highlight({ code, language }: { code: string; language: string }) {
  if (language !== 'json') {
    return <span style={{ color: '#e2e8f0' }}>{code}</span>;
  }
  // Simple JSON syntax highlighting
  const tokens = code.split(/("(?:[^"\\]|\\.)*")/g);
  return (
    <>
      {tokens.map((token, i) => {
        if (i % 2 === 1) {
          // It's a quoted string — check if it's a key (followed by :)
          const isKey = tokens[i + 1]?.trimStart().startsWith(':');
          return <span key={i} style={{ color: isKey ? '#93c5fd' : '#86efac' }}>{token}</span>;
        }
        // Non-string — highlight booleans, numbers, null
        const parts = token.split(/\b(true|false|null|-?\d+(?:\.\d+)?)\b/g);
        return (
          <span key={i}>
            {parts.map((p, j) => {
              if (p === 'true' || p === 'false') return <span key={j} style={{ color: '#f97316' }}>{p}</span>;
              if (p === 'null') return <span key={j} style={{ color: '#94a3b8' }}>{p}</span>;
              if (/^-?\d+(?:\.\d+)?$/.test(p)) return <span key={j} style={{ color: '#fbbf24' }}>{p}</span>;
              return <span key={j} style={{ color: '#cbd5e1' }}>{p}</span>;
            })}
          </span>
        );
      })}
    </>
  );
}
