import { useState } from 'react';
import { CopyButton } from '@carbon/react';
import { Terminal } from '@carbon/icons-react';

export default function CodeBlock({ children, language = '', filename = '', showLineNumbers = false }) {
  const [copied, setCopied] = useState(false);
  const code = typeof children === 'string' ? children : children?.props?.children || '';

  function handleCopy() {
    navigator.clipboard.writeText(code.trim()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const lines = code.trim().split('\n');

  return (
    <div
      style={{
        background: '#1e2124',
        borderRadius: '6px',
        overflow: 'hidden',
        margin: '1rem 0',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* Header bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.5rem 1rem',
          background: 'rgba(0,0,0,0.3)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Terminal size={14} style={{ color: 'rgba(255,255,255,0.4)' }} />
          {filename && (
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace' }}>
              {filename}
            </span>
          )}
          {language && !filename && (
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {language}
            </span>
          )}
        </div>
        <button
          onClick={handleCopy}
          aria-label="Copy code"
          style={{
            background: copied ? 'rgba(22,163,74,0.2)' : 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: copied ? '#4ade80' : 'rgba(255,255,255,0.6)',
            fontSize: '0.7rem',
            padding: '0.25rem 0.6rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.15s',
            fontFamily: 'inherit',
          }}
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>

      {/* Code content */}
      <div style={{ overflow: 'auto' }}>
        <pre style={{ margin: 0, padding: 0 }}>
          <code
            style={{
              display: 'block',
              padding: '1rem 1.25rem',
              fontSize: '0.875rem',
              lineHeight: 1.6,
              fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
              color: '#e6edf3',
            }}
          >
            {showLineNumbers ? (
              lines.map((line, i) => (
                <span key={i} style={{ display: 'flex' }}>
                  <span
                    style={{
                      minWidth: '2rem',
                      marginRight: '1.5rem',
                      color: 'rgba(255,255,255,0.25)',
                      userSelect: 'none',
                      textAlign: 'right',
                      fontSize: '0.8rem',
                    }}
                  >
                    {i + 1}
                  </span>
                  <span>{line}</span>
                </span>
              ))
            ) : (
              code.trim()
            )}
          </code>
        </pre>
      </div>
    </div>
  );
}
