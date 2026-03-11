import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { StepGuide, Step, Checklist } from '@/components/MDX/StepGuide';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Phase 1: Detection & Analysis', id: 'phase-1-detection--analysis' },
  { level: 2, text: 'Phase 2: Containment', id: 'phase-2-containment' },
  { level: 2, text: 'Phase 3: Eradication', id: 'phase-3-eradication' },
  { level: 2, text: 'Phase 4: Recovery', id: 'phase-4-recovery' },
  { level: 2, text: 'Phase 5: Post-Incident Review', id: 'phase-5-post-incident-review' },
  { level: 2, text: 'Evidence Collection', id: 'evidence-collection' },
  { level: 2, text: 'Communication Templates', id: 'communication-templates' },
];

export default function IncidentResponsePage() {
  return (
    <Layout
      title="Incident Response Playbook"
      description="Step-by-step incident response procedures following NIST SP 800-61"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="red">Critical Playbook</Tag>
        <h1 className="page-title">Incident Response Playbook</h1>
        <p className="page-description">
          General-purpose incident response guide. Follow these phases in sequence.
          Version 3.1 — aligned with NIST SP 800-61 Rev. 2.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 10, 2026</span>
          <span className="page-meta-item">· Version: 3.1</span>
          <span className="page-meta-item">· Owner: SOC Lead</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="danger" title="Immediate Actions — P1 Incident">
          1. Call the Clinic Lead immediately (do not rely on Slack alone){'\n'}
          2. Do NOT power off the affected system — preserve volatile evidence{'\n'}
          3. Isolate the system from the network while preserving power{'\n'}
          4. Begin this playbook from Phase 1 while waiting for backup
        </Callout>

        <h2 id="phase-1-detection--analysis">Phase 1: Detection &amp; Analysis</h2>

        <StepGuide title="Detection & Analysis">
          <Step number={1} title="Confirm the incident">
            Verify the alert is a true positive. Check: Is the source a legitimate internal
            system? Does the behavior match known-good baselines? Correlate with at least
            two independent data sources before declaring an incident.
          </Step>
          <Step number={2} title="Assign severity">
            Use the severity matrix. When in doubt, classify higher — you can downgrade,
            but you cannot undo a missed critical incident.
            <ul>
              <li><strong>P1</strong>: Active breach, data exfiltration, ransomware execution</li>
              <li><strong>P2</strong>: Confirmed intrusion, malware detected, account compromise</li>
              <li><strong>P3</strong>: Suspicious activity with unconfirmed impact</li>
            </ul>
          </Step>
          <Step number={3} title="Create the incident ticket">
            Open a Jira ticket immediately with initial information. Use the IR ticket template.
            Set priority to match severity. This ticket is the official record — every action
            taken must be logged here with timestamp.
          </Step>
          <Step number={4} title="Notify per escalation path">
            P1/P2: Call the Clinic Lead now. P3: Post in #soc-alerts with ticket link.
            Do not wait until you have &ldquo;more information&rdquo; — notify first, investigate second.
          </Step>
          <Step number={5} title="Identify affected assets">
            Determine: Which systems are affected? What data is at risk? What is the blast
            radius? Map affected assets against the client&apos;s asset inventory. Document
            all findings in the ticket.
          </Step>
        </StepGuide>

        <h3>Initial Evidence Collection</h3>
        <p>
          Collect evidence in order of volatility (most volatile first). Do NOT reboot
          any affected system before collecting volatile evidence.
        </p>

        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Evidence Type</th>
              <th>Collection Method</th>
              <th>Volatility</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Running processes, network connections, logged-in users</td>
              <td>Live system commands (see below)</td>
              <td>Highest</td>
            </tr>
            <tr>
              <td>2</td>
              <td>RAM / memory dump</td>
              <td>Winpmem / DumpIt / avml</td>
              <td>High</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Running services, open files, clipboard</td>
              <td>Live system commands</td>
              <td>High</td>
            </tr>
            <tr>
              <td>4</td>
              <td>Filesystem artifacts (event logs, prefetch, MFT)</td>
              <td>Disk image or targeted collection</td>
              <td>Medium</td>
            </tr>
            <tr>
              <td>5</td>
              <td>Network logs, SIEM data</td>
              <td>Export from Splunk</td>
              <td>Low</td>
            </tr>
          </tbody>
        </table>

        <CodeBlock language="powershell" filename="Windows Live Evidence Collection">
{`# Collect to a timestamped directory on external media
$ts = Get-Date -Format "yyyyMMdd-HHmmss"
$out = "E:\evidence\$ts"
New-Item -ItemType Directory -Path $out -Force

# Running processes with parent info
Get-Process | Select-Object Name,Id,CPU,Path,StartTime |
  Export-Csv "$out\processes.csv" -NoTypeInformation

# Network connections with associated process
Get-NetTCPConnection | Select-Object LocalAddress,LocalPort,RemoteAddress,
  RemotePort,State,OwningProcess | Export-Csv "$out\netconn.csv" -NoTypeInformation

# Scheduled tasks (common persistence mechanism)
Get-ScheduledTask | Export-Csv "$out\scheduled-tasks.csv" -NoTypeInformation

# Recently modified files (last 24h)
Get-ChildItem C:\ -Recurse -ErrorAction SilentlyContinue |
  Where-Object { $_.LastWriteTime -gt (Get-Date).AddDays(-1) } |
  Select-Object FullName,LastWriteTime,Length |
  Export-Csv "$out\recent-files.csv" -NoTypeInformation

# Event logs (Security, System, Application)
wevtutil epl Security "$out\Security.evtx"
wevtutil epl System "$out\System.evtx"
wevtutil epl Application "$out\Application.evtx"

Write-Host "Evidence collected to $out"`}
        </CodeBlock>

        <CodeBlock language="bash" filename="Linux Live Evidence Collection">
{`#!/bin/bash
TS=$(date +%Y%m%d-%H%M%S)
OUT="/media/external/evidence/$TS"
mkdir -p "$OUT"

# Volatile data first
ps auxf > "$OUT/processes.txt"
netstat -antp > "$OUT/netstat.txt"
ss -tulnp > "$OUT/ss.txt"
who > "$OUT/logged-in-users.txt"
last -20 > "$OUT/last-logins.txt"
w > "$OUT/w.txt"

# Persistence mechanisms
crontab -l > "$OUT/crontab-root.txt" 2>/dev/null
cat /etc/cron* > "$OUT/cron-all.txt" 2>/dev/null
systemctl list-units --type=service > "$OUT/services.txt"

# Bash history (may be cleared by attacker)
cp ~/.bash_history "$OUT/bash-history.txt" 2>/dev/null

# Recent file modifications
find / -mmin -1440 -type f 2>/dev/null > "$OUT/recent-files.txt"

# Hash all collected files for integrity
sha256sum "$OUT"/* > "$OUT/HASHES.sha256"

echo "Evidence collected to $OUT"`}
        </CodeBlock>

        <h2 id="phase-2-containment">Phase 2: Containment</h2>

        <Callout type="warning" title="Preserve Before Containing">
          Complete volatile evidence collection (Phase 1) before isolating the system.
          Network isolation destroys some volatile evidence (active connections).
          The exception: if active data exfiltration is in progress, isolate immediately.
        </Callout>

        <StepGuide title="Containment Steps">
          <Step number={1} title="Short-term containment — isolate the system">
            Options in order of preference:
            <ol>
              <li>EDR-based isolation (CrowdStrike: right-click → Contain Host) — preserves evidence, maintains EDR visibility</li>
              <li>VLAN isolation via network switch ACL — contact SOC Lead for switch access</li>
              <li>Physical cable disconnect — last resort, loses network-based monitoring</li>
            </ol>
          </Step>
          <Step number={2} title="Identify and disable compromised accounts">
            In Active Directory or the relevant identity system: disable any accounts
            confirmed or suspected to be compromised. Do not delete — preserve for forensic analysis.
            Reset passwords after disabling.
          </Step>
          <Step number={3} title="Block IOCs at network perimeter">
            Add malicious IPs, domains, and hashes to firewall blocklists and EDR deny-lists.
            Document every IOC added with source and timestamp.
          </Step>
          <Step number={4} title="Preserve the image">
            Create a forensic image of the affected system drive before eradication.
            Use FTK Imager or dd. Store image on write-protected external media.
            Calculate and record SHA-256 hash of the image for chain of custody.
          </Step>
          <Step number={5} title="Identify scope of compromise">
            Threat hunt in Splunk for lateral movement from the affected system.
            Check for the same IOCs (hashes, IPs, registry keys) on other systems.
            Update the ticket with all systems confirmed or suspected affected.
          </Step>
        </StepGuide>

        <h2 id="phase-3-eradication">Phase 3: Eradication</h2>

        <StepGuide title="Eradication Steps">
          <Step number={1} title="Identify the root cause">
            Do not eradicate before understanding how the attacker gained access.
            If you remove malware without closing the entry point, re-infection is likely.
            Common entry points: phishing email, unpatched vulnerability, stolen credentials.
          </Step>
          <Step number={2} title="Remove malware and artifacts">
            Use EDR quarantine/removal for detected malware. Manually remove persistence
            mechanisms: scheduled tasks, registry run keys, startup folders, cron jobs,
            new user accounts, SSH keys, web shells.
          </Step>
          <Step number={3} title="Patch the vulnerability">
            Apply the patch or configuration change that closes the entry point before
            reconnecting the system to the network.
          </Step>
          <Step number={4} title="Reset all affected credentials">
            Force password reset for all accounts that were active on the compromised
            system. If a service account was compromised, rotate all secrets it had access to.
          </Step>
          <Step number={5} title="Validate eradication">
            Run EDR and AV scans. Check for persistence mechanisms. Verify IOCs are
            no longer present. Get a second analyst to independently verify before recovery.
          </Step>
        </StepGuide>

        <h2 id="phase-4-recovery">Phase 4: Recovery</h2>

        <StepGuide title="Recovery Steps">
          <Step number={1} title="Restore from clean backup">
            Restore the system from a backup taken before the compromise date (not after).
            Verify backup integrity before restoring. If no pre-compromise backup exists,
            rebuild from a clean image.
          </Step>
          <Step number={2} title="Validate restored system">
            Confirm all required services are running. Run vulnerability scan on restored
            system before reconnecting to production network. Check logs are flowing to SIEM.
          </Step>
          <Step number={3} title="Re-enable and monitor">
            Reconnect the system with enhanced monitoring. Create Splunk alerts for
            recurrence of the specific IOCs from this incident. Monitor closely for 72 hours.
          </Step>
          <Step number={4} title="Declare recovery">
            After 72 hours of clean monitoring, the Clinic Lead declares the incident
            recovered in the Jira ticket. Move ticket status to Resolved.
          </Step>
        </StepGuide>

        <h2 id="phase-5-post-incident-review">Phase 5: Post-Incident Review</h2>
        <p>
          Conduct a post-incident review within 5 business days of the incident being
          declared recovered. The review is blameless — the focus is process improvement.
        </p>

        <h3>Post-Incident Report Contents</h3>
        <ol>
          <li><strong>Incident timeline</strong> — chronological log of all events and actions</li>
          <li><strong>Root cause analysis</strong> — the chain of events that led to the incident</li>
          <li><strong>Impact assessment</strong> — systems affected, data at risk, business impact</li>
          <li><strong>Response effectiveness</strong> — what went well, what didn&apos;t</li>
          <li><strong>Lessons learned</strong> — specific, actionable improvements</li>
          <li><strong>Action items</strong> — concrete tasks with owners and due dates</li>
          <li><strong>Detection rule updates</strong> — new or modified rules to catch this faster</li>
        </ol>

        <h2 id="evidence-collection">Evidence Collection</h2>
        <h3>Chain of Custody</h3>
        <p>
          Every piece of evidence must have a documented chain of custody. Use the
          physical Evidence Tag form (in the clinic supply cabinet) for physical media.
          For digital evidence, document in the Jira ticket:
        </p>
        <ul>
          <li>What was collected (description, filename, size)</li>
          <li>When it was collected (timestamp with timezone)</li>
          <li>Who collected it (analyst name)</li>
          <li>How it was collected (tool, method)</li>
          <li>Where it is stored (path, location)</li>
          <li>Hash of the evidence file (SHA-256)</li>
        </ul>

        <h2 id="communication-templates">Communication Templates</h2>

        <CodeBlock language="markdown" filename="Initial Client Notification (P1)">
{`Subject: [URGENT] Security Incident Notification — [Client Name]

[Client Contact],

We are writing to inform you that at approximately [TIME] [TIMEZONE] on [DATE],
the Towson Cyber Clinic identified a security incident affecting [AFFECTED SYSTEM/DATA].

**Current status:** We have [contained/are actively containing] the incident.
[Affected systems] have been isolated from the network.

**What we know:**
- Incident type: [Brief description]
- Systems affected: [List]
- Data potentially affected: [Description or "Under investigation"]
- Initial detection method: [Alert source]

**Immediate actions taken:**
1. [Action 1]
2. [Action 2]

We will provide an update within [1/4] hours. If you need to reach us immediately:
[Clinic Lead Name] — [Phone number]

This communication is CONFIDENTIAL.

Towson University Cyber Clinic SOC
[Clinic Lead email]`}
        </CodeBlock>

        <Checklist
          title="Incident Response Completion Checklist"
          items={[
            'Incident ticket created with all required fields',
            'Severity assigned and escalation path followed',
            'Volatile evidence collected before containment',
            'System(s) isolated/contained',
            'Compromised accounts disabled and passwords reset',
            'IOCs blocked at perimeter',
            'Forensic image created and hashed',
            'Root cause identified',
            'Malware/artifacts removed',
            'Vulnerability patched before reconnecting',
            'System restored from clean backup',
            'Enhanced monitoring in place post-recovery',
            'Incident formally declared recovered in Jira',
            'Client notified per disclosure policy',
            'Post-incident report completed within 5 business days',
            'Detection rules updated based on findings',
            'Playbook updated with lessons learned',
          ]}
        />
      </div>
    </Layout>
  );
}
