import { useState } from 'react';
import { CheckmarkFilled, CircleDash } from '@carbon/icons-react';

export function StepGuide({ title, children }) {
  return (
    <div className="step-guide">
      {title && (
        <div className="step-guide-title">
          <CircleDash size={20} style={{ color: 'var(--tu-gold)' }} />
          {title}
        </div>
      )}
      <div className="step-list">{children}</div>
    </div>
  );
}

export function Step({ number, title, children }) {
  const [completed, setCompleted] = useState(false);

  return (
    <div className={`step-item ${completed ? 'completed' : ''}`}>
      <button
        className="step-number"
        onClick={() => setCompleted((p) => !p)}
        aria-label={completed ? 'Mark as incomplete' : 'Mark as complete'}
        title={completed ? 'Mark as incomplete' : 'Mark as complete'}
        style={{
          cursor: 'pointer',
          background: completed ? 'var(--cds-support-success)' : 'var(--cds-layer-02)',
          border: completed
            ? '2px solid var(--cds-support-success)'
            : '2px solid var(--cds-border-strong)',
          color: completed ? 'white' : 'var(--cds-text-primary)',
        }}
      >
        {completed ? <CheckmarkFilled size={16} /> : number}
      </button>
      <div className="step-content">
        <div className="step-title">{title}</div>
        <div className="step-description">{children}</div>
      </div>
    </div>
  );
}

export function Checklist({ title, items }) {
  const [checked, setChecked] = useState({});

  function toggle(i) {
    setChecked((prev) => ({ ...prev, [i]: !prev[i] }));
  }

  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div style={{ margin: '1.5rem 0' }}>
      {title && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.75rem',
          }}
        >
          <strong style={{ fontSize: '1rem' }}>{title}</strong>
          <span style={{ fontSize: '0.8rem', color: 'var(--cds-text-secondary)' }}>
            {completedCount}/{items.length} completed
          </span>
        </div>
      )}

      {/* Progress bar */}
      <div
        style={{
          height: '4px',
          background: 'var(--cds-layer-02)',
          borderRadius: '2px',
          marginBottom: '0.75rem',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(completedCount / items.length) * 100}%`,
            background: 'var(--cds-support-success)',
            borderRadius: '2px',
            transition: 'width 0.3s ease',
          }}
        />
      </div>

      <ul className="checklist">
        {items.map((item, i) => (
          <li
            key={i}
            className={`checklist-item ${checked[i] ? 'checked' : ''}`}
          >
            <input
              type="checkbox"
              id={`check-${i}`}
              checked={!!checked[i]}
              onChange={() => toggle(i)}
              aria-label={item}
            />
            <label className="checklist-label" htmlFor={`check-${i}`}>
              {item}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
