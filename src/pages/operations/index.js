import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Tag } from '@carbon/react';
import { ArrowRight, Activity, Calendar, Report, Time } from '@carbon/icons-react';

const headings = [
  { level: 2, text: 'Operations Overview', id: 'operations-overview' },
  { level: 2, text: 'Shift Schedule', id: 'shift-schedule' },
  { level: 2, text: 'Ticketing System', id: 'ticketing-system' },
  { level: 2, text: 'Severity Classifications', id: 'severity-classifications' },
  { level: 2, text: 'Reporting Requirements', id: 'reporting-requirements' },
];

export default function OperationsIndex() {
  return (
    <Layout
      title="Clinic Operations"
      description="Overview of daily and weekly operational procedures"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="blue">Operations</Tag>
        <h1 className="page-title">Clinic Operations</h1>
        <p className="page-description">
          Operational procedures, shift structure, ticketing workflows, and reporting
          requirements for the Towson Cyber Clinic SOC.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 5, 2026</span>
          <span className="page-meta-item">· Read time: ~6 min</span>
        </div>
      </div>

      <div className="mdx-content">
        <h2 id="operations-overview">Operations Overview</h2>
        <p>
          The Towson Cyber Clinic operates as a student Security Operations Center (SOC),
          providing continuous monitoring, incident response, and security consulting
          services. Operations are organized into daily and weekly rhythms with defined
          roles, responsibilities, and escalation paths.
        </p>
        <p>
          All clinic operations are documented in the ticketing system. Every alert
          reviewed, action taken, and decision made must have a corresponding Jira ticket
          with full documentation. This is non-negotiable — undocumented actions did not happen.
        </p>

        <Callout type="warning" title="Operational Security">
          The SOC handles sensitive client data. Apply need-to-know principles — only
          access information required for your current task. Do not discuss active
          incidents outside the clinic lab or designated Slack channels.
        </Callout>

        <h2 id="shift-schedule">Shift Schedule</h2>
        <p>
          The clinic operates on a semester schedule aligned with Towson University
          academic hours. Coverage is maintained through overlapping shifts.
        </p>

        <table>
          <thead>
            <tr>
              <th>Shift</th>
              <th>Time</th>
              <th>Days</th>
              <th>Min. Staffing</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Morning</td>
              <td>8:00 AM – 12:00 PM</td>
              <td>Mon–Fri</td>
              <td>2 analysts</td>
            </tr>
            <tr>
              <td>Afternoon</td>
              <td>12:00 PM – 5:00 PM</td>
              <td>Mon–Fri</td>
              <td>2 analysts</td>
            </tr>
            <tr>
              <td>Evening</td>
              <td>5:00 PM – 9:00 PM</td>
              <td>Mon–Thu</td>
              <td>1 analyst (on-call)</td>
            </tr>
            <tr>
              <td>Weekend</td>
              <td>10:00 AM – 4:00 PM</td>
              <td>Sat–Sun</td>
              <td>1 analyst (rotation)</td>
            </tr>
          </tbody>
        </table>

        <p>
          Shift swaps must be arranged at least 24 hours in advance and confirmed in Slack
          #schedule. Post all swap requests in the channel — do not arrange swaps only via
          direct message.
        </p>

        <h2 id="ticketing-system">Ticketing System</h2>
        <p>
          All clinic work is tracked in Jira. Every ticket must include:
        </p>
        <ul>
          <li><strong>Title</strong> — descriptive, searchable summary of the issue</li>
          <li><strong>Severity</strong> — P1 through P4 per the severity matrix below</li>
          <li><strong>Affected system</strong> — IP, hostname, or client name</li>
          <li><strong>Timeline</strong> — when the event was detected, when it started</li>
          <li><strong>Actions taken</strong> — timestamped log of every action</li>
          <li><strong>Outcome</strong> — resolution or escalation details</li>
          <li><strong>Assignee</strong> — analyst responsible for the ticket</li>
        </ul>

        <Callout type="info" title="Ticket Hygiene">
          Review your open tickets at the start of every shift. Any ticket open more than
          48 hours without an update must be escalated or closed. Stale tickets indicate
          either an unresolved issue or a documentation gap — neither is acceptable.
        </Callout>

        <h2 id="severity-classifications">Severity Classifications</h2>

        <table>
          <thead>
            <tr>
              <th>Severity</th>
              <th>Label</th>
              <th>Definition</th>
              <th>Response SLA</th>
              <th>Escalation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong style={{ color: '#da1e28' }}>P1</strong></td>
              <td>Critical</td>
              <td>Active breach, ransomware, data exfiltration in progress</td>
              <td>15 minutes</td>
              <td>Immediate — call Clinic Lead</td>
            </tr>
            <tr>
              <td><strong style={{ color: '#ff832b' }}>P2</strong></td>
              <td>High</td>
              <td>Confirmed intrusion attempt, malware detected, account compromise</td>
              <td>1 hour</td>
              <td>Within 30 min — notify lead</td>
            </tr>
            <tr>
              <td><strong style={{ color: '#f1c21b' }}>P3</strong></td>
              <td>Medium</td>
              <td>Suspicious activity, policy violation, potential phishing</td>
              <td>4 hours</td>
              <td>End of shift — summary to lead</td>
            </tr>
            <tr>
              <td><strong style={{ color: '#0f62fe' }}>P4</strong></td>
              <td>Low</td>
              <td>False positive confirmed, informational alert, routine anomaly</td>
              <td>24 hours</td>
              <td>Weekly report</td>
            </tr>
          </tbody>
        </table>

        <h2 id="reporting-requirements">Reporting Requirements</h2>
        <p>
          The clinic produces reports at multiple cadences to keep stakeholders informed.
        </p>

        <table>
          <thead>
            <tr>
              <th>Report</th>
              <th>Frequency</th>
              <th>Author</th>
              <th>Distribution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Shift Handoff</td>
              <td>Every shift change</td>
              <td>Departing analyst</td>
              <td>Incoming analyst + lead</td>
            </tr>
            <tr>
              <td>Weekly Summary</td>
              <td>Every Friday by 4 PM</td>
              <td>Senior analyst</td>
              <td>Clinic Lead + faculty</td>
            </tr>
            <tr>
              <td>Monthly Metrics</td>
              <td>Last Friday of month</td>
              <td>SOC Lead</td>
              <td>Department + administration</td>
            </tr>
            <tr>
              <td>Incident Report</td>
              <td>After every P1/P2</td>
              <td>Incident handler</td>
              <td>Lead + affected client</td>
            </tr>
          </tbody>
        </table>

        <div className="quick-ref-grid" style={{ marginTop: '2rem' }}>
          {[
            { title: 'Daily Procedures', desc: 'Step-by-step morning startup, triage, and EOD process', href: '/operations/daily-procedures' },
            { title: 'Weekly Tasks', desc: 'Recurring weekly reporting and maintenance tasks', href: '/operations/weekly-tasks' },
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
