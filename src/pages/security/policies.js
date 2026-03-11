import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Checklist } from '@/components/MDX/StepGuide';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Acceptable Use Policy', id: 'acceptable-use-policy' },
  { level: 2, text: 'Data Classification & Handling', id: 'data-classification--handling' },
  { level: 2, text: 'Access Control Policy', id: 'access-control-policy' },
  { level: 2, text: 'Incident Disclosure Policy', id: 'incident-disclosure-policy' },
  { level: 2, text: 'Device & Endpoint Policy', id: 'device--endpoint-policy' },
  { level: 2, text: 'Policy Acknowledgment', id: 'policy-acknowledgment' },
];

export default function PoliciesPage() {
  return (
    <Layout
      title="Policies"
      description="Acceptable use, data handling, and access control policies for clinic members"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="purple">Policy</Tag>
        <h1 className="page-title">Security Policies</h1>
        <p className="page-description">
          Binding policies that govern all clinic members. These are not guidelines —
          they are requirements. Violations may result in removal from the clinic.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Version: 3.2</span>
          <span className="page-meta-item">· Effective: September 1, 2025</span>
          <span className="page-meta-item">· Review: August 2026</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="danger" title="Binding Agreement">
          By participating in the Towson Cyber Clinic, all members agree to these policies.
          These supplement, and do not replace, Towson University&apos;s own IT policies and
          the Maryland Computer Crime statute.
        </Callout>

        <h2 id="acceptable-use-policy">Acceptable Use Policy</h2>

        <h3>Permitted Uses</h3>
        <ul>
          <li>Security monitoring, analysis, and incident response for authorized clients</li>
          <li>Vulnerability assessments on systems explicitly included in a signed engagement scope document</li>
          <li>Security research within designated lab environments with faculty approval</li>
          <li>Training and skill development using clinic-provided lab environments</li>
          <li>Documentation, reporting, and communication directly related to clinic activities</li>
        </ul>

        <h3>Prohibited Uses</h3>
        <ul>
          <li><strong>Unauthorized access</strong> to any system not covered by an active, signed engagement scope</li>
          <li><strong>Personal use</strong> of clinic systems, tools, or credentials</li>
          <li><strong>Sharing credentials</strong> — clinic account credentials must never be shared</li>
          <li><strong>Exfiltrating client data</strong> outside of authorized working environments</li>
          <li><strong>Installing unauthorized software</strong> on clinic-managed systems</li>
          <li><strong>Circumventing security controls</strong> including MFA, disk encryption, or EDR</li>
          <li><strong>Social media</strong> discussion of any clinic client, incident, or internal matter</li>
        </ul>

        <Callout type="warning" title="Personal Projects">
          Using clinic tools (Nessus, Metasploit, Splunk) for personal security research —
          even on systems you own — requires written approval from the clinic lead and faculty
          advisor. Submit a request via Jira before starting any personal research.
        </Callout>

        <h2 id="data-classification--handling">Data Classification &amp; Handling</h2>
        <p>
          All data handled in the clinic must be classified and protected accordingly.
        </p>

        <table>
          <thead>
            <tr>
              <th>Classification</th>
              <th>Definition</th>
              <th>Examples</th>
              <th>Handling</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong style={{ color: '#da1e28' }}>Restricted</strong></td>
              <td>Highest sensitivity; breach causes severe harm</td>
              <td>Client PII, PHI, credentials, exploit code</td>
              <td>Encrypted at rest and in transit; need-to-know only</td>
            </tr>
            <tr>
              <td><strong style={{ color: '#ff832b' }}>Confidential</strong></td>
              <td>Client or clinic sensitive information</td>
              <td>Vulnerability reports, network diagrams, IR details</td>
              <td>Encrypted storage; clinic members only</td>
            </tr>
            <tr>
              <td><strong style={{ color: '#0f62fe' }}>Internal</strong></td>
              <td>Clinic-internal, not for public sharing</td>
              <td>Runbooks, procedures, team contacts</td>
              <td>Clinic systems only; no public posting</td>
            </tr>
            <tr>
              <td><strong style={{ color: '#198038' }}>Public</strong></td>
              <td>Approved for external sharing</td>
              <td>General program info, published research</td>
              <td>No restrictions after faculty review</td>
            </tr>
          </tbody>
        </table>

        <h3>Data Retention</h3>
        <ul>
          <li><strong>Incident logs</strong> — retained 3 years minimum</li>
          <li><strong>Vulnerability reports</strong> — retained 2 years or per client contract</li>
          <li><strong>Client data</strong> — deleted within 30 days of engagement close unless retention required by contract</li>
          <li><strong>SIEM raw logs</strong> — 90 days online, 1 year archived</li>
        </ul>

        <h2 id="access-control-policy">Access Control Policy</h2>
        <p>
          Access to clinic systems is granted on the principle of least privilege and
          must be formally requested, approved, and periodically reviewed.
        </p>

        <h3>Access Levels</h3>
        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>Default Access</th>
              <th>Elevated Access (requires approval)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>New Member</td>
              <td>Jira, read-only Splunk, documentation</td>
              <td>All other systems</td>
            </tr>
            <tr>
              <td>Analyst</td>
              <td>Splunk (full), Jira, Nessus (read)</td>
              <td>Nessus (launch scans), forensics workstation</td>
            </tr>
            <tr>
              <td>Senior Analyst</td>
              <td>All standard systems + Nessus (full)</td>
              <td>Admin console, client data environments</td>
            </tr>
            <tr>
              <td>SOC Lead</td>
              <td>All systems</td>
              <td>Engagement scope changes (faculty approval)</td>
            </tr>
          </tbody>
        </table>

        <h3>Access Review</h3>
        <p>
          All access is reviewed at the start of each semester. Members who are not
          actively participating will have access suspended. Access is automatically
          terminated at graduation or when a member leaves the clinic.
        </p>

        <Callout type="info" title="Account Compromise">
          If you believe your clinic accounts have been compromised, immediately notify
          the SOC Lead by phone. Do not wait — a compromised account is a P1 incident.
          Change your NetID password and Bitwarden master password immediately.
        </Callout>

        <h2 id="incident-disclosure-policy">Incident Disclosure Policy</h2>
        <p>
          When an incident affects a client organization, disclosure is governed by:
        </p>
        <ol>
          <li><strong>Immediate notification</strong> to the client for P1 incidents (within 1 hour of confirmation)</li>
          <li><strong>24-hour notification</strong> for P2 incidents</li>
          <li><strong>Weekly report inclusion</strong> for P3/P4 incidents</li>
          <li><strong>Written incident report</strong> for all P1/P2 incidents within 5 business days</li>
        </ol>
        <p>
          All client notifications must be coordinated by the Clinic Lead.
          Analysts do not directly contact clients without explicit authorization.
        </p>

        <h2 id="device--endpoint-policy">Device &amp; Endpoint Policy</h2>
        <p>All devices used for clinic work (personal or clinic-provided) must meet these requirements:</p>

        <Checklist
          title="Device Security Requirements"
          items={[
            'Full disk encryption enabled (BitLocker, FileVault, or LUKS)',
            'Endpoint Detection & Response (EDR) agent installed and active',
            'Automatic OS updates enabled with maximum 72-hour patch window',
            'Screen lock set to 5 minutes or less',
            'Strong, unique password or PIN for device login',
            'MFA required for all remote access (VPN, remote desktop)',
            'No unapproved software installed (especially P2P, VPN bypass tools)',
            'Device enrolled in clinic Mobile Device Management (MDM) if applicable',
          ]}
        />

        <h2 id="policy-acknowledgment">Policy Acknowledgment</h2>
        <p>
          All members must sign the Policy Acknowledgment Form at onboarding and
          re-acknowledge annually at the start of each fall semester. The acknowledgment
          form is available in the clinic Jira as a pre-populated ticket template.
        </p>

        <Callout type="success" title="Questions?">
          If any policy requirement is unclear or you believe a situation is not covered
          by existing policy, contact the SOC Lead or Faculty Advisor before proceeding.
          &ldquo;I wasn&apos;t sure&rdquo; is only acceptable if you asked first.
        </Callout>
      </div>
    </Layout>
  );
}
