import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search } from '@carbon/icons-react';

// Static search index - loaded from navigation
const SEARCH_DATA = [
  { title: 'Home', description: 'Overview of the Towson University Cyber Clinic', href: '/', section: 'home' },
  { title: 'Getting Started', description: 'Introduction to the Cyber Clinic and how to get started', href: '/getting-started', section: 'getting-started' },
  { title: 'Environment Setup', description: 'Setting up your workstation, tools, and access credentials', href: '/getting-started/setup', section: 'getting-started' },
  { title: 'First Steps', description: 'Your first week in the clinic: orientation and key tasks', href: '/getting-started/first-steps', section: 'getting-started' },
  { title: 'Clinic Operations Overview', description: 'Daily operations, workflows, and standard procedures', href: '/operations', section: 'operations' },
  { title: 'Daily Procedures', description: 'Morning startup, ticket triage, log review, and EOD tasks', href: '/operations/daily-procedures', section: 'operations' },
  { title: 'Weekly Tasks', description: 'Weekly reporting, vulnerability scans, and maintenance windows', href: '/operations/weekly-tasks', section: 'operations' },
  { title: 'Security Procedures', description: 'Security policies and compliance requirements', href: '/security', section: 'security' },
  { title: 'Security Policies', description: 'Acceptable use, data handling, and access control policies', href: '/security/policies', section: 'security' },
  { title: 'Security Best Practices', description: 'Hardening guides, secure configuration, and hygiene tips', href: '/security/best-practices', section: 'security' },
  { title: 'Incident Response Playbooks', description: 'Index of all IR playbooks and decision trees', href: '/playbooks', section: 'playbooks' },
  { title: 'Incident Response', description: 'Full IR lifecycle: detect, contain, eradicate, recover, review', href: '/playbooks/incident-response', section: 'playbooks' },
  { title: 'Malware Analysis', description: 'Static and dynamic malware analysis procedures', href: '/playbooks/malware-analysis', section: 'playbooks' },
  { title: 'Phishing Response', description: 'Investigating and responding to phishing attacks', href: '/playbooks/phishing-response', section: 'playbooks' },
  { title: 'Tools & Resources', description: 'Overview of tools used in the Cyber Clinic', href: '/tools', section: 'tools' },
  { title: 'Wireshark', description: 'Network packet capture and analysis with Wireshark', href: '/tools/wireshark', section: 'tools' },
  { title: 'Nessus', description: 'Vulnerability scanning with Tenable Nessus', href: '/tools/nessus', section: 'tools' },
  { title: 'Splunk SIEM', description: 'Log aggregation, queries, and alerting in Splunk', href: '/tools/splunk', section: 'tools' },
  { title: 'Autopsy Forensics', description: 'Digital forensics investigations using Autopsy', href: '/tools/autopsy', section: 'tools' },
  { title: 'Team Guidelines', description: 'Roles, responsibilities, and team conduct expectations', href: '/team', section: 'team' },
  { title: 'Roles & Responsibilities', description: 'Analyst, lead, and coordinator role definitions', href: '/team/roles', section: 'team' },
  { title: 'Contact Directory', description: 'Team member contact information and escalation paths', href: '/team/contacts', section: 'team' },
  { title: 'Training Materials', description: 'Learning modules and certifications for clinic members', href: '/training', section: 'training' },
  { title: 'Module 1: Fundamentals', description: 'Core cybersecurity concepts and frameworks', href: '/training/fundamentals', section: 'training' },
  { title: 'Module 2: Threat Analysis', description: 'Threat intelligence, hunting, and analysis techniques', href: '/training/threat-analysis', section: 'training' },
  { title: 'Module 3: Forensics', description: 'Digital forensics and incident evidence collection', href: '/training/forensics', section: 'training' },
  { title: 'Glossary', description: 'Definitions of cybersecurity terms and acronyms', href: '/glossary', section: 'glossary' },
  { title: 'FAQ', description: 'Frequently asked questions about the Cyber Clinic', href: '/faq', section: 'faq' },
];

const sectionLabels = {
  'getting-started': 'Getting Started',
  operations: 'Operations',
  security: 'Security',
  playbooks: 'Playbooks',
  tools: 'Tools',
  team: 'Team',
  training: 'Training',
  glossary: 'Reference',
  faq: 'Reference',
  home: 'Home',
};

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setResults([]);
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const filtered = SEARCH_DATA.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q)
    ).slice(0, 8);
    setResults(filtered);
    setSelectedIndex(0);
  }, [query]);

  function handleKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      window.location.href = results[selectedIndex].href;
      onClose();
    } else if (e.key === 'Escape') {
      onClose();
    }
  }

  if (!open) return null;

  return (
    <div
      className="search-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation"
    >
      <div className="search-panel">
        {/* Search Input */}
        <div className="search-input-wrapper">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Search size={20} style={{ color: 'var(--cds-text-secondary)', flexShrink: 0 }} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search documentation..."
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                outline: 'none',
                fontSize: '1rem',
                color: 'var(--cds-text-primary)',
                fontFamily: 'inherit',
              }}
              aria-label="Search query"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--cds-text-secondary)',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  padding: '0 0.25rem',
                }}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="search-results" role="listbox">
          {query && results.length === 0 && (
            <div className="search-empty">
              No results found for &ldquo;<strong>{query}</strong>&rdquo;
            </div>
          )}

          {!query && (
            <div style={{ padding: '1rem' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--cds-text-secondary)', margin: '0 0 0.75rem' }}>
                Quick links
              </p>
              {['/playbooks/incident-response', '/operations/daily-procedures', '/tools', '/glossary'].map((href) => {
                const item = SEARCH_DATA.find((d) => d.href === href);
                if (!item) return null;
                return (
                  <Link
                    key={href}
                    href={href}
                    className="search-result-item"
                    onClick={onClose}
                  >
                    <div className="search-result-section">{sectionLabels[item.section]}</div>
                    <div className="search-result-title">{item.title}</div>
                    <div className="search-result-desc">{item.description}</div>
                  </Link>
                );
              })}
            </div>
          )}

          {results.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={`search-result-item ${i === selectedIndex ? 'selected' : ''}`}
              onClick={onClose}
              role="option"
              aria-selected={i === selectedIndex}
              style={i === selectedIndex ? { background: 'var(--cds-layer-hover)' } : {}}
            >
              <div className="search-result-section">{sectionLabels[item.section]}</div>
              <div className="search-result-title">{item.title}</div>
              <div className="search-result-desc">{item.description}</div>
            </Link>
          ))}
        </div>

        {/* Keyboard hints */}
        <div className="search-hint">
          <span><kbd>↑↓</kbd> Navigate</span>
          <span><kbd>Enter</kbd> Open</span>
          <span><kbd>Esc</kbd> Close</span>
        </div>
      </div>
    </div>
  );
}
