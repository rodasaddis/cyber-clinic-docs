import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { StepGuide, Step, Checklist } from '@/components/MDX/StepGuide';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Prerequisites', id: 'prerequisites' },
  { level: 2, text: 'Workstation Configuration', id: 'workstation-configuration' },
  { level: 2, text: 'Access Requests', id: 'access-requests' },
  { level: 2, text: 'VPN Setup', id: 'vpn-setup' },
  { level: 2, text: 'Required Tools Installation', id: 'required-tools-installation' },
  { level: 2, text: 'Verification Checklist', id: 'verification-checklist' },
];

export default function SetupPage() {
  return (
    <Layout
      title="Environment Setup"
      description="Configure your workstation, install required tools, and request system access"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="blue">Setup</Tag>
        <h1 className="page-title">Environment Setup</h1>
        <p className="page-description">
          Complete this guide before your first shift. Estimated time: 2–3 hours.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: Feb 15, 2026</span>
          <span className="page-meta-item">· Est. time: 2–3 hours</span>
          <span className="page-meta-item">· Difficulty: Beginner</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="warning" title="Do This First">
          You must have a signed NDA and Acceptable Use Policy on file before requesting
          system access. Contact your clinic lead if you haven&apos;t signed these yet.
        </Callout>

        <h2 id="prerequisites">Prerequisites</h2>
        <p>Before starting, ensure you have the following:</p>
        <ul>
          <li>Towson University NetID and student email account</li>
          <li>Clinic lead approval (email confirmation required)</li>
          <li>Signed NDA and Acceptable Use Policy</li>
          <li>Physical access badge for the clinic lab (issued at orientation)</li>
          <li>A laptop or workstation meeting minimum specs below</li>
        </ul>

        <table>
          <thead>
            <tr>
              <th>Component</th>
              <th>Minimum</th>
              <th>Recommended</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>CPU</td><td>4-core, 2.4 GHz</td><td>8-core, 3.0 GHz+</td></tr>
            <tr><td>RAM</td><td>8 GB</td><td>16–32 GB</td></tr>
            <tr><td>Storage</td><td>256 GB SSD</td><td>512 GB+ SSD</td></tr>
            <tr><td>OS</td><td>Windows 10 / macOS 12</td><td>Windows 11 / Ubuntu 22.04</td></tr>
            <tr><td>Network</td><td>100 Mbps</td><td>1 Gbps</td></tr>
          </tbody>
        </table>

        <h2 id="workstation-configuration">Workstation Configuration</h2>

        <StepGuide title="Initial Workstation Setup">
          <Step number={1} title="Enable Full Disk Encryption">
            Enable BitLocker (Windows) or FileVault (macOS) on your clinic workstation.
            This is mandatory per clinic security policy.
          </Step>
          <Step number={2} title="Install Antivirus & EDR">
            Install the clinic-approved endpoint protection. Contact your lead for the
            deployment package and license key stored in the password manager.
          </Step>
          <Step number={3} title="Configure Automatic Updates">
            Enable automatic OS updates. Critical security patches must be applied within
            72 hours of release.
          </Step>
          <Step number={4} title="Set Up Screensaver Lock">
            Configure screensaver to lock after 5 minutes of inactivity.
            On Windows: Settings → Personalization → Lock Screen → Screen saver settings.
          </Step>
          <Step number={5} title="Install Password Manager">
            Install Bitwarden (clinic-approved). Request access to the shared clinic vault
            from your lead. Use a unique master password — never reuse passwords.
          </Step>
        </StepGuide>

        <h2 id="access-requests">Access Requests</h2>
        <p>
          Submit access requests via the clinic ticketing system. Allow 2–3 business days
          for provisioning. The following systems require separate access requests:
        </p>

        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Request Via</th>
              <th>Approver</th>
              <th>SLA</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Splunk SIEM</td><td>Clinic ticket</td><td>SOC Lead</td><td>2 days</td></tr>
            <tr><td>Nessus Scanner</td><td>Clinic ticket</td><td>SOC Lead</td><td>2 days</td></tr>
            <tr><td>Jira (tickets)</td><td>Self-service</td><td>Auto</td><td>Instant</td></tr>
            <tr><td>VPN (clinic subnet)</td><td>IT Help Desk</td><td>IT + Lead</td><td>3 days</td></tr>
            <tr><td>Forensics workstation</td><td>Clinic ticket</td><td>Lead + Faculty</td><td>5 days</td></tr>
            <tr><td>Threat Intel platform</td><td>Clinic ticket</td><td>SOC Lead</td><td>2 days</td></tr>
          </tbody>
        </table>

        <h2 id="vpn-setup">VPN Setup</h2>
        <p>
          The clinic network requires VPN for remote access. Use the Cisco AnyConnect
          client with the following configuration:
        </p>

        <CodeBlock language="text" filename="VPN Connection Settings">
{`Server:   vpn.towson.edu
Group:    CyberClinic-Staff
Username: [your NetID]
Password: [your NetID password + Duo MFA]

Profile:  Clinic-SOC (tunnel-all mode)
DNS:      10.20.0.1, 10.20.0.2
Routes:   10.20.0.0/16 (clinic subnet)`}
        </CodeBlock>

        <Callout type="tip" title="MFA Setup">
          Enroll your device in Duo MFA at my.towson.edu before attempting VPN login.
          Use the Duo Mobile app — SMS codes are not accepted for clinic VPN.
        </Callout>

        <h2 id="required-tools-installation">Required Tools Installation</h2>
        <p>
          Install the following tools. Links and license keys are in the clinic Bitwarden vault.
        </p>

        <table>
          <thead>
            <tr>
              <th>Tool</th>
              <th>Version</th>
              <th>Purpose</th>
              <th>License</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Wireshark</td><td>4.x</td><td>Packet analysis</td><td>Free (GPL)</td></tr>
            <tr><td>Nmap</td><td>7.x</td><td>Network scanning</td><td>Free (GPL)</td></tr>
            <tr><td>Metasploit Framework</td><td>Latest</td><td>Pen testing (lab only)</td><td>Free/Pro</td></tr>
            <tr><td>Ghidra</td><td>11.x</td><td>Reverse engineering</td><td>Free (NSA)</td></tr>
            <tr><td>VS Code</td><td>Latest</td><td>Scripting & editing</td><td>Free</td></tr>
            <tr><td>Python 3.11+</td><td>3.11+</td><td>Automation scripts</td><td>Free</td></tr>
            <tr><td>Autopsy</td><td>4.x</td><td>Digital forensics</td><td>Free</td></tr>
            <tr><td>Volatility 3</td><td>Latest</td><td>Memory forensics</td><td>Free</td></tr>
          </tbody>
        </table>

        <Callout type="danger" title="Licensed Tools">
          Nessus Professional and Splunk Enterprise are licensed. Do not share credentials
          or install on personal machines. Use only on clinic-approved hardware.
        </Callout>

        <h2 id="verification-checklist">Verification Checklist</h2>
        <p>Complete all items before your first shift:</p>

        <Checklist
          title="Setup Completion Checklist"
          items={[
            'NDA and AUP signed and on file with clinic lead',
            'Full disk encryption enabled (BitLocker / FileVault)',
            'Endpoint protection installed and active',
            'Automatic OS updates enabled',
            'Screensaver lock set to ≤5 minutes',
            'Bitwarden installed and vault access confirmed',
            'VPN configured and tested (ping 10.20.0.1)',
            'Duo MFA enrolled for NetID',
            'Splunk access confirmed (can log in)',
            'Nessus access confirmed (can view dashboard)',
            'Jira account created and accessible',
            'All required tools installed and functional',
            'Attended orientation session with clinic lead',
          ]}
        />
      </div>
    </Layout>
  );
}
