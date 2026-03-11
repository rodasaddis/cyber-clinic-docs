import Link from 'next/link';
import { Button, Tag } from '@carbon/react';
import {
  ArrowRight,
  SecurityServices,
  Book,
  Activity,
  Tools,
  GroupResource,
  Education,
  Warning,
  Launch,
  Catalog,
} from '@carbon/icons-react';
import Layout from '@/components/Layout/Layout';

const sections = [
  {
    href: '/getting-started',
    icon: Launch,
    title: 'Getting Started',
    desc: 'Onboarding guide for new clinic members. Environment setup, access credentials, and your first week.',
    tag: 'Start here',
    tagType: 'green',
  },
  {
    href: '/operations',
    icon: Activity,
    title: 'Clinic Operations',
    desc: 'Daily and weekly operational procedures. Morning startup, ticket triage, log review, and reporting.',
    tag: 'Operations',
    tagType: 'blue',
  },
  {
    href: '/security',
    icon: SecurityServices,
    title: 'Security Procedures',
    desc: 'Policies, compliance requirements, and security best practices for clinic workstations and data.',
    tag: 'Policy',
    tagType: 'purple',
  },
  {
    href: '/playbooks',
    icon: Book,
    title: 'IR Playbooks',
    desc: 'Step-by-step incident response playbooks: malware, phishing, ransomware, data breach, and more.',
    tag: 'Critical',
    tagType: 'red',
  },
  {
    href: '/tools',
    icon: Tools,
    title: 'Tools & Resources',
    desc: 'Guides for Wireshark, Nessus, Splunk SIEM, Autopsy forensics, and other clinic tooling.',
    tag: 'Reference',
    tagType: 'teal',
  },
  {
    href: '/team',
    icon: GroupResource,
    title: 'Team Guidelines',
    desc: 'Roles, responsibilities, contact directory, and conduct expectations for all clinic members.',
    tag: 'Team',
    tagType: 'gray',
  },
  {
    href: '/training',
    icon: Education,
    title: 'Training Materials',
    desc: 'Learning modules covering fundamentals, threat analysis, digital forensics, and certifications.',
    tag: 'Learning',
    tagType: 'cyan',
  },
  {
    href: '/glossary',
    icon: Catalog,
    title: 'Glossary',
    desc: 'Definitions for cybersecurity terms, acronyms, and Towson Cyber Clinic specific terminology.',
    tag: 'Reference',
    tagType: 'teal',
  },
];

const stats = [
  { number: '8', label: 'Documentation Sections' },
  { number: '25+', label: 'Procedures & Playbooks' },
  { number: '4', label: 'IR Playbooks' },
  { number: '5', label: 'Tool Guides' },
];

const recentUpdates = [
  { title: 'Phishing Response Playbook v2.1', date: 'Mar 10, 2026', href: '/playbooks/phishing-response' },
  { title: 'Splunk Query Reference Updated', date: 'Mar 7, 2026', href: '/tools/splunk' },
  { title: 'New Team Member Onboarding Guide', date: 'Mar 1, 2026', href: '/getting-started/first-steps' },
  { title: 'Malware Analysis Procedures', date: 'Feb 25, 2026', href: '/playbooks/malware-analysis' },
];

export default function HomePage() {
  return (
    <Layout title="Home" showTOC={false}>
      {/* Hero Section */}
      <div className="hero-section" style={{ margin: '-2rem -2rem 0', borderRadius: '0 0 12px 12px' }}>
        <div className="hero-badge">
          <SecurityServices size={14} />
          Towson University · Cyber Clinic
        </div>
        <h1 className="hero-title">
          Security Operations<br />
          <strong>Documentation Hub</strong>
        </h1>
        <p className="hero-subtitle">
          Your comprehensive reference for clinic operations, incident response playbooks,
          security procedures, and training materials.
        </p>
        <div className="hero-actions">
          <Link href="/getting-started">
            <Button renderIcon={ArrowRight} size="lg">
              Get Started
            </Button>
          </Link>
          <Link href="/playbooks/incident-response">
            <Button kind="tertiary" renderIcon={Warning} size="lg">
              IR Playbook
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="stats-bar" style={{ margin: '0 -2rem', padding: '1.5rem 2rem' }}>
        {stats.map((s) => (
          <div key={s.label} className="stat-item">
            <span className="stat-number">{s.number}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Alert Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.875rem 1.25rem',
          background: 'rgba(212, 160, 23, 0.1)',
          border: '1px solid rgba(212, 160, 23, 0.3)',
          borderRadius: '6px',
          marginTop: '2rem',
          fontSize: '0.875rem',
        }}
      >
        <Warning size={18} style={{ color: 'var(--tu-gold)', flexShrink: 0 }} />
        <span>
          <strong>Security Notice:</strong> All clinic activities must comply with Towson University
          security policies. Report incidents immediately to the Clinic Lead.{' '}
          <Link href="/security/policies" style={{ color: 'var(--tu-gold)' }}>
            Read policies →
          </Link>
        </span>
      </div>

      {/* Section Cards */}
      <div style={{ marginTop: '2.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 400, marginBottom: '1rem' }}>
          Documentation Sections
        </h2>
        <div className="section-grid">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Link key={section.href} href={section.href} className="nav-card">
                <div className="nav-card-icon">
                  <Icon size={24} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <div className="nav-card-title" style={{ margin: 0 }}>{section.title}</div>
                  <Tag type={section.tagType} size="sm">{section.tag}</Tag>
                </div>
                <p className="nav-card-desc">{section.desc}</p>
                <span className="nav-card-link">View documentation →</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Updates + Quick Links */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2.5rem' }}>
        {/* Recent Updates */}
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 400, marginBottom: '1rem' }}>
            Recent Updates
          </h2>
          <div
            style={{
              border: '1px solid var(--cds-border-subtle)',
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            {recentUpdates.map((update, i) => (
              <Link
                key={update.href}
                href={update.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.875rem 1rem',
                  borderBottom: i < recentUpdates.length - 1 ? '1px solid var(--cds-border-subtle)' : 'none',
                  textDecoration: 'none',
                  color: 'var(--cds-text-primary)',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--cds-layer-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
              >
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{update.title}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--cds-text-secondary)', whiteSpace: 'nowrap', marginLeft: '1rem' }}>
                  {update.date}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 400, marginBottom: '1rem' }}>
            Quick Access
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[
              { href: '/playbooks/incident-response', label: 'Incident Response Playbook', urgent: true },
              { href: '/operations/daily-procedures', label: 'Daily Procedures Checklist' },
              { href: '/team/contacts', label: 'Emergency Contacts' },
              { href: '/tools/splunk', label: 'Splunk SIEM Guide' },
              { href: '/glossary', label: 'Security Glossary' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem',
                  border: item.urgent
                    ? '1px solid rgba(212, 160, 23, 0.4)'
                    : '1px solid var(--cds-border-subtle)',
                  borderRadius: '6px',
                  background: item.urgent ? 'rgba(212, 160, 23, 0.05)' : 'var(--cds-layer)',
                  textDecoration: 'none',
                  color: 'var(--cds-text-primary)',
                  fontSize: '0.875rem',
                  fontWeight: item.urgent ? 600 : 400,
                  transition: 'all 0.15s',
                }}
              >
                <span>{item.label}</span>
                <ArrowRight size={16} style={{ color: 'var(--tu-gold)' }} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div
        style={{
          marginTop: '3rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--cds-border-subtle)',
          fontSize: '0.8rem',
          color: 'var(--cds-text-secondary)',
          textAlign: 'center',
        }}
      >
        Towson University Cyber Clinic · Academic Year 2025–2026 ·{' '}
        <Link href="/team/contacts" style={{ color: 'var(--tu-gold)' }}>Contact the team</Link>
      </div>
    </Layout>
  );
}
