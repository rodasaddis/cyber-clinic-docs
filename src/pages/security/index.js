import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Security Framework', id: 'security-framework' },
  { level: 2, text: 'Core Principles', id: 'core-principles' },
  { level: 2, text: 'Compliance Requirements', id: 'compliance-requirements' },
  { level: 2, text: 'Reporting Security Issues', id: 'reporting-security-issues' },
];

export default function SecurityIndex() {
  return (
    <Layout
      title="Security Procedures"
      description="Security policies, compliance requirements, and best practices"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="purple">Policy</Tag>
        <h1 className="page-title">Security Procedures</h1>
        <p className="page-description">
          Security policies, compliance requirements, and best practices governing all
          Towson Cyber Clinic operations and member conduct.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: February 20, 2026</span>
          <span className="page-meta-item">· All members must read</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="danger" title="Mandatory Reading">
          All clinic members are required to read and acknowledge the security policies
          before beginning any clinic work. Ignorance of policy is not an acceptable
          defense for a policy violation.
        </Callout>

        <h2 id="security-framework">Security Framework</h2>
        <p>
          The Towson Cyber Clinic security framework is aligned with the{' '}
          <strong>NIST Cybersecurity Framework (CSF) 2.0</strong> and{' '}
          <strong>NIST SP 800-61 Incident Response Guide</strong>. All procedures
          map to one of the five core functions:
        </p>

        <table>
          <thead>
            <tr>
              <th>Function</th>
              <th>Description</th>
              <th>Clinic Activities</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Identify</strong></td>
              <td>Asset management, risk assessment</td>
              <td>Asset inventory, vulnerability scanning</td>
            </tr>
            <tr>
              <td><strong>Protect</strong></td>
              <td>Access control, data security, training</td>
              <td>Endpoint hardening, MFA, security awareness</td>
            </tr>
            <tr>
              <td><strong>Detect</strong></td>
              <td>Continuous monitoring, anomaly detection</td>
              <td>SIEM monitoring, alert triage, threat hunting</td>
            </tr>
            <tr>
              <td><strong>Respond</strong></td>
              <td>Incident response, communications</td>
              <td>IR playbooks, escalation procedures</td>
            </tr>
            <tr>
              <td><strong>Recover</strong></td>
              <td>Recovery planning, improvements</td>
              <td>Post-incident review, lessons learned</td>
            </tr>
          </tbody>
        </table>

        <h2 id="core-principles">Core Principles</h2>
        <p>
          Every decision made in the clinic should be consistent with these principles:
        </p>

        <ul>
          <li><strong>Least Privilege</strong> — request only the access needed for your current task. Request removal when the task is complete.</li>
          <li><strong>Need to Know</strong> — only access client data relevant to your assigned work.</li>
          <li><strong>Defense in Depth</strong> — assume any single control can fail. Layer multiple controls.</li>
          <li><strong>Document Everything</strong> — if it is not documented, it did not happen. This applies to both security events and remediation actions.</li>
          <li><strong>Assume Breach</strong> — design responses assuming an attacker may already have access. Do not rely solely on perimeter controls.</li>
          <li><strong>Integrity First</strong> — preserve evidence before attempting remediation. Never overwrite or modify potential evidence.</li>
        </ul>

        <h2 id="compliance-requirements">Compliance Requirements</h2>
        <p>
          Depending on the client and data involved, clinic operations may fall under
          one or more regulatory frameworks:
        </p>

        <table>
          <thead>
            <tr>
              <th>Framework</th>
              <th>Applicability</th>
              <th>Key Requirements</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>FERPA</td>
              <td>Any TU student/faculty data</td>
              <td>Data access controls, breach notification within 72h</td>
            </tr>
            <tr>
              <td>HIPAA</td>
              <td>Healthcare client engagements</td>
              <td>PHI protection, minimum necessary standard, BAA required</td>
            </tr>
            <tr>
              <td>PCI-DSS</td>
              <td>Clients handling card data</td>
              <td>Network segmentation, encryption, quarterly scans</td>
            </tr>
            <tr>
              <td>TU Acceptable Use Policy</td>
              <td>All members, all activities</td>
              <td>Authorized use only, no personal use of clinic resources</td>
            </tr>
          </tbody>
        </table>

        <h2 id="reporting-security-issues">Reporting Security Issues</h2>
        <p>
          Security issues affecting the clinic itself (not client systems) must be reported
          immediately through the following channels:
        </p>

        <ol>
          <li><strong>Immediate threat</strong> (active attack, malware on clinic system): Call Clinic Lead immediately, then submit a P1 ticket</li>
          <li><strong>Policy violation</strong> (accidental or observed): Submit a ticket with <em>type=policy-violation</em>, notify lead within 1 hour</li>
          <li><strong>Suspected vulnerability</strong> in clinic infrastructure: Submit a P3 ticket, do not attempt to exploit</li>
          <li><strong>Ethical concern</strong>: Contact the Faculty Advisor directly (bypassing lead if needed)</li>
        </ol>

        <Callout type="info" title="No Retaliation Policy">
          Good-faith security reports are always welcomed. There is zero tolerance for
          retaliation against anyone who reports a security concern. If you witness
          retaliation, contact the faculty advisor immediately.
        </Callout>

        <div className="quick-ref-grid" style={{ marginTop: '2rem' }}>
          {[
            { title: 'Policies', desc: 'AUP, data handling, access control policies', href: '/security/policies' },
            { title: 'Best Practices', desc: 'Hardening guides, secure configuration standards', href: '/security/best-practices' },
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
