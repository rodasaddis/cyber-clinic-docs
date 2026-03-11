import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Tag } from '@carbon/react';

const modules = [
  {
    href: '/training/fundamentals',
    number: 1,
    title: 'Security Fundamentals',
    desc: 'Core cybersecurity concepts, network basics, the CIA triad, and an introduction to the SOC workflow.',
    tag: 'Required',
    tagType: 'green',
    duration: '~3 hours',
    level: 'Beginner',
  },
  {
    href: '/training/threat-analysis',
    number: 2,
    title: 'Threat Analysis',
    desc: 'MITRE ATT&CK framework, threat intelligence, log analysis, Splunk queries, and alert triage methodology.',
    tag: 'Required',
    tagType: 'blue',
    duration: '~4 hours',
    level: 'Intermediate',
  },
  {
    href: '/training/forensics',
    number: 3,
    title: 'Digital Forensics',
    desc: 'Evidence handling, chain of custody, Autopsy deep-dive, memory analysis with Volatility, and forensic reporting.',
    tag: 'Advanced',
    tagType: 'purple',
    duration: '~5 hours',
    level: 'Advanced',
  },
];

const headings = [
  { level: 2, text: 'Training Program Overview', id: 'training-program-overview' },
  { level: 2, text: 'Learning Modules', id: 'learning-modules' },
  { level: 2, text: 'Certifications & External Resources', id: 'certifications--external-resources' },
  { level: 2, text: 'Tracking Your Progress', id: 'tracking-your-progress' },
];

export default function TrainingIndex() {
  return (
    <Layout
      title="Training Materials"
      description="Learning modules covering security fundamentals, threat analysis, and digital forensics"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="cyan">Learning</Tag>
        <h1 className="page-title">Training Materials</h1>
        <p className="page-description">
          Structured learning modules for clinic members at all levels. Modules 1 and 2
          are required for all analysts. Module 3 is required for Forensics Lead candidates.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: January 15, 2026</span>
          <span className="page-meta-item">· Training Lead owned</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="info" title="Completion Tracking">
          Mark modules complete in Jira. Your training board is at:
          Jira → Projects → Cyber-Clinic-Training → Your Name.
          The Training Lead reviews completion at the start of each month.
        </Callout>

        <h2 id="training-program-overview">Training Program Overview</h2>
        <p>
          The clinic training program is designed to build progressively from fundamental
          concepts to advanced hands-on skills. All new members must complete Module 1
          within their first two weeks.
        </p>

        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>Required Modules</th>
              <th>Recommended</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>New Member</td>
              <td>Module 1 (within 2 weeks)</td>
              <td>Module 2</td>
            </tr>
            <tr>
              <td>Analyst</td>
              <td>Modules 1 & 2</td>
              <td>Module 3, external CTFs</td>
            </tr>
            <tr>
              <td>Senior Analyst</td>
              <td>Modules 1, 2 & 3</td>
              <td>CompTIA Security+, CySA+</td>
            </tr>
            <tr>
              <td>Forensics Lead candidate</td>
              <td>All 3 modules</td>
              <td>GCFE, GCFA certification path</td>
            </tr>
          </tbody>
        </table>

        <h2 id="learning-modules">Learning Modules</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '1.5rem 0' }}>
          {modules.map((mod) => (
            <Link
              key={mod.href}
              href={mod.href}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.25rem',
                padding: '1.25rem',
                border: '1px solid var(--cds-border-subtle)',
                borderRadius: '8px',
                textDecoration: 'none',
                color: 'var(--cds-text-primary)',
                background: 'var(--cds-layer)',
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'rgba(212,160,23,0.1)',
                border: '2px solid var(--tu-gold)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.1rem', fontWeight: 700, color: 'var(--tu-gold)',
                flexShrink: 0,
              }}>
                {mod.number}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '1rem' }}>Module {mod.number}: {mod.title}</span>
                  <Tag type={mod.tagType} size="sm">{mod.tag}</Tag>
                </div>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.875rem', color: 'var(--cds-text-secondary)' }}>
                  {mod.desc}
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.8rem', color: 'var(--cds-text-helper)' }}>
                  <span>Duration: {mod.duration}</span>
                  <span>Level: {mod.level}</span>
                </div>
              </div>
              <span style={{ color: 'var(--tu-gold)', fontSize: '0.875rem', whiteSpace: 'nowrap' }}>
                Start →
              </span>
            </Link>
          ))}
        </div>

        <h2 id="certifications--external-resources">Certifications &amp; External Resources</h2>
        <p>
          The clinic supports members pursuing relevant certifications. Talk to the Training Lead
          about access to study materials and exam vouchers (limited availability).
        </p>

        <table>
          <thead>
            <tr>
              <th>Certification</th>
              <th>Relevance</th>
              <th>Recommended For</th>
              <th>Free Resources</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>CompTIA Security+</td>
              <td>Security fundamentals, widely recognized</td>
              <td>All analysts</td>
              <td>Professor Messer, ExamCompass</td>
            </tr>
            <tr>
              <td>CompTIA CySA+</td>
              <td>SOC analyst skills, threat analysis</td>
              <td>Senior Analysts</td>
              <td>CompTIA study guide</td>
            </tr>
            <tr>
              <td>CEH (EC-Council)</td>
              <td>Ethical hacking techniques</td>
              <td>Analysts interested in pen testing</td>
              <td>Cybrary, TryHackMe</td>
            </tr>
            <tr>
              <td>GCFE/GCFA (GIAC)</td>
              <td>Digital forensics expertise</td>
              <td>Forensics Lead candidates</td>
              <td>GIAC practice exams</td>
            </tr>
            <tr>
              <td>Blue Team Labs Online</td>
              <td>Practical SOC skill development</td>
              <td>All analysts</td>
              <td>Free tier available</td>
            </tr>
          </tbody>
        </table>

        <h3>Free Learning Platforms</h3>
        <ul>
          <li><strong>TryHackMe</strong> — guided, browser-based security learning paths</li>
          <li><strong>Hack The Box Academy</strong> — structured courses with hands-on labs</li>
          <li><strong>Blue Team Labs Online</strong> — SOC-focused defensive scenarios</li>
          <li><strong>SANS Cyber Aces</strong> — free foundational security courses from SANS</li>
          <li><strong>CISA Free Cybersecurity Services</strong> — government-provided training resources</li>
          <li><strong>Cybrary</strong> — free and paid courses for all levels</li>
        </ul>

        <h2 id="tracking-your-progress">Tracking Your Progress</h2>
        <p>
          Training completion is tracked in Jira. When you finish a module:
        </p>
        <ol>
          <li>Open your training ticket in Jira (Training Lead creates these at semester start)</li>
          <li>Add a comment with: completion date, module, and a brief summary of what you learned</li>
          <li>Move the ticket subtask to <em>Done</em></li>
          <li>Notify the Training Lead in Slack #training</li>
        </ol>
        <p>
          The Training Lead publishes a completion leaderboard in #training at the end of
          each month — not for competition, but to recognize progress and identify who
          might need additional support.
        </p>
      </div>
    </Layout>
  );
}
