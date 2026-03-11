import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import { Tag } from '@carbon/react';

const tools = [
  {
    href: '/tools/wireshark',
    title: 'Wireshark',
    desc: 'Packet capture and network protocol analysis. Used for traffic inspection, incident investigation, and malware C2 analysis.',
    tag: 'Network',
    tagType: 'blue',
    version: '4.x',
    license: 'Free (GPL)',
  },
  {
    href: '/tools/nessus',
    title: 'Nessus Professional',
    desc: 'Vulnerability scanning platform. Used for weekly asset scans, compliance checks, and identifying missing patches.',
    tag: 'Vuln Scanning',
    tagType: 'purple',
    version: '10.x',
    license: 'Licensed',
  },
  {
    href: '/tools/splunk',
    title: 'Splunk SIEM',
    desc: 'Security information and event management platform. Central alerting, log analysis, threat hunting, and dashboards.',
    tag: 'SIEM',
    tagType: 'red',
    version: 'Enterprise 9.x',
    license: 'Licensed',
  },
  {
    href: '/tools/autopsy',
    title: 'Autopsy',
    desc: 'Digital forensics platform built on The Sleuth Kit. Used for disk image analysis, evidence review, and file carving.',
    tag: 'Forensics',
    tagType: 'teal',
    version: '4.21+',
    license: 'Free',
  },
];

const headings = [
  { level: 2, text: 'Tool Access', id: 'tool-access' },
  { level: 2, text: 'Tool Overview', id: 'tool-overview' },
  { level: 2, text: 'Additional Resources', id: 'additional-resources' },
];

export default function ToolsIndex() {
  return (
    <Layout
      title="Tools & Resources"
      description="Guides for Wireshark, Nessus, Splunk, Autopsy, and other clinic tools"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="teal">Reference</Tag>
        <h1 className="page-title">Tools &amp; Resources</h1>
        <p className="page-description">
          Documentation and quick-reference guides for the security tools used in the
          Towson Cyber Clinic SOC. License keys and credentials are in Bitwarden.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 7, 2026</span>
        </div>
      </div>

      <div className="mdx-content">
        <h2 id="tool-access">Tool Access</h2>
        <p>
          All tool credentials are stored in the clinic Bitwarden vault.
          If you do not have Bitwarden vault access, request it via a Jira ticket
          assigned to the SOC Lead. Licensed tools (Nessus, Splunk) must only be
          used on clinic-approved hardware.
        </p>

        <h2 id="tool-overview">Tool Overview</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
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
                transition: 'border-color 0.15s',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.375rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{tool.title}</span>
                  <Tag type={tool.tagType} size="sm">{tool.tag}</Tag>
                  {tool.license === 'Licensed' && (
                    <Tag type="red" size="sm">Licensed</Tag>
                  )}
                </div>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.875rem', color: 'var(--cds-text-secondary)' }}>
                  {tool.desc}
                </p>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--cds-text-helper)' }}>
                  <span>Version: {tool.version}</span>
                  <span>License: {tool.license}</span>
                </div>
              </div>
              <span style={{ color: 'var(--tu-gold)', fontSize: '0.875rem', whiteSpace: 'nowrap' }}>
                View guide →
              </span>
            </Link>
          ))}
        </div>

        <h2 id="additional-resources">Additional Resources</h2>
        <p>External resources used frequently by clinic analysts:</p>

        <table>
          <thead>
            <tr>
              <th>Resource</th>
              <th>URL</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>VirusTotal</td>
              <td><code>virustotal.com</code></td>
              <td>Hash and URL reputation lookup</td>
            </tr>
            <tr>
              <td>URLScan.io</td>
              <td><code>urlscan.io</code></td>
              <td>Safe URL scanning and screenshot</td>
            </tr>
            <tr>
              <td>Shodan</td>
              <td><code>shodan.io</code></td>
              <td>Internet device search and exposure analysis</td>
            </tr>
            <tr>
              <td>MITRE ATT&amp;CK</td>
              <td><code>attack.mitre.org</code></td>
              <td>Adversary tactics and techniques reference</td>
            </tr>
            <tr>
              <td>CISA Advisories</td>
              <td><code>cisa.gov/news-events/cybersecurity-advisories</code></td>
              <td>Current threat advisories and patches</td>
            </tr>
            <tr>
              <td>NVD / CVE</td>
              <td><code>nvd.nist.gov</code></td>
              <td>Vulnerability database and CVSS scores</td>
            </tr>
            <tr>
              <td>Any.run</td>
              <td><code>any.run</code></td>
              <td>Interactive malware sandbox (public results)</td>
            </tr>
            <tr>
              <td>MXToolbox</td>
              <td><code>mxtoolbox.com</code></td>
              <td>Email header analysis, DNS lookup, blacklist check</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
