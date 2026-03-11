import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Team Structure', id: 'team-structure' },
  { level: 2, text: 'Code of Conduct', id: 'code-of-conduct' },
  { level: 2, text: 'Joining & Leaving', id: 'joining--leaving' },
];

export default function TeamIndex() {
  return (
    <Layout
      title="Team Guidelines"
      description="Team structure, roles, conduct expectations, and contact directory"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="gray">Team</Tag>
        <h1 className="page-title">Team Guidelines</h1>
        <p className="page-description">
          Team structure, roles, conduct expectations, and the contact directory
          for the Towson Cyber Clinic.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: September 1, 2025</span>
          <span className="page-meta-item">· AY 2025–2026</span>
        </div>
      </div>

      <div className="mdx-content">
        <h2 id="team-structure">Team Structure</h2>
        <p>
          The Towson Cyber Clinic is organized into a structured team with clear
          roles and reporting lines. The hierarchy exists to ensure accountability
          and clear escalation paths — not bureaucracy.
        </p>

        <div style={{
          padding: '1.5rem',
          border: '1px solid var(--cds-border-subtle)',
          borderRadius: '8px',
          background: 'var(--cds-layer)',
          margin: '1.5rem 0',
          fontFamily: 'monospace',
          fontSize: '0.875rem',
          lineHeight: 2,
        }}>
          <div>🎓 Faculty Advisor (Dr. [Name])</div>
          <div style={{ paddingLeft: '2rem' }}>└── 🏥 Clinic Lead</div>
          <div style={{ paddingLeft: '4rem' }}>├── 🛡️ SOC Lead</div>
          <div style={{ paddingLeft: '6rem' }}>├── 🔬 Senior Analysts (2–3)</div>
          <div style={{ paddingLeft: '8rem' }}>└── 📊 Analysts (4–8)</div>
          <div style={{ paddingLeft: '4rem' }}>├── 🔍 Forensics Lead</div>
          <div style={{ paddingLeft: '4rem' }}>└── 📚 Training Lead</div>
        </div>

        <h2 id="code-of-conduct">Code of Conduct</h2>
        <p>
          The clinic is a professional environment. All members are expected to conduct
          themselves as they would in a professional security role.
        </p>

        <h3>Non-Negotiable Standards</h3>
        <ul>
          <li><strong>Confidentiality</strong> — client and clinic information never leaves authorized channels</li>
          <li><strong>Integrity</strong> — never falsify documentation, reports, or ticket entries</li>
          <li><strong>Accountability</strong> — own your mistakes; report problems before they escalate</li>
          <li><strong>Respect</strong> — all members are treated with equal professional respect regardless of seniority</li>
          <li><strong>Continuous learning</strong> — proactively expand your skills; help others learn</li>
        </ul>

        <h3>Attendance Policy</h3>
        <ul>
          <li>Assigned shifts must be honored — notify your lead at least 24 hours in advance for planned absences</li>
          <li>More than 2 unexcused absences per semester results in a conduct review</li>
          <li>Shift swaps are encouraged — post in #schedule, get confirmation from both parties and the lead</li>
          <li>Remote participation is allowed with lead approval when a physical presence is not required</li>
        </ul>

        <Callout type="warning" title="Conflicts">
          Interpersonal conflicts are addressed first between the parties involved,
          then escalated to the Clinic Lead if unresolved within 48 hours.
          Serious conduct violations (harassment, intimidation, policy abuse) are
          reported directly to the Faculty Advisor and TU Student Affairs.
        </Callout>

        <h2 id="joining--leaving">Joining &amp; Leaving</h2>

        <h3>New Member Process</h3>
        <ol>
          <li>Apply via the TU Cyber Clinic application (open at start of each semester)</li>
          <li>Complete a brief technical interview with the Clinic Lead</li>
          <li>Sign NDA and Acceptable Use Policy</li>
          <li>Complete Environment Setup guide</li>
          <li>Complete the First Steps guide and Module 1 training</li>
          <li>Begin shadowing a senior analyst</li>
        </ol>

        <h3>Offboarding</h3>
        <p>
          When leaving the clinic (graduation, withdrawal, or removal), the following
          must be completed within 48 hours:
        </p>
        <ul>
          <li>All open tickets assigned to you must be transferred to another analyst</li>
          <li>Submit a knowledge transfer document for any processes you uniquely managed</li>
          <li>Access to all clinic systems is revoked (SOC Lead handles this)</li>
          <li>Return any clinic-issued equipment or access badges</li>
          <li>NDA obligations continue indefinitely after leaving</li>
        </ul>

        <div className="quick-ref-grid" style={{ marginTop: '2rem' }}>
          {[
            { title: 'Roles & Responsibilities', desc: 'Detailed description of each team role', href: '/team/roles' },
            { title: 'Contact Directory', desc: 'Emergency contacts and team directory', href: '/team/contacts' },
          ].map((card) => (
            <Link key={card.href} href={card.href} style={{ textDecoration: 'none' }}>
              <div className="quick-ref-card">
                <div className="quick-ref-card-title">{card.title}</div>
                <div className="quick-ref-card-desc">{card.desc}</div>
                <div style={{ color: 'var(--tu-gold)', fontSize: '0.8rem', marginTop: '0.5rem' }}>Read more →</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
