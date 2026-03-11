import Layout from '@/components/Layout/Layout';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Faculty Advisor', id: 'faculty-advisor' },
  { level: 2, text: 'Clinic Lead', id: 'clinic-lead' },
  { level: 2, text: 'SOC Lead', id: 'soc-lead' },
  { level: 2, text: 'Senior Analyst', id: 'senior-analyst' },
  { level: 2, text: 'Analyst', id: 'analyst' },
  { level: 2, text: 'Forensics Lead', id: 'forensics-lead' },
  { level: 2, text: 'Training Lead', id: 'training-lead' },
  { level: 2, text: 'Role Advancement', id: 'role-advancement' },
];

function RoleCard({ title, tag, tagType, hours, reports, children }) {
  return (
    <div style={{
      padding: '1.25rem',
      border: '1px solid var(--cds-border-subtle)',
      borderRadius: '8px',
      background: 'var(--cds-layer)',
      margin: '1rem 0',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{title}</span>
        <Tag type={tagType} size="sm">{tag}</Tag>
      </div>
      <div style={{ display: 'flex', gap: '2rem', fontSize: '0.8rem', color: 'var(--cds-text-secondary)', marginBottom: '0.75rem' }}>
        <span>Hours: {hours}</span>
        <span>Reports to: {reports}</span>
      </div>
      {children}
    </div>
  );
}

export default function RolesPage() {
  return (
    <Layout
      title="Roles & Responsibilities"
      description="Detailed description of each team role in the Towson Cyber Clinic"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="gray">Team</Tag>
        <h1 className="page-title">Roles &amp; Responsibilities</h1>
        <p className="page-description">
          Detailed role descriptions, time commitments, and responsibilities for
          all positions in the Towson Cyber Clinic.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: September 1, 2025</span>
        </div>
      </div>

      <div className="mdx-content">
        <h2 id="faculty-advisor">Faculty Advisor</h2>
        <RoleCard title="Faculty Advisor" tag="Faculty" tagType="purple" hours="Variable" reports="Department Chair">
          <p style={{ fontSize: '0.875rem', margin: 0 }}>
            Faculty oversight of the clinic program. Responsibilities include: approving new
            engagement scopes, resolving escalated conduct issues, liaising with university
            administration, and ensuring the clinic operates within academic and legal boundaries.
            The Faculty Advisor is the ultimate decision-maker for the clinic&apos;s existence and direction.
          </p>
        </RoleCard>

        <h2 id="clinic-lead">Clinic Lead</h2>
        <RoleCard title="Clinic Lead" tag="Leadership" tagType="red" hours="15–20 hrs/week" reports="Faculty Advisor">
          <p style={{ fontSize: '0.875rem', marginBottom: '0.75rem' }}>
            The student lead responsible for day-to-day clinic operations, team management,
            and client relationships. This is a senior student position requiring at least
            one full semester as a Senior Analyst.
          </p>
          <strong style={{ fontSize: '0.875rem' }}>Key Responsibilities:</strong>
          <ul style={{ fontSize: '0.875rem', marginBottom: 0 }}>
            <li>Approve all engagement scopes before scanning or testing begins</li>
            <li>Manage client relationships and communications</li>
            <li>Conduct weekly team meetings and semester planning</li>
            <li>Review and sign off on all formal reports to clients</li>
            <li>Handle escalated P1/P2 incidents as the primary decision-maker</li>
            <li>Manage access provisioning and offboarding</li>
            <li>Recruit and interview new clinic members</li>
          </ul>
        </RoleCard>

        <h2 id="soc-lead">SOC Lead</h2>
        <RoleCard title="SOC Lead" tag="Leadership" tagType="orange" hours="10–15 hrs/week" reports="Clinic Lead">
          <p style={{ fontSize: '0.875rem', marginBottom: '0.75rem' }}>
            Manages the day-to-day SOC operations including shift scheduling, alert quality,
            SIEM tuning, and analyst development. The SOC Lead is the technical authority for
            all detection and response operations.
          </p>
          <strong style={{ fontSize: '0.875rem' }}>Key Responsibilities:</strong>
          <ul style={{ fontSize: '0.875rem', marginBottom: 0 }}>
            <li>Maintain the shift schedule and ensure adequate SOC coverage</li>
            <li>Review and approve all Splunk detection rules and alert configurations</li>
            <li>Lead the Monday planning session and Friday report review</li>
            <li>Mentor Senior Analysts on technical skills</li>
            <li>Maintain and update IR playbooks</li>
            <li>Respond as backup for all P1 incidents</li>
            <li>Compile and distribute the monthly metrics report</li>
          </ul>
        </RoleCard>

        <h2 id="senior-analyst">Senior Analyst</h2>
        <RoleCard title="Senior Analyst" tag="Senior" tagType="blue" hours="8–12 hrs/week" reports="SOC Lead">
          <p style={{ fontSize: '0.875rem', marginBottom: '0.75rem' }}>
            Experienced analysts who handle complex investigations, mentor junior members,
            and own weekly reporting. Senior Analyst status is earned after one full semester
            as an Analyst with demonstrated competence.
          </p>
          <strong style={{ fontSize: '0.875rem' }}>Key Responsibilities:</strong>
          <ul style={{ fontSize: '0.875rem', marginBottom: 0 }}>
            <li>Handle P1 and P2 incidents as the primary analyst</li>
            <li>Lead threat hunting sessions</li>
            <li>Compile the weekly summary report</li>
            <li>Mentor and shadow junior analysts</li>
            <li>Review and close all analyst ticket submissions</li>
            <li>Lead the weekly SIEM tuning review</li>
            <li>Conduct and review vulnerability scan results</li>
          </ul>
        </RoleCard>

        <h2 id="analyst">Analyst</h2>
        <RoleCard title="Analyst" tag="Standard" tagType="green" hours="6–8 hrs/week" reports="Senior Analyst / SOC Lead">
          <p style={{ fontSize: '0.875rem', marginBottom: '0.75rem' }}>
            The core operational role. Analysts handle the daily alert triage, ticket management,
            and log review. New members start here after completing onboarding.
          </p>
          <strong style={{ fontSize: '0.875rem' }}>Key Responsibilities:</strong>
          <ul style={{ fontSize: '0.875rem', marginBottom: 0 }}>
            <li>Daily alert triage during assigned shifts</li>
            <li>Ticket documentation and lifecycle management</li>
            <li>Log review and proactive hunting during quiet periods</li>
            <li>Shift handoff documentation</li>
            <li>Escalate P1/P2 incidents to Senior Analyst immediately</li>
            <li>Complete assigned training modules</li>
          </ul>
        </RoleCard>

        <h2 id="forensics-lead">Forensics Lead</h2>
        <RoleCard title="Forensics Lead" tag="Specialist" tagType="teal" hours="8–10 hrs/week" reports="Clinic Lead">
          <p style={{ fontSize: '0.875rem', marginBottom: '0.75rem' }}>
            Specialist role managing the forensics lab, evidence procedures, and digital
            forensics investigations. Requires completion of Module 3 (Forensics) training.
          </p>
          <strong style={{ fontSize: '0.875rem' }}>Key Responsibilities:</strong>
          <ul style={{ fontSize: '0.875rem', marginBottom: 0 }}>
            <li>Manage forensics workstation maintenance and tool updates</li>
            <li>Lead all digital forensics investigations and evidence analysis</li>
            <li>Maintain chain of custody documentation</li>
            <li>Train analysts on forensics procedures and Autopsy</li>
            <li>Manage forensics equipment and write blockers</li>
          </ul>
        </RoleCard>

        <h2 id="training-lead">Training Lead</h2>
        <RoleCard title="Training Lead" tag="Specialist" tagType="cyan" hours="6–8 hrs/week" reports="Clinic Lead">
          <p style={{ fontSize: '0.875rem', marginBottom: '0.75rem' }}>
            Responsible for the clinic&apos;s training program, onboarding curriculum, and
            continuous education initiatives.
          </p>
          <strong style={{ fontSize: '0.875rem' }}>Key Responsibilities:</strong>
          <ul style={{ fontSize: '0.875rem', marginBottom: 0 }}>
            <li>Maintain and update training modules</li>
            <li>Track training completion for all clinic members</li>
            <li>Organize monthly skill development sessions and CTF events</li>
            <li>Coordinate external training opportunities (certifications, workshops)</li>
            <li>Update onboarding documentation for new members</li>
          </ul>
        </RoleCard>

        <h2 id="role-advancement">Role Advancement</h2>
        <p>Advancement to higher roles is based on demonstrated competency and availability:</p>

        <table>
          <thead>
            <tr>
              <th>From → To</th>
              <th>Requirements</th>
              <th>Process</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>New Member → Analyst</td>
              <td>Complete onboarding, Module 1, handle 5 independent tickets</td>
              <td>Automatic after checklist complete</td>
            </tr>
            <tr>
              <td>Analyst → Senior Analyst</td>
              <td>1 full semester as Analyst, Module 2 complete, SOC Lead nomination</td>
              <td>SOC Lead + Clinic Lead approval</td>
            </tr>
            <tr>
              <td>Analyst → Forensics/Training Lead</td>
              <td>Module 3 complete, demonstrated expertise, open position</td>
              <td>Clinic Lead nomination + Faculty Advisor approval</td>
            </tr>
            <tr>
              <td>Senior Analyst → SOC Lead</td>
              <td>2+ semesters as Senior Analyst, open position</td>
              <td>Application + Clinic Lead selection</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
