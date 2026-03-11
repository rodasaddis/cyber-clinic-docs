import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Tag } from '@carbon/react';
import { Warning, Virus, Email, DataLoss } from '@carbon/icons-react';

const playbooks = [
  {
    href: '/playbooks/incident-response',
    icon: Warning,
    title: 'Incident Response',
    desc: 'General-purpose IR playbook covering detection, containment, eradication, and recovery.',
    tag: 'Critical',
    tagType: 'red',
    severity: 'P1–P2',
  },
  {
    href: '/playbooks/malware-analysis',
    icon: Virus,
    title: 'Malware Analysis',
    desc: 'Procedures for safely analyzing malware samples, extracting IOCs, and documenting findings.',
    tag: 'Technical',
    tagType: 'purple',
    severity: 'P2–P3',
  },
  {
    href: '/playbooks/phishing-response',
    icon: Email,
    title: 'Phishing Response',
    desc: 'End-to-end phishing incident response: identification, header analysis, and remediation.',
    tag: 'Common',
    tagType: 'blue',
    severity: 'P2–P3',
  },
];

const headings = [
  { level: 2, text: 'When to Use a Playbook', id: 'when-to-use-a-playbook' },
  { level: 2, text: 'General IR Process', id: 'general-ir-process' },
  { level: 2, text: 'Escalation Path', id: 'escalation-path' },
];

export default function PlaybooksIndex() {
  return (
    <Layout
      title="IR Playbooks"
      description="Incident response playbooks for common security events"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="red">Critical</Tag>
        <h1 className="page-title">Incident Response Playbooks</h1>
        <p className="page-description">
          Step-by-step playbooks for responding to security incidents. Know these before
          you need them — incidents are not the time to read documentation for the first time.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 10, 2026</span>
          <span className="page-meta-item">· Based on NIST SP 800-61 Rev. 2</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="danger" title="Active Incident?">
          If you are responding to an active P1 incident right now:{' '}
          <strong>call the Clinic Lead immediately</strong>, then open the{' '}
          <Link href="/playbooks/incident-response">Incident Response Playbook</Link>.
          Do not spend time reading this overview page.
        </Callout>

        <h2 id="when-to-use-a-playbook">When to Use a Playbook</h2>
        <p>
          Playbooks are triggered by confirmed or strongly suspected security incidents.
          Use the general IR playbook for any P1/P2 event. Use the specific playbooks
          when the incident type is clearly identified.
        </p>

        <table>
          <thead>
            <tr>
              <th>Trigger</th>
              <th>Playbook</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Unknown/novel incident, active breach, ransomware</td>
              <td><Link href="/playbooks/incident-response">Incident Response</Link></td>
            </tr>
            <tr>
              <td>Malware detected on endpoint (EDR alert)</td>
              <td><Link href="/playbooks/malware-analysis">Malware Analysis</Link></td>
            </tr>
            <tr>
              <td>Suspected phishing email or user clicked a link</td>
              <td><Link href="/playbooks/phishing-response">Phishing Response</Link></td>
            </tr>
          </tbody>
        </table>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '2rem 0' }}>
          {playbooks.map((pb) => {
            const Icon = pb.icon;
            return (
              <Link
                key={pb.href}
                href={pb.href}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  padding: '1.25rem',
                  border: '1px solid var(--cds-border-subtle)',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  color: 'var(--cds-text-primary)',
                  background: 'var(--cds-layer)',
                  transition: 'border-color 0.15s',
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: '8px',
                  background: 'rgba(212,160,23,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={24} style={{ color: 'var(--tu-gold)' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontWeight: 600, fontSize: '1rem' }}>{pb.title}</span>
                    <Tag type={pb.tagType} size="sm">{pb.tag}</Tag>
                    <Tag type="gray" size="sm">Severity: {pb.severity}</Tag>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--cds-text-secondary)' }}>{pb.desc}</p>
                </div>
                <span style={{ color: 'var(--tu-gold)', fontSize: '0.875rem', whiteSpace: 'nowrap', marginTop: '0.125rem' }}>
                  Open →
                </span>
              </Link>
            );
          })}
        </div>

        <h2 id="general-ir-process">General IR Process</h2>
        <p>All incident response follows the NIST 4-phase lifecycle:</p>

        <ol>
          <li>
            <strong>Preparation</strong> — Know your tools, playbooks, and escalation contacts
            before an incident occurs. Run tabletop exercises quarterly.
          </li>
          <li>
            <strong>Detection &amp; Analysis</strong> — Confirm the incident, assess scope and severity,
            collect initial evidence. Assign severity per the severity matrix.
          </li>
          <li>
            <strong>Containment, Eradication &amp; Recovery</strong> — Isolate affected systems,
            remove the threat, restore from clean backups, and return to normal operations.
          </li>
          <li>
            <strong>Post-Incident Activity</strong> — Write the incident report, conduct lessons-learned,
            update playbooks and detection rules based on findings.
          </li>
        </ol>

        <h2 id="escalation-path">Escalation Path</h2>
        <table>
          <thead>
            <tr>
              <th>Severity</th>
              <th>Who to Contact</th>
              <th>How</th>
              <th>Timeframe</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong style={{ color: '#da1e28' }}>P1 Critical</strong></td>
              <td>Clinic Lead + Faculty Advisor</td>
              <td>Phone call immediately</td>
              <td>Within 15 minutes of detection</td>
            </tr>
            <tr>
              <td><strong style={{ color: '#ff832b' }}>P2 High</strong></td>
              <td>Clinic Lead</td>
              <td>Slack + phone if no response</td>
              <td>Within 1 hour of detection</td>
            </tr>
            <tr>
              <td><strong style={{ color: '#f1c21b' }}>P3 Medium</strong></td>
              <td>SOC Lead</td>
              <td>Slack #soc-alerts</td>
              <td>Within 4 hours of detection</td>
            </tr>
            <tr>
              <td><strong style={{ color: '#0f62fe' }}>P4 Low</strong></td>
              <td>Weekly report</td>
              <td>Jira ticket + weekly summary</td>
              <td>Next weekly report</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
