import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Checklist } from '@/components/MDX/StepGuide';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'The CIA Triad', id: 'the-cia-triad' },
  { level: 2, text: 'Networking Fundamentals', id: 'networking-fundamentals' },
  { level: 2, text: 'Security Controls', id: 'security-controls' },
  { level: 2, text: 'The SOC Workflow', id: 'the-soc-workflow' },
  { level: 2, text: 'Common Threat Actors', id: 'common-threat-actors' },
  { level: 2, text: 'Module 1 Assessment', id: 'module-1-assessment' },
];

export default function FundamentalsPage() {
  return (
    <Layout
      title="Module 1: Security Fundamentals"
      description="Core cybersecurity concepts, networking basics, and SOC workflow introduction"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="green">Module 1 · Required</Tag>
        <h1 className="page-title">Module 1: Security Fundamentals</h1>
        <p className="page-description">
          Core cybersecurity concepts and principles every clinic member must know.
          Complete this module in your first two weeks. Estimated time: ~3 hours.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: January 15, 2026</span>
          <span className="page-meta-item">· Duration: ~3 hours</span>
          <span className="page-meta-item">· Level: Beginner</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="info" title="Learning Objectives">
          By the end of this module you will be able to: explain the CIA triad, describe
          common attack types, interpret basic network traffic, identify the categories of
          security controls, and describe the daily SOC workflow.
        </Callout>

        <h2 id="the-cia-triad">The CIA Triad</h2>
        <p>
          The CIA triad is the foundation of information security. Every security decision
          should be evaluated against these three properties:
        </p>

        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Definition</th>
              <th>Example Threat</th>
              <th>Example Control</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Confidentiality</strong></td>
              <td>Information is accessible only to authorized parties</td>
              <td>Data breach, eavesdropping</td>
              <td>Encryption, access controls, MFA</td>
            </tr>
            <tr>
              <td><strong>Integrity</strong></td>
              <td>Information is accurate and unmodified by unauthorized parties</td>
              <td>Data tampering, man-in-the-middle</td>
              <td>Hashing, digital signatures, audit logs</td>
            </tr>
            <tr>
              <td><strong>Availability</strong></td>
              <td>Information and systems are accessible when needed</td>
              <td>DDoS, ransomware, hardware failure</td>
              <td>Redundancy, backups, DDoS mitigation</td>
            </tr>
          </tbody>
        </table>

        <Callout type="tip" title="Quick Test">
          For any security scenario, ask yourself: &ldquo;Which property is being threatened?&rdquo;
          A ransomware attack primarily affects Availability (files are locked) but also
          Confidentiality (attacker read your files) and potentially Integrity (files may be modified).
        </Callout>

        <h2 id="networking-fundamentals">Networking Fundamentals</h2>
        <p>
          You cannot defend a network you do not understand. These concepts appear constantly
          in SOC work.
        </p>

        <h3>The OSI Model (Simplified)</h3>
        <table>
          <thead>
            <tr>
              <th>Layer</th>
              <th>Name</th>
              <th>What Happens</th>
              <th>SOC Relevance</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>7</td><td>Application</td><td>HTTP, DNS, SMTP, FTP</td><td>Most attacks target this layer</td></tr>
            <tr><td>4</td><td>Transport</td><td>TCP, UDP — ports</td><td>Port scanning, C2 over unusual ports</td></tr>
            <tr><td>3</td><td>Network</td><td>IP addresses, routing</td><td>IP reputation, geo analysis</td></tr>
            <tr><td>2</td><td>Data Link</td><td>MAC addresses, switches</td><td>ARP spoofing, VLAN attacks</td></tr>
          </tbody>
        </table>

        <h3>Essential Protocols</h3>
        <table>
          <thead>
            <tr>
              <th>Protocol</th>
              <th>Port(s)</th>
              <th>Purpose</th>
              <th>Security Note</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>HTTP</td><td>80</td><td>Web traffic (unencrypted)</td><td>Never send credentials over HTTP</td></tr>
            <tr><td>HTTPS / TLS</td><td>443</td><td>Encrypted web traffic</td><td>Inspect TLS for C2 hiding in HTTPS</td></tr>
            <tr><td>DNS</td><td>53 (UDP/TCP)</td><td>Domain name resolution</td><td>Used for C2, data exfiltration tunneling</td></tr>
            <tr><td>SSH</td><td>22</td><td>Encrypted remote shell</td><td>Common brute force target; watch for unusual logins</td></tr>
            <tr><td>RDP</td><td>3389</td><td>Windows remote desktop</td><td>High-value attack target; should not be internet-exposed</td></tr>
            <tr><td>SMB</td><td>445</td><td>Windows file sharing</td><td>Ransomware propagation vector (EternalBlue)</td></tr>
            <tr><td>SMTP</td><td>25, 587</td><td>Email sending</td><td>Used for phishing; check SPF/DKIM</td></tr>
          </tbody>
        </table>

        <h3>IP Address Quick Reference</h3>
        <CodeBlock language="text" filename="Private IP Ranges (RFC 1918)">
{`10.0.0.0/8        → 10.0.0.0 – 10.255.255.255   (common for enterprise)
172.16.0.0/12     → 172.16.0.0 – 172.31.255.255  (less common)
192.168.0.0/16    → 192.168.0.0 – 192.168.255.255 (home/small network)

127.0.0.1 / ::1   → Loopback (this machine)
169.254.x.x       → Link-local / APIPA (DHCP failure)

Clinic subnet:    10.20.0.0/16`}
        </CodeBlock>

        <h2 id="security-controls">Security Controls</h2>
        <p>
          Security controls are classified by their function. Understanding this taxonomy
          helps when designing defenses or assessing gaps.
        </p>

        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Purpose</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Preventive</strong></td>
              <td>Stop attacks before they succeed</td>
              <td>Firewall, MFA, access control lists, encryption</td>
            </tr>
            <tr>
              <td><strong>Detective</strong></td>
              <td>Identify attacks that are occurring or have occurred</td>
              <td>SIEM, IDS, audit logs, EDR alerts</td>
            </tr>
            <tr>
              <td><strong>Corrective</strong></td>
              <td>Limit damage and restore normal operations</td>
              <td>Backups, patches, incident response, EDR quarantine</td>
            </tr>
            <tr>
              <td><strong>Deterrent</strong></td>
              <td>Discourage attackers</td>
              <td>Warning banners, visible security cameras, legal notices</td>
            </tr>
            <tr>
              <td><strong>Compensating</strong></td>
              <td>Alternative control when primary control is not feasible</td>
              <td>Network monitoring for a system that can&apos;t run AV</td>
            </tr>
          </tbody>
        </table>

        <h2 id="the-soc-workflow">The SOC Workflow</h2>
        <p>
          The SOC operates on a continuous cycle. Understanding this cycle explains why
          every procedure in this documentation exists.
        </p>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0',
          flexWrap: 'wrap',
          margin: '1.5rem 0',
          fontSize: '0.85rem',
        }}>
          {['Collect', '→', 'Detect', '→', 'Triage', '→', 'Investigate', '→', 'Respond', '→', 'Review'].map((item, i) => (
            <span key={i} style={{
              padding: item === '→' ? '0 0.5rem' : '0.5rem 0.875rem',
              background: item === '→' ? 'none' : 'rgba(212,160,23,0.1)',
              border: item === '→' ? 'none' : '1px solid rgba(212,160,23,0.3)',
              borderRadius: item === '→' ? 0 : '20px',
              color: item === '→' ? 'var(--cds-text-secondary)' : 'var(--tu-gold)',
              fontWeight: item === '→' ? 400 : 600,
              margin: '0.25rem 0',
            }}>
              {item}
            </span>
          ))}
        </div>

        <ol>
          <li><strong>Collect</strong> — Logs, packets, endpoint telemetry flow into the SIEM</li>
          <li><strong>Detect</strong> — Rules and ML models generate alerts when anomalies occur</li>
          <li><strong>Triage</strong> — Analysts review alerts to determine true vs false positives</li>
          <li><strong>Investigate</strong> — True positives are investigated to determine scope and impact</li>
          <li><strong>Respond</strong> — Containment, eradication, and recovery per the playbooks</li>
          <li><strong>Review</strong> — Post-incident, update detection rules and document lessons learned</li>
        </ol>

        <h2 id="common-threat-actors">Common Threat Actors</h2>
        <table>
          <thead>
            <tr>
              <th>Actor Type</th>
              <th>Motivation</th>
              <th>Sophistication</th>
              <th>Typical TTPs</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cybercriminals</td>
              <td>Financial gain</td>
              <td>Low to High</td>
              <td>Ransomware, phishing, credential theft</td>
            </tr>
            <tr>
              <td>Nation-state APTs</td>
              <td>Espionage, disruption</td>
              <td>Very High</td>
              <td>Spear phishing, zero-days, supply chain</td>
            </tr>
            <tr>
              <td>Hacktivists</td>
              <td>Political/social</td>
              <td>Low to Medium</td>
              <td>DDoS, defacement, data leaks</td>
            </tr>
            <tr>
              <td>Insider threats</td>
              <td>Financial, revenge, accident</td>
              <td>Variable</td>
              <td>Privilege abuse, data theft, sabotage</td>
            </tr>
            <tr>
              <td>Script kiddies</td>
              <td>Curiosity, recognition</td>
              <td>Low</td>
              <td>Public exploits, port scanning, defacement</td>
            </tr>
          </tbody>
        </table>

        <h2 id="module-1-assessment">Module 1 Assessment</h2>
        <p>
          After completing this module, review the following questions with your mentor.
          You should be able to answer all of them before marking Module 1 complete.
        </p>

        <ol>
          <li>A user reports they cannot access a file they had access to yesterday. Which property of the CIA triad is affected?</li>
          <li>An attacker uses a MITM attack to alter data in transit. Which CIA property is primarily violated?</li>
          <li>What port does HTTPS use? What about SMB? Why does that matter to a SOC analyst?</li>
          <li>Explain the difference between a preventive and a detective control. Give one example of each.</li>
          <li>A SIEM generates 200 alerts. You have 4 hours. Walk through how you would prioritize.</li>
          <li>What makes an insider threat particularly difficult to detect?</li>
        </ol>

        <Checklist
          title="Module 1 Completion Checklist"
          items={[
            'Read all sections of this module',
            'Reviewed the CIA triad quiz questions with mentor',
            'Can identify private vs public IP addresses',
            'Know the five most common protocols and their ports',
            'Can distinguish preventive vs detective controls',
            'Understand the 6-step SOC workflow',
            'Answered all 6 module assessment questions with mentor',
            'Updated Jira training ticket as complete',
            'Notified Training Lead in #training Slack channel',
          ]}
        />
      </div>
    </Layout>
  );
}
