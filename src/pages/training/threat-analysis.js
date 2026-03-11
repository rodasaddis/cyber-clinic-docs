import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Checklist } from '@/components/MDX/StepGuide';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'MITRE ATT&CK Framework', id: 'mitre-attck-framework' },
  { level: 2, text: 'Threat Intelligence', id: 'threat-intelligence' },
  { level: 2, text: 'Log Analysis', id: 'log-analysis' },
  { level: 2, text: 'Alert Triage Methodology', id: 'alert-triage-methodology' },
  { level: 2, text: 'Splunk for Analysts', id: 'splunk-for-analysts' },
  { level: 2, text: 'Module 2 Assessment', id: 'module-2-assessment' },
];

export default function ThreatAnalysisPage() {
  return (
    <Layout
      title="Module 2: Threat Analysis"
      description="MITRE ATT&CK, threat intelligence, log analysis, and alert triage"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="blue">Module 2 · Required</Tag>
        <h1 className="page-title">Module 2: Threat Analysis</h1>
        <p className="page-description">
          Building on Module 1, this module covers the MITRE ATT&CK framework, threat
          intelligence, log analysis, and structured alert triage. Estimated time: ~4 hours.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: January 15, 2026</span>
          <span className="page-meta-item">· Duration: ~4 hours</span>
          <span className="page-meta-item">· Prerequisite: Module 1 complete</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="warning" title="Prerequisite">
          Complete Module 1: Security Fundamentals before starting this module.
          This module builds directly on those concepts.
        </Callout>

        <h2 id="mitre-attck-framework">MITRE ATT&amp;CK Framework</h2>
        <p>
          The MITRE ATT&amp;CK (Adversarial Tactics, Techniques, and Common Knowledge) framework
          is the industry standard for describing attacker behavior. Every technique a real-world
          attacker uses is documented here with detection guidance.
        </p>

        <h3>ATT&amp;CK Tactics (Enterprise)</h3>
        <p>
          Tactics represent the attacker&apos;s goal at a given phase. These follow the typical
          attack lifecycle:
        </p>

        <table>
          <thead>
            <tr>
              <th>Tactic</th>
              <th>ID</th>
              <th>What the Attacker is Doing</th>
              <th>Detection Focus</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Reconnaissance</td><td>TA0043</td><td>Gathering information before attacking</td><td>External scanning, OSINT</td></tr>
            <tr><td>Initial Access</td><td>TA0001</td><td>Getting a foothold in the environment</td><td>Phishing, exploit detection</td></tr>
            <tr><td>Execution</td><td>TA0002</td><td>Running malicious code</td><td>PowerShell, process creation</td></tr>
            <tr><td>Persistence</td><td>TA0003</td><td>Maintaining access after reboots</td><td>Registry, scheduled tasks, services</td></tr>
            <tr><td>Privilege Escalation</td><td>TA0004</td><td>Gaining higher permissions</td><td>Token manipulation, UAC bypass</td></tr>
            <tr><td>Defense Evasion</td><td>TA0005</td><td>Avoiding detection</td><td>Log clearing, process injection</td></tr>
            <tr><td>Credential Access</td><td>TA0006</td><td>Stealing account credentials</td><td>LSASS access, Mimikatz, brute force</td></tr>
            <tr><td>Discovery</td><td>TA0007</td><td>Learning about the environment</td><td>Network scanning, system enumeration</td></tr>
            <tr><td>Lateral Movement</td><td>TA0008</td><td>Moving to other systems</td><td>Pass-the-hash, remote execution</td></tr>
            <tr><td>Collection</td><td>TA0009</td><td>Gathering data of interest</td><td>File access patterns, clipboard use</td></tr>
            <tr><td>Exfiltration</td><td>TA0010</td><td>Stealing data out of the environment</td><td>Large outbound transfers, DNS tunneling</td></tr>
            <tr><td>Impact</td><td>TA0040</td><td>Disrupting operations</td><td>Mass deletion, encryption, defacement</td></tr>
          </tbody>
        </table>

        <h3>Using ATT&amp;CK in Practice</h3>
        <p>
          When investigating an incident, map observed behaviors to ATT&amp;CK techniques.
          This provides a common language for reporting and helps identify detection gaps.
        </p>

        <CodeBlock language="text" filename="Example ATT&CK Mapping for a Phishing Incident">
{`Observed behavior               → ATT&CK Technique
─────────────────────────────────────────────────────
Phishing email received         → T1566.001 (Spearphishing Attachment)
Malicious macro executed        → T1204.002 (User Execution: Malicious File)
PowerShell download cradle      → T1059.001 (PowerShell)
Registry Run key added          → T1547.001 (Registry Run Keys / Startup Folder)
LSASS memory access             → T1003.001 (OS Credential Dumping: LSASS)
PsExec to other host            → T1021.002 (Remote Services: SMB/Windows Admin Shares)
Data archived to .7z            → T1560.001 (Archive Collected Data)
Uploaded to file.io             → T1048 (Exfiltration Over Alternative Protocol)`}
        </CodeBlock>

        <h2 id="threat-intelligence">Threat Intelligence</h2>
        <p>
          Threat intelligence (TI) is information about current threats that helps you
          detect and respond faster. The clinic uses structured TI through several sources.
        </p>

        <h3>Intelligence Types</h3>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Description</th>
              <th>Examples</th>
              <th>Use In SOC</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Strategic</td>
              <td>High-level trends, threat landscapes</td>
              <td>CISA advisories, threat reports</td>
              <td>Inform detection priorities</td>
            </tr>
            <tr>
              <td>Operational</td>
              <td>Specific campaigns and actor TTPs</td>
              <td>FireEye/Mandiant reports, ISAC bulletins</td>
              <td>Hunt for specific attack patterns</td>
            </tr>
            <tr>
              <td>Tactical</td>
              <td>Specific IOCs (IPs, domains, hashes)</td>
              <td>VirusTotal, AlienVault OTX, MISP</td>
              <td>Block and alert on known bad</td>
            </tr>
          </tbody>
        </table>

        <h3>IOC Lifecycle</h3>
        <p>
          IOCs have a lifecycle — they become stale as attackers change infrastructure.
          Treat old IOCs with lower confidence:
        </p>
        <ul>
          <li><strong>&lt;24 hours</strong> — Very high confidence, block immediately</li>
          <li><strong>1–7 days</strong> — High confidence, block and alert</li>
          <li><strong>7–30 days</strong> — Medium confidence, alert only</li>
          <li><strong>&gt;30 days</strong> — Low confidence, log only unless corroborated</li>
        </ul>

        <h2 id="log-analysis">Log Analysis</h2>
        <p>
          Log analysis is the primary skill of a SOC analyst. Every major attack leaves
          traces in logs — your job is to find them.
        </p>

        <h3>Key Windows Event IDs</h3>
        <table>
          <thead>
            <tr>
              <th>Event ID</th>
              <th>Description</th>
              <th>Why It Matters</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>4624</td><td>Successful logon</td><td>Baseline, track unusual times/sources</td></tr>
            <tr><td>4625</td><td>Failed logon</td><td>Brute force indicator</td></tr>
            <tr><td>4648</td><td>Logon using explicit credentials (runas)</td><td>Lateral movement, privilege abuse</td></tr>
            <tr><td>4672</td><td>Special privileges assigned to new logon</td><td>Admin logon tracking</td></tr>
            <tr><td>4688</td><td>Process created</td><td>Malware execution, suspicious child processes</td></tr>
            <tr><td>4698</td><td>Scheduled task created</td><td>Persistence mechanism</td></tr>
            <tr><td>4720</td><td>User account created</td><td>Unauthorized account creation</td></tr>
            <tr><td>4728</td><td>User added to security-enabled global group</td><td>Privilege escalation</td></tr>
            <tr><td>4776</td><td>NTLM authentication</td><td>Pass-the-hash detection</td></tr>
            <tr><td>7045</td><td>New service installed</td><td>Persistence/malware installation</td></tr>
          </tbody>
        </table>

        <h3>Log Analysis Approach</h3>
        <CodeBlock language="text" filename="Structured Log Analysis Process">
{`1. CONTEXT FIRST
   What system generated this? What is its normal function?
   Who owns it? What does it normally communicate with?

2. ESTABLISH BASELINE
   What is normal for this system at this time of day?
   Compare to 7-day average: is this activity unusual?

3. FIND THE ANOMALY
   What is different? Unusual time? Unusual source? Unusual volume?
   New binary hash? First-time-seen domain?

4. CORROBORATE
   Can you see this event in at least 2 independent log sources?
   Does Splunk, EDR, AND network logs all show this?

5. SCOPE
   Is this isolated to one system or multiple?
   Are there related events before and after?

6. CONCLUDE
   True positive → create/escalate ticket
   False positive → document why and close
   Uncertain → escalate to senior analyst`}
        </CodeBlock>

        <h2 id="alert-triage-methodology">Alert Triage Methodology</h2>
        <p>
          Triage is the process of rapidly assessing a large number of alerts to prioritize
          the most important ones. Use the following structured approach:
        </p>

        <h3>The OODA Loop for Alert Triage</h3>
        <ul>
          <li><strong>Observe</strong> — what does the raw alert data show?</li>
          <li><strong>Orient</strong> — how does this fit into the broader picture? Known threat? Normal behavior?</li>
          <li><strong>Decide</strong> — true positive requiring action, or false positive to close?</li>
          <li><strong>Act</strong> — respond, escalate, or document and close</li>
        </ul>

        <h3>Alert Prioritization Matrix</h3>
        <table>
          <thead>
            <tr>
              <th>Alert Confidence</th>
              <th>Potential Impact</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>High confidence (IOC match)</td>
              <td>High (PII, critical system)</td>
              <td><strong style={{ color: '#da1e28' }}>Immediate action</strong></td>
            </tr>
            <tr>
              <td>High confidence</td>
              <td>Low (non-critical system)</td>
              <td><strong style={{ color: '#ff832b' }}>Investigate this shift</strong></td>
            </tr>
            <tr>
              <td>Low confidence (behavioral)</td>
              <td>High (critical system)</td>
              <td><strong style={{ color: '#ff832b' }}>Investigate this shift</strong></td>
            </tr>
            <tr>
              <td>Low confidence</td>
              <td>Low</td>
              <td><strong style={{ color: '#0f62fe' }}>Review if time permits</strong></td>
            </tr>
          </tbody>
        </table>

        <h2 id="splunk-for-analysts">Splunk for Analysts</h2>
        <p>
          This module covers the Splunk concepts every analyst must know. For the full
          Splunk query reference, see the <a href="/tools/splunk">Splunk SIEM tool guide</a>.
        </p>

        <h3>The Three Most Important SPL Commands</h3>
        <CodeBlock language="splunk" filename="Must-Know SPL">
{`# 1. stats — aggregate and count
index=windows EventCode=4625
| stats count by Account_Name, src_ip
| sort -count

# 2. timechart — see trends over time
index=network
| timechart span=1h count by action

# 3. where — filter on computed values
index=windows EventCode=4625
| stats count BY Account_Name
| where count > 20`}
        </CodeBlock>

        <h2 id="module-2-assessment">Module 2 Assessment</h2>

        <ol>
          <li>An alert fires: &ldquo;PowerShell executed with encoded command.&rdquo; Map this to the MITRE ATT&CK framework. Which tactic and technique?</li>
          <li>You have 50 alerts in the queue. Two are from confirmed malicious IPs, one involves an admin account, and 47 are low-confidence firewall blocks. How do you prioritize?</li>
          <li>What Windows Event ID would you look for to detect a new scheduled task being created?</li>
          <li>Write a Splunk query to find accounts with more than 10 failed logins in the past hour.</li>
          <li>An IOC (IP address) was added to the threat intel feed 45 days ago. A system in your environment is connecting to it. What is your confidence level and next action?</li>
          <li>Explain the OODA loop as it applies to alert triage.</li>
        </ol>

        <Checklist
          title="Module 2 Completion Checklist"
          items={[
            'Read all sections of this module',
            'Can map at least 5 common attack behaviors to ATT&CK techniques',
            'Understand the three types of threat intelligence and when to use each',
            'Know the 10 key Windows Event IDs by memory',
            'Completed the 6-step log analysis exercise with mentor',
            'Written and tested at least 3 Splunk queries from scratch',
            'Answered all 6 module assessment questions with mentor',
            'Updated Jira training ticket as complete',
            'Notified Training Lead in #training',
          ]}
        />
      </div>
    </Layout>
  );
}
