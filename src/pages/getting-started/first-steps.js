import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { StepGuide, Step, Checklist } from '@/components/MDX/StepGuide';
import { Tag } from '@carbon/react';
import { ArrowRight } from '@carbon/icons-react';

const headings = [
  { level: 2, text: 'Your First Day', id: 'your-first-day' },
  { level: 2, text: 'Your First Week', id: 'your-first-week' },
  { level: 2, text: 'Shadowing a Senior Analyst', id: 'shadowing-a-senior-analyst' },
  { level: 2, text: 'Your First Independent Ticket', id: 'your-first-independent-ticket' },
  { level: 2, text: 'Communication Norms', id: 'communication-norms' },
  { level: 2, text: 'First 30 Days Checklist', id: 'first-30-days-checklist' },
];

export default function FirstStepsPage() {
  return (
    <Layout
      title="First Steps"
      description="What to do in your first week at the Towson Cyber Clinic"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="green">Onboarding</Tag>
        <h1 className="page-title">First Steps</h1>
        <p className="page-description">
          You have your workstation set up and access provisioned. Here is what to do
          in your first day, first week, and first month at the clinic.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 1, 2026</span>
          <span className="page-meta-item">· Read time: ~8 min</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="info" title="Prerequisites">
          This guide assumes you have completed <Link href="/getting-started/setup">Environment Setup</Link>.
          Do not skip that step — you will not have the required access to participate in clinic operations.
        </Callout>

        <h2 id="your-first-day">Your First Day</h2>
        <p>
          Your first day is primarily orientation. You are not expected to handle tickets
          or incidents independently. Focus on observation and asking questions.
        </p>

        <StepGuide title="Day 1 Checklist">
          <Step number={1} title="Meet your assigned mentor">
            Your clinic lead will pair you with a senior analyst for your first two weeks.
            Introduce yourself, exchange contact info, and schedule daily 15-minute check-ins.
          </Step>
          <Step number={2} title="Tour the SOC workspace">
            Learn the physical layout of the clinic lab: alert monitoring stations,
            forensics workstations, the incident war room, and equipment storage.
          </Step>
          <Step number={3} title="Log in and verify all access">
            Confirm you can access: Splunk dashboard, Nessus scanner, Jira ticketing,
            the VPN, and the shared documentation drive. Report any access issues immediately.
          </Step>
          <Step number={4} title="Attend the morning standup">
            Clinic standup is at 9:00 AM daily. Observe the format: overnight alerts,
            open tickets, priorities for the day. You do not need to contribute yet.
          </Step>
          <Step number={5} title="Read the current open incidents">
            In Jira, review the active incident queue. Read the ticket history to understand
            the format, severity classifications, and documentation standards.
          </Step>
        </StepGuide>

        <h2 id="your-first-week">Your First Week</h2>
        <p>
          During week one, you will shadow every daily procedure without taking ownership of
          any tasks. Your goal is to observe, ask questions, and build context.
        </p>

        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Focus Area</th>
              <th>Goal</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monday</td>
              <td>Alert triage process</td>
              <td>Understand how incoming SIEM alerts are categorized and prioritized</td>
            </tr>
            <tr>
              <td>Tuesday</td>
              <td>Ticket workflow</td>
              <td>Trace a ticket from creation through closure in Jira</td>
            </tr>
            <tr>
              <td>Wednesday</td>
              <td>Log analysis</td>
              <td>Read Splunk queries and understand how analysts hunt for anomalies</td>
            </tr>
            <tr>
              <td>Thursday</td>
              <td>Vulnerability reports</td>
              <td>Review a completed Nessus scan report with your mentor</td>
            </tr>
            <tr>
              <td>Friday</td>
              <td>Weekly report</td>
              <td>Help your mentor compile the weekly summary for the clinic lead</td>
            </tr>
          </tbody>
        </table>

        <Callout type="tip" title="Take Notes">
          Keep a personal log of questions, commands you see used, and processes that are
          unclear. Review it with your mentor daily. This becomes your personal runbook.
        </Callout>

        <h2 id="shadowing-a-senior-analyst">Shadowing a Senior Analyst</h2>
        <p>
          Shadowing is a core part of onboarding. You will observe your mentor handle real
          tasks and have opportunities to ask questions in real time.
        </p>

        <h3>Shadowing Guidelines</h3>
        <ul>
          <li><strong>Never touch a keyboard on a live system without explicit instruction</strong> from your mentor</li>
          <li>Ask questions between tasks, not during active incident response</li>
          <li>Document what you observe — your mentor may ask you to write the ticket summary</li>
          <li>If you see something that looks wrong or unusual, flag it quietly to your mentor</li>
          <li>Respect client confidentiality — what you see in the SOC stays in the SOC</li>
        </ul>

        <h3>What to Watch For</h3>
        <ul>
          <li>How analysts distinguish a true positive from a false positive</li>
          <li>The decision-making process for escalation</li>
          <li>How evidence is collected and preserved (chain of custody)</li>
          <li>Tone and language used when communicating with clients or stakeholders</li>
          <li>Which Splunk queries are used most frequently and why</li>
        </ul>

        <h2 id="your-first-independent-ticket">Your First Independent Ticket</h2>
        <p>
          After shadowing for one full week and completing the Module 1 training, your
          mentor will assign you a low-severity ticket to handle independently under supervision.
        </p>

        <Callout type="warning" title="Escalate When in Doubt">
          If at any point you are unsure how to proceed, stop and escalate to your mentor.
          An escalated ticket is never a failure — a mishandled incident is. The rule is:
          when in doubt, ask before acting.
        </Callout>

        <h3>Ticket Handling Process</h3>
        <ol>
          <li>Read the ticket fully before doing anything</li>
          <li>Acknowledge the ticket in Jira (change status to <em>In Progress</em>)</li>
          <li>Gather initial context (affected system, time range, source)</li>
          <li>Run relevant queries in Splunk to confirm the alert</li>
          <li>Document every action you take with timestamp and rationale</li>
          <li>Classify severity per the IR severity matrix</li>
          <li>If confirmed threat: escalate to senior analyst immediately</li>
          <li>If false positive: document reason and close with classification</li>
          <li>Write the ticket summary and have your mentor review before closing</li>
        </ol>

        <h2 id="communication-norms">Communication Norms</h2>
        <p>
          The clinic uses several communication channels. Use each appropriately.
        </p>

        <table>
          <thead>
            <tr>
              <th>Channel</th>
              <th>Purpose</th>
              <th>Response Time</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Slack #soc-alerts</td>
              <td>Real-time security alerts and escalations</td>
              <td>&lt;15 minutes during shifts</td>
            </tr>
            <tr>
              <td>Slack #general</td>
              <td>Team announcements, non-urgent questions</td>
              <td>Same business day</td>
            </tr>
            <tr>
              <td>Jira</td>
              <td>All ticket communication and documentation</td>
              <td>Per ticket SLA</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>Formal communication with clients or faculty</td>
              <td>24 hours</td>
            </tr>
            <tr>
              <td>Phone/text</td>
              <td>Critical incidents only (P1 response)</td>
              <td>Immediate</td>
            </tr>
          </tbody>
        </table>

        <Callout type="danger" title="Client Communication">
          Never communicate directly with a client organization without explicit approval
          from the Clinic Lead. All client-facing communication goes through the lead or
          designated liaison. This includes email, Slack, and phone.
        </Callout>

        <h2 id="first-30-days-checklist">First 30 Days Checklist</h2>
        <Checklist
          title="30-Day Onboarding Completion"
          items={[
            'Completed Environment Setup guide and all access verified',
            'Met assigned mentor and scheduled recurring check-ins',
            'Attended 5+ morning standups',
            'Shadowed mentor through full week of daily procedures',
            'Completed Training Module 1: Fundamentals',
            'Reviewed and understood Incident Response Playbook',
            'Read and understood all Security Policies',
            'Handled first independent ticket with mentor review',
            'Participated in a weekly report compilation',
            'Added to clinic Slack channels and Jira project',
            'Know the emergency escalation path by memory',
            'Reviewed Glossary for unfamiliar terms',
          ]}
        />

        <div className="quick-ref-grid" style={{ marginTop: '2rem' }}>
          {[
            { title: 'Daily Procedures', desc: 'The standard daily SOC workflow', href: '/operations/daily-procedures' },
            { title: 'IR Playbook', desc: 'Incident response step-by-step', href: '/playbooks/incident-response' },
            { title: 'Training Module 1', desc: 'Start with security fundamentals', href: '/training/fundamentals' },
          ].map((card) => (
            <Link key={card.href} href={card.href} style={{ textDecoration: 'none' }}>
              <div className="quick-ref-card">
                <div className="quick-ref-card-title">{card.title}</div>
                <div className="quick-ref-card-desc">{card.desc}</div>
                <div style={{ color: 'var(--tu-gold)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                  Read more →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
