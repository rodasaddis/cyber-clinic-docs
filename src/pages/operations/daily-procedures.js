import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { StepGuide, Step, Checklist } from '@/components/MDX/StepGuide';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Morning Startup', id: 'morning-startup' },
  { level: 2, text: 'Alert Triage', id: 'alert-triage' },
  { level: 2, text: 'Active Incident Monitoring', id: 'active-incident-monitoring' },
  { level: 2, text: 'Log Review', id: 'log-review' },
  { level: 2, text: 'Shift Handoff', id: 'shift-handoff' },
  { level: 2, text: 'End of Day', id: 'end-of-day' },
];

export default function DailyProceduresPage() {
  return (
    <Layout
      title="Daily Procedures"
      description="Step-by-step daily SOC operational workflow for clinic analysts"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="blue">Operations</Tag>
        <h1 className="page-title">Daily Procedures</h1>
        <p className="page-description">
          The complete daily workflow for clinic analysts. Follow this in sequence
          every shift. Do not skip steps — each depends on the previous.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 5, 2026</span>
          <span className="page-meta-item">· Est. shift time: 4 hours</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="info" title="Every Shift">
          This procedure applies to every shift — morning, afternoon, and evening.
          Evening shifts may skip the full log review and focus on active monitoring only.
        </Callout>

        <h2 id="morning-startup">Morning Startup</h2>
        <p>
          Begin every shift with a structured startup to establish situational awareness
          before handling any new alerts.
        </p>

        <StepGuide title="Startup Procedure (15–20 min)">
          <Step number={1} title="Log in and verify connectivity">
            Connect to VPN, log in to all systems: Splunk, Nessus, Jira. Verify all
            dashboards are loading with current data. If any system is unavailable,
            notify the clinic lead immediately before proceeding.
          </Step>
          <Step number={2} title="Read the shift handoff notes">
            Review the previous shift's handoff document in Jira (filter: label=handoff,
            today's date). Understand any open incidents, pending actions, or items
            requiring follow-up this shift.
          </Step>
          <Step number={3} title="Review open P1 and P2 tickets">
            Check for any active high-severity tickets. If any P1 tickets are open from
            the overnight period, escalate immediately to the clinic lead — do not wait
            for standup.
          </Step>
          <Step number={4} title="Attend morning standup (9:00 AM)">
            Provide a 2-minute status: open tickets from your last shift, any overnight
            anomalies spotted, priorities for today. Keep it factual and brief.
          </Step>
          <Step number={5} title="Update your Jira assignments">
            Move tickets assigned to you to <em>In Progress</em>. Assign any unowned
            alerts from overnight to the appropriate analyst.
          </Step>
        </StepGuide>

        <h2 id="alert-triage">Alert Triage</h2>
        <p>
          Alert triage is the core daily activity. Work through the alert queue systematically,
          classifying each alert before investigating.
        </p>

        <h3>Triage Decision Flow</h3>
        <ol>
          <li><strong>Receive alert</strong> — from Splunk SIEM, Nessus, or EDR platform</li>
          <li><strong>Initial classification</strong> — is this actionable or noise?</li>
          <li><strong>Context gathering</strong> — IP reputation, asset owner, baseline behavior</li>
          <li><strong>Severity assignment</strong> — P1 through P4 per the severity matrix</li>
          <li><strong>Action</strong> — investigate, escalate, or close as false positive</li>
          <li><strong>Document</strong> — every decision with rationale in the ticket</li>
        </ol>

        <h3>Common Alert Sources</h3>
        <table>
          <thead>
            <tr>
              <th>Source</th>
              <th>Alert Type</th>
              <th>Initial Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Splunk SIEM</td>
              <td>Behavioral anomalies, failed logins, exfiltration signatures</td>
              <td>Query event context in Splunk, check asset</td>
            </tr>
            <tr>
              <td>Nessus</td>
              <td>New vulnerabilities, config drift, open ports</td>
              <td>Verify asset, check CVSS score, check patch status</td>
            </tr>
            <tr>
              <td>EDR (CrowdStrike)</td>
              <td>Malware detections, suspicious process, lateral movement</td>
              <td>Isolate endpoint if P1, gather IOCs</td>
            </tr>
            <tr>
              <td>Email gateway</td>
              <td>Phishing attempts, malicious attachments</td>
              <td>Check if any users clicked, pull headers</td>
            </tr>
            <tr>
              <td>Firewall logs</td>
              <td>Blocked connections, policy violations</td>
              <td>Check source/destination reputation</td>
            </tr>
          </tbody>
        </table>

        <h3>Useful Splunk Queries</h3>
        <CodeBlock language="splunk" filename="Failed Login Detection">
{`index=windows EventCode=4625
| stats count by Account_Name, Source_Network_Address
| where count > 5
| sort -count`}
        </CodeBlock>

        <CodeBlock language="splunk" filename="Suspicious Outbound Connections">
{`index=firewall action=allowed dest_port=443
| lookup threat_intel_lookup dest_ip AS dest OUTPUT threat_category
| where isnotnull(threat_category)
| table _time, src_ip, dest_ip, dest_port, threat_category`}
        </CodeBlock>

        <CodeBlock language="splunk" filename="Large Data Transfer">
{`index=network
| stats sum(bytes_out) AS total_bytes BY src_ip
| where total_bytes > 500000000
| eval GB = round(total_bytes/1073741824, 2)
| sort -total_bytes`}
        </CodeBlock>

        <h2 id="active-incident-monitoring">Active Incident Monitoring</h2>
        <p>
          During your shift, maintain awareness of any active incidents being worked by
          other analysts. You may be called to assist or take over at any point.
        </p>

        <Callout type="danger" title="P1 Response">
          If you detect or are assigned a P1 (Critical) incident, stop all other work
          immediately. Call the clinic lead by phone — do not rely on Slack alone.
          Initiate the <a href="/playbooks/incident-response">Incident Response Playbook</a>.
        </Callout>

        <h3>Monitoring Dashboard Checklist</h3>
        <p>Check the following dashboards at least once per hour during your shift:</p>
        <ul>
          <li><strong>Splunk SOC Overview</strong> — alert volume, top talkers, anomaly score trend</li>
          <li><strong>EDR Console</strong> — active threats, isolated endpoints, detection count</li>
          <li><strong>Firewall Dashboard</strong> — blocked connection spikes, geo-anomalies</li>
          <li><strong>Nessus Scan Status</strong> — scheduled scans running or failed</li>
          <li><strong>Jira Queue</strong> — new unassigned tickets, SLA approaching</li>
        </ul>

        <h2 id="log-review">Log Review</h2>
        <p>
          Proactive log review (threat hunting) is performed during quiet periods between
          alert responses. Use this time to look for indicators that automated rules may miss.
        </p>

        <h3>Daily Log Review Targets</h3>
        <table>
          <thead>
            <tr>
              <th>Log Source</th>
              <th>What to Look For</th>
              <th>Time Span</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Windows Event Logs</td>
              <td>Admin logins, account creation, privilege escalation (4720, 4728, 4732)</td>
              <td>Past 24 hours</td>
            </tr>
            <tr>
              <td>DNS Logs</td>
              <td>High-frequency queries, newly seen domains, DGA patterns</td>
              <td>Past 24 hours</td>
            </tr>
            <tr>
              <td>VPN Access Logs</td>
              <td>Off-hours logins, new device IDs, geo-anomalies</td>
              <td>Past 24 hours</td>
            </tr>
            <tr>
              <td>Firewall Denied Traffic</td>
              <td>Repeated denials from internal hosts (C2 beaconing pattern)</td>
              <td>Past 24 hours</td>
            </tr>
            <tr>
              <td>Email Logs</td>
              <td>Unusual sending volumes, external forwarding rules, auto-forwards</td>
              <td>Past 24 hours</td>
            </tr>
          </tbody>
        </table>

        <h2 id="shift-handoff">Shift Handoff</h2>
        <p>
          At the end of your shift, document a handoff note before leaving. The incoming
          analyst depends on this to maintain continuity.
        </p>

        <Callout type="warning" title="Never Leave Without Handoff">
          Do not end your shift without completing and posting the handoff document.
          If you must leave suddenly, call your shift lead to verbally hand off open items.
        </Callout>

        <h3>Handoff Document Template</h3>
        <CodeBlock language="markdown" filename="Shift Handoff Template">
{`## Shift Handoff — [DATE] [SHIFT: Morning/Afternoon/Evening]
**Analyst:** [Your name]
**Shift:** [Start time] – [End time]

### Open Incidents
- [Ticket #] [P-level] [Brief description] — Status: [In Progress/Pending]
- [None if clear]

### Actions Taken This Shift
- [Brief log: queries run, tickets closed, escalations made]

### Alerts Triaged
- Total alerts reviewed: [N]
- True positives: [N]
- False positives: [N]
- Escalated: [N]

### Pending Actions for Next Shift
- [ ] [Specific follow-up required]
- [ ] [Check X at Y time]

### Notes
[Any contextual information the next analyst needs to know]`}
        </CodeBlock>

        <h2 id="end-of-day">End of Day</h2>
        <Checklist
          title="End of Shift Checklist"
          items={[
            'All alerts from this shift triaged and documented',
            'All open tickets updated with latest status',
            'Handoff document posted in Jira (label: handoff)',
            'Handoff posted in Slack #shift-handoffs',
            'No unresolved P1 or P2 tickets left without lead notification',
            'Splunk saved searches still running (not paused)',
            'Screen locked before leaving workstation',
            'Physical lab access badge secured',
          ]}
        />
      </div>
    </Layout>
  );
}
