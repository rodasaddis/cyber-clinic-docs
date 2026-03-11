import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Checklist } from '@/components/MDX/StepGuide';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Weekly Rhythm', id: 'weekly-rhythm' },
  { level: 2, text: 'Monday: Planning & Review', id: 'monday-planning--review' },
  { level: 2, text: 'Wednesday: Vulnerability Scans', id: 'wednesday-vulnerability-scans' },
  { level: 2, text: 'Friday: Weekly Report', id: 'friday-weekly-report' },
  { level: 2, text: 'Ongoing Maintenance', id: 'ongoing-maintenance' },
  { level: 2, text: 'Weekly Completion Checklist', id: 'weekly-completion-checklist' },
];

export default function WeeklyTasksPage() {
  return (
    <Layout
      title="Weekly Tasks"
      description="Recurring weekly reporting, scanning, and maintenance procedures"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="blue">Operations</Tag>
        <h1 className="page-title">Weekly Tasks</h1>
        <p className="page-description">
          Recurring weekly tasks beyond daily triage: vulnerability scans, report compilation,
          rule tuning, and team coordination.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 5, 2026</span>
          <span className="page-meta-item">· Applies to: Senior Analysts & SOC Lead</span>
        </div>
      </div>

      <div className="mdx-content">
        <h2 id="weekly-rhythm">Weekly Rhythm</h2>
        <p>
          Weekly tasks follow a consistent schedule. Predictability is a feature —
          stakeholders expect these deliverables on time. Missing a weekly task requires
          notifying the clinic lead with an explanation.
        </p>

        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Task</th>
              <th>Owner</th>
              <th>Deadline</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monday</td>
              <td>Review prior week metrics, set weekly priorities</td>
              <td>SOC Lead</td>
              <td>10:00 AM</td>
            </tr>
            <tr>
              <td>Tuesday</td>
              <td>SIEM rule review and tuning session</td>
              <td>Senior Analyst</td>
              <td>EOD</td>
            </tr>
            <tr>
              <td>Wednesday</td>
              <td>Scheduled vulnerability scans (Nessus)</td>
              <td>All analysts</td>
              <td>Scan launched by 9 AM</td>
            </tr>
            <tr>
              <td>Thursday</td>
              <td>Scan result review and ticket creation</td>
              <td>Assigned analyst</td>
              <td>EOD</td>
            </tr>
            <tr>
              <td>Friday</td>
              <td>Weekly summary report compiled and sent</td>
              <td>Senior Analyst</td>
              <td>4:00 PM</td>
            </tr>
          </tbody>
        </table>

        <h2 id="monday-planning--review">Monday: Planning &amp; Review</h2>
        <p>
          Monday morning is dedicated to reviewing the prior week and setting priorities.
          The SOC Lead facilitates a 30-minute planning session with all available analysts.
        </p>

        <h3>Agenda</h3>
        <ol>
          <li>Prior week alert volume and trend (up/down, notable changes)</li>
          <li>Open incidents and tickets — status update from owners</li>
          <li>Completed incidents — brief lessons-learned discussion</li>
          <li>This week priorities — any client deliverables, scheduled scans, new threats</li>
          <li>Shift coverage check — confirm schedule, any gaps to fill</li>
        </ol>

        <h3>Key Metrics to Review</h3>
        <table>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Source</th>
              <th>Target</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Total alerts triaged</td>
              <td>Splunk / Jira</td>
              <td>100% of alerts reviewed within SLA</td>
            </tr>
            <tr>
              <td>False positive rate</td>
              <td>Jira (closed as FP)</td>
              <td>&lt;40% (higher indicates tuning needed)</td>
            </tr>
            <tr>
              <td>Mean time to detect (MTTD)</td>
              <td>Splunk dashboard</td>
              <td>&lt;30 min for P1/P2</td>
            </tr>
            <tr>
              <td>Mean time to respond (MTTR)</td>
              <td>Jira ticket timestamps</td>
              <td>Within SLA per severity</td>
            </tr>
            <tr>
              <td>Open P1/P2 tickets</td>
              <td>Jira</td>
              <td>Zero open &gt;48 hours</td>
            </tr>
          </tbody>
        </table>

        <h2 id="wednesday-vulnerability-scans">Wednesday: Vulnerability Scans</h2>
        <p>
          Scheduled vulnerability scans are launched every Wednesday morning using
          Nessus Professional. Scans run against the full clinic-managed asset inventory.
        </p>

        <Callout type="warning" title="Scan Authorization">
          Nessus scans must only target systems in the approved asset inventory. Verify
          the target list in Nessus before launching any scan. Unauthorized scanning is
          a policy violation with serious consequences.
        </Callout>

        <h3>Scan Procedure</h3>
        <ol>
          <li>Log in to Nessus at <code>https://nessus.clinic.local:8834</code></li>
          <li>Open the <em>Weekly-Internal</em> scan template</li>
          <li>Verify target list matches the current asset inventory (check Jira ASSETS board)</li>
          <li>Launch scan — note start time in the weekly tracking sheet</li>
          <li>Monitor scan progress; escalate if scan fails or produces errors</li>
          <li>When complete (~4 hours), export results as PDF and CSV</li>
          <li>Store in the shared drive: <code>/reports/vuln/YYYY-MM-DD-weekly.pdf</code></li>
        </ol>

        <h3>Scan Review (Thursday)</h3>
        <p>
          Review scan results the following day and create Jira tickets for new findings:
        </p>
        <ul>
          <li><strong>Critical (CVSS 9.0–10.0)</strong> — Create P2 ticket, notify lead immediately</li>
          <li><strong>High (CVSS 7.0–8.9)</strong> — Create P3 ticket, assign to appropriate owner</li>
          <li><strong>Medium (CVSS 4.0–6.9)</strong> — Add to vulnerability backlog, review monthly</li>
          <li><strong>Low/Informational</strong> — Log in tracking sheet only, no ticket required</li>
        </ul>

        <CodeBlock language="bash" filename="Export Nessus Results via CLI">
{`# Export latest completed scan via Nessus API
SCAN_ID=15
API_KEY="your-nessus-api-key"
BASE_URL="https://nessus.clinic.local:8834"

# Initiate export
curl -k -X POST "$BASE_URL/scans/$SCAN_ID/export" \\
  -H "X-ApiKeys: accessKey=$API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"format":"pdf","chapters":"vuln_hosts_summary"}' \\
  | jq '.file'

# Check status and download when ready
curl -k "$BASE_URL/scans/$SCAN_ID/export/$FILE_ID/status" \\
  -H "X-ApiKeys: accessKey=$API_KEY"`}
        </CodeBlock>

        <h2 id="friday-weekly-report">Friday: Weekly Report</h2>
        <p>
          The weekly summary report is due by 4:00 PM every Friday. The senior analyst
          on shift compiles it using the standard template.
        </p>

        <h3>Report Sections</h3>
        <ol>
          <li><strong>Executive Summary</strong> — 2–3 sentence overview of the week's security posture</li>
          <li><strong>Alert Statistics</strong> — volume, severity breakdown, trend vs prior week</li>
          <li><strong>Incidents</strong> — brief narrative of any P1/P2 incidents, resolution status</li>
          <li><strong>Vulnerability Scan Results</strong> — summary of findings from Wednesday scan</li>
          <li><strong>Completed Tasks</strong> — tickets closed this week</li>
          <li><strong>Open Items</strong> — tickets carried over, expected resolution dates</li>
          <li><strong>Next Week</strong> — planned activities, scheduled scans, client deliverables</li>
        </ol>

        <CodeBlock language="markdown" filename="Weekly Report Template">
{`# Towson Cyber Clinic — Weekly Security Report
**Period:** [Monday date] – [Friday date]
**Prepared by:** [Analyst name]
**Reviewed by:** [SOC Lead name]

## Executive Summary
[2-3 sentences. Overall security posture this week. Any critical events.]

## Alert Statistics
| Metric | This Week | Last Week | Change |
|--------|-----------|-----------|--------|
| Total alerts | | | |
| P1 Critical | | | |
| P2 High | | | |
| P3 Medium | | | |
| P4 Low | | | |
| False positives | | | |

## Incidents
[List P1/P2 incidents with brief description and status]

## Vulnerability Scan Summary
[Wednesday scan summary — new criticals/highs found]

## Key Actions Completed
- [Action taken]

## Open Items
| Ticket | Severity | Description | Age | ETA |
|--------|----------|-------------|-----|-----|

## Next Week
- [Planned activities]`}
        </CodeBlock>

        <h3>Distribution List</h3>
        <p>Send the completed report via email to:</p>
        <ul>
          <li>Dr. [Faculty Advisor] — faculty.advisor@towson.edu</li>
          <li>Clinic Lead — clinicLead@towson.edu</li>
          <li>SOC Lead — socLead@towson.edu</li>
          <li>Cc: #weekly-reports Slack channel (post PDF)</li>
        </ul>

        <h2 id="ongoing-maintenance">Ongoing Maintenance</h2>
        <p>
          In addition to scheduled tasks, the following maintenance activities are performed
          on a rotating basis throughout the week:
        </p>

        <h3>SIEM Rule Tuning</h3>
        <p>
          If false positive rates exceed 40%, review detection rules contributing the most
          false positives. Adjust thresholds, add whitelists for known-good behavior,
          or suppress noisy rules pending a fix. Document all rule changes in Jira.
        </p>

        <h3>Threat Intelligence Updates</h3>
        <p>
          Update threat intelligence feeds every Tuesday. Check for new IOC feeds,
          review CISA alerts and ISAC bulletins. Add relevant IOCs to Splunk lookup tables.
        </p>

        <h3>Patch Status Review</h3>
        <p>
          Compare last week's vulnerability scan with the current week. Confirm that
          patches applied this week reduced the finding count. Follow up with system
          owners if critical patches are more than 72 hours overdue.
        </p>

        <h2 id="weekly-completion-checklist">Weekly Completion Checklist</h2>
        <Checklist
          title="Weekly Tasks Completion"
          items={[
            'Monday planning meeting held and notes in Jira',
            'Prior week metrics reviewed and documented',
            'Tuesday SIEM rule review completed',
            'Wednesday vulnerability scan launched on schedule',
            'Thursday scan results reviewed and tickets created',
            'All new critical/high vulnerabilities have Jira tickets',
            'Threat intelligence feeds updated',
            'Friday weekly report completed by 4 PM',
            'Weekly report distributed to all recipients',
            'Shift coverage for next week confirmed',
            'Any critical patches from scan results expedited',
          ]}
        />
      </div>
    </Layout>
  );
}
