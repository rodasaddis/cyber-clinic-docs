import Link from 'next/link';
import { Button, Tag } from '@carbon/react';
import { ArrowRight, Launch, Document, UserFollow } from '@carbon/icons-react';
import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';

const headings = [
  { level: 2, text: 'Welcome to the Cyber Clinic', id: 'welcome-to-the-cyber-clinic' },
  { level: 2, text: 'Mission & Scope', id: 'mission--scope' },
  { level: 2, text: 'Onboarding Path', id: 'onboarding-path' },
  { level: 2, text: 'Key Expectations', id: 'key-expectations' },
  { level: 2, text: 'Next Steps', id: 'next-steps' },
];

export default function GettingStartedIndex() {
  return (
    <Layout
      title="Getting Started"
      description="Onboarding guide for new Towson Cyber Clinic members"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="green">Start Here</Tag>
        <h1 className="page-title">Getting Started</h1>
        <p className="page-description">
          Welcome to the Towson University Cyber Clinic. This section guides new members
          through onboarding, environment setup, and your first operational tasks.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 1, 2026</span>
          <span className="page-meta-item">· Read time: ~10 min</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="info" title="New Member?">
          Complete this section in order before moving to any other documentation.
          Start with <strong>Environment Setup</strong>, then <strong>First Steps</strong>.
        </Callout>

        <h2 id="welcome-to-the-cyber-clinic">Welcome to the Cyber Clinic</h2>
        <p>
          The Towson University Cyber Clinic is a hands-on, student-operated security
          operations center (SOC) that provides real-world cybersecurity experience.
          Members work on live threat detection, incident response, vulnerability
          assessments, and security consulting projects for partner organizations.
        </p>
        <p>
          This documentation hub is your single source of truth for all clinic procedures,
          playbooks, tool guides, and team information. Bookmark it — you&apos;ll reference it
          constantly during your time here.
        </p>

        <h2 id="mission--scope">Mission &amp; Scope</h2>
        <p>
          The clinic operates with the following core objectives:
        </p>
        <ul>
          <li><strong>Education</strong> — provide students with applied security skills beyond the classroom</li>
          <li><strong>Service</strong> — deliver professional-grade security services to TU and community partners</li>
          <li><strong>Research</strong> — investigate emerging threats and contribute to the security community</li>
          <li><strong>Compliance</strong> — maintain operations in accordance with TU policies and relevant regulations</li>
        </ul>

        <Callout type="warning" title="Scope Boundaries">
          Clinic activities are limited to <strong>authorized systems only</strong>. Never
          perform security testing on systems outside the defined scope of an engagement.
          Unauthorized access is illegal and will result in immediate removal from the clinic.
        </Callout>

        <h2 id="onboarding-path">Onboarding Path</h2>
        <p>Follow this path in order to complete your onboarding:</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', margin: '1.5rem 0' }}>
          {[
            { step: 1, title: 'Sign the NDA & Acceptable Use Policy', href: '/security/policies', done: false },
            { step: 2, title: 'Set up your clinic workstation', href: '/getting-started/setup', done: false },
            { step: 3, title: 'Request access to clinic systems', href: '/getting-started/setup#access-requests', done: false },
            { step: 4, title: 'Complete the orientation module', href: '/training/fundamentals', done: false },
            { step: 5, title: 'Shadow a senior analyst for one week', href: '/getting-started/first-steps', done: false },
            { step: 6, title: 'Complete your first independent ticket', href: '/operations/daily-procedures', done: false },
          ].map((item) => (
            <Link
              key={item.step}
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.875rem 1rem',
                border: '1px solid var(--cds-border-subtle)',
                borderRadius: '6px',
                textDecoration: 'none',
                color: 'var(--cds-text-primary)',
                background: 'var(--cds-layer)',
                transition: 'border-color 0.15s',
              }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: 'rgba(212,160,23,0.15)',
                border: '2px solid var(--tu-gold)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8rem', fontWeight: 700, color: 'var(--tu-gold)', flexShrink: 0
              }}>
                {item.step}
              </div>
              <span style={{ flex: 1, fontWeight: 500 }}>{item.title}</span>
              <ArrowRight size={16} style={{ color: 'var(--tu-gold)' }} />
            </Link>
          ))}
        </div>

        <h2 id="key-expectations">Key Expectations</h2>
        <ul>
          <li><strong>Attendance</strong> — Clinic shifts must be honored. Notify your lead 24h in advance for absences.</li>
          <li><strong>Confidentiality</strong> — All client data and incident details are strictly confidential.</li>
          <li><strong>Documentation</strong> — Every action taken on a live system or incident must be documented.</li>
          <li><strong>Escalation</strong> — When in doubt, escalate. Never sit on a potential incident.</li>
          <li><strong>Professionalism</strong> — Clinic members represent Towson University at all times.</li>
        </ul>

        <h2 id="next-steps">Next Steps</h2>
        <div className="quick-ref-grid">
          {[
            { title: 'Environment Setup', desc: 'Configure your workstation and get system access', href: '/getting-started/setup', icon: '⚙️' },
            { title: 'First Steps', desc: 'What to do in your first week on the job', href: '/getting-started/first-steps', icon: '🚀' },
            { title: 'Daily Procedures', desc: 'Learn the daily operational workflow', href: '/operations/daily-procedures', icon: '📋' },
          ].map((card) => (
            <Link key={card.href} href={card.href} style={{ textDecoration: 'none' }}>
              <div className="quick-ref-card">
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{card.icon}</div>
                <div className="quick-ref-card-title">{card.title}</div>
                <div className="quick-ref-card-desc">{card.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
