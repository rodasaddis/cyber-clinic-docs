import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Tag } from '@carbon/react';
import { Phone, Email } from '@carbon/icons-react';

const headings = [
  { level: 2, text: 'Emergency Contacts', id: 'emergency-contacts' },
  { level: 2, text: 'Team Directory', id: 'team-directory' },
  { level: 2, text: 'External Contacts', id: 'external-contacts' },
  { level: 2, text: 'Communication Channels', id: 'communication-channels' },
];

function ContactCard({ name, role, email, phone, tag, tagType, urgent }) {
  return (
    <div style={{
      padding: '1rem',
      border: urgent ? '1px solid rgba(212,160,23,0.4)' : '1px solid var(--cds-border-subtle)',
      borderRadius: '8px',
      background: urgent ? 'rgba(212,160,23,0.05)' : 'var(--cds-layer)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
        <span style={{ fontWeight: 600 }}>{name}</span>
        <Tag type={tagType || 'gray'} size="sm">{tag}</Tag>
      </div>
      <div style={{ fontSize: '0.8rem', color: 'var(--cds-text-secondary)', marginBottom: '0.5rem' }}>{role}</div>
      <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.8rem' }}>
        {email && (
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Email size={14} /> {email}
          </span>
        )}
        {phone && (
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Phone size={14} /> {phone}
          </span>
        )}
      </div>
    </div>
  );
}

export default function ContactsPage() {
  return (
    <Layout
      title="Contact Directory"
      description="Emergency contacts, team directory, and communication channels"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="gray">Team</Tag>
        <h1 className="page-title">Contact Directory</h1>
        <p className="page-description">
          Emergency contacts, team directory, and external resource contacts for the
          Towson Cyber Clinic. Verify all phone numbers are current in Bitwarden.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: September 1, 2025</span>
          <span className="page-meta-item">· AY 2025–2026</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="danger" title="P1 Incident Emergency Chain">
          For active P1 incidents: (1) Call Clinic Lead immediately. If no answer within 2 minutes,
          (2) Call SOC Lead. If no answer, (3) Call Faculty Advisor. Do not rely on Slack
          alone for P1 notifications.
        </Callout>

        <h2 id="emergency-contacts">Emergency Contacts</h2>
        <p style={{ marginBottom: '1rem' }}>
          These contacts are for <strong>active security incidents requiring immediate response</strong>.
          Call — do not text or Slack — for P1 situations.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <ContactCard
            name="Clinic Lead"
            role="Primary P1 escalation — call first"
            email="clinicLead@towson.edu"
            phone="(placeholder — see Bitwarden)"
            tag="P1 Contact #1"
            tagType="red"
            urgent
          />
          <ContactCard
            name="SOC Lead"
            role="Secondary P1 escalation — call if Clinic Lead unreachable"
            email="socLead@towson.edu"
            phone="(placeholder — see Bitwarden)"
            tag="P1 Contact #2"
            tagType="red"
            urgent
          />
          <ContactCard
            name="Faculty Advisor (Dr. [Name])"
            role="Tertiary escalation — for P1 or serious conduct issues"
            email="facultyadvisor@towson.edu"
            phone="(placeholder — see Bitwarden)"
            tag="P1 Contact #3"
            tagType="red"
            urgent
          />
          <ContactCard
            name="TU IT Security"
            role="For incidents affecting TU infrastructure — coordinate with them on P1 events"
            email="security@towson.edu"
            phone="410-704-5151"
            tag="TU IT"
            tagType="orange"
          />
          <ContactCard
            name="TU Police"
            role="Physical security incidents in the clinic lab"
            phone="410-704-4444"
            tag="Physical Security"
            tagType="gray"
          />
        </div>

        <h2 id="team-directory">Team Directory</h2>
        <p>
          Full team contact information is maintained in the clinic Bitwarden vault
          (shared collection: &ldquo;Team Contacts&rdquo;) and the private Slack channel #team-directory.
          Below is the directory structure — fill in current members each semester.
        </p>

        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>Current Member</th>
              <th>Email</th>
              <th>Slack Handle</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Faculty Advisor</td>
              <td><em>[See Bitwarden]</em></td>
              <td><em>[See Bitwarden]</em></td>
              <td>—</td>
            </tr>
            <tr>
              <td>Clinic Lead</td>
              <td><em>[See Bitwarden]</em></td>
              <td><em>[See Bitwarden]</em></td>
              <td><em>[See Bitwarden]</em></td>
            </tr>
            <tr>
              <td>SOC Lead</td>
              <td><em>[See Bitwarden]</em></td>
              <td><em>[See Bitwarden]</em></td>
              <td><em>[See Bitwarden]</em></td>
            </tr>
            <tr>
              <td>Forensics Lead</td>
              <td><em>[See Bitwarden]</em></td>
              <td><em>[See Bitwarden]</em></td>
              <td><em>[See Bitwarden]</em></td>
            </tr>
            <tr>
              <td>Training Lead</td>
              <td><em>[See Bitwarden]</em></td>
              <td><em>[See Bitwarden]</em></td>
              <td><em>[See Bitwarden]</em></td>
            </tr>
            <tr>
              <td>Senior Analysts</td>
              <td colSpan={3}><em>[See Bitwarden — updated each semester]</em></td>
            </tr>
            <tr>
              <td>Analysts</td>
              <td colSpan={3}><em>[See Bitwarden — updated each semester]</em></td>
            </tr>
          </tbody>
        </table>

        <h2 id="external-contacts">External Contacts</h2>
        <p>
          External organizations and services the clinic may need to contact during incidents
          or for operational support.
        </p>

        <table>
          <thead>
            <tr>
              <th>Organization</th>
              <th>Contact</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>TU IT Help Desk</td>
              <td>410-704-5151 / helpdesk@towson.edu</td>
              <td>VPN issues, NetID problems, TU system access</td>
            </tr>
            <tr>
              <td>CISA 24/7 Hotline</td>
              <td>1-888-282-0870</td>
              <td>Report cyberattacks affecting critical infrastructure</td>
            </tr>
            <tr>
              <td>FBI Cyber Division</td>
              <td>ic3.gov / local field office</td>
              <td>Reportable cybercrime (ransomware, nation-state activity)</td>
            </tr>
            <tr>
              <td>MS-ISAC</td>
              <td>cisecurity.org/ms-isac</td>
              <td>Threat intelligence sharing (if TU is a member)</td>
            </tr>
            <tr>
              <td>Tenable Support (Nessus)</td>
              <td>support.tenable.com</td>
              <td>Nessus licensing and technical issues</td>
            </tr>
            <tr>
              <td>Splunk Support</td>
              <td>support.splunk.com</td>
              <td>Splunk technical issues and licensing</td>
            </tr>
          </tbody>
        </table>

        <h2 id="communication-channels">Communication Channels</h2>
        <table>
          <thead>
            <tr>
              <th>Channel</th>
              <th>Purpose</th>
              <th>Who Can Post</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>#soc-alerts</td><td>Real-time security alerts and P2+ escalations</td><td>All analysts</td></tr>
            <tr><td>#general</td><td>Team announcements, non-urgent questions</td><td>All members</td></tr>
            <tr><td>#shift-handoffs</td><td>Shift handoff notes</td><td>All analysts</td></tr>
            <tr><td>#schedule</td><td>Shift swaps, schedule changes</td><td>All members</td></tr>
            <tr><td>#threat-intel</td><td>IOC sharing, threat reports, new vulnerabilities</td><td>Senior Analyst+</td></tr>
            <tr><td>#training</td><td>Training resources, learning materials</td><td>All members</td></tr>
            <tr><td>#weekly-reports</td><td>Weekly summary report (PDF drop)</td><td>SOC Lead / Sr. Analyst</td></tr>
            <tr><td>#leadership (private)</td><td>Lead-level coordination</td><td>Leads only</td></tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
