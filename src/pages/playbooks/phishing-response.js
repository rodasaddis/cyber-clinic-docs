import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { StepGuide, Step, Checklist } from '@/components/MDX/StepGuide';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Phishing Detection', id: 'phishing-detection' },
  { level: 2, text: 'Email Header Analysis', id: 'email-header-analysis' },
  { level: 2, text: 'Containment & Scope', id: 'containment--scope' },
  { level: 2, text: 'Link & Attachment Analysis', id: 'link--attachment-analysis' },
  { level: 2, text: 'User Communication', id: 'user-communication' },
  { level: 2, text: 'Response Checklist', id: 'response-checklist' },
];

export default function PhishingResponsePage() {
  return (
    <Layout
      title="Phishing Response Playbook"
      description="End-to-end phishing incident response: identification, analysis, and remediation"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="blue">Playbook v2.1</Tag>
        <h1 className="page-title">Phishing Response Playbook</h1>
        <p className="page-description">
          Updated March 2026. Covers phishing email identification, header analysis,
          scope determination, and remediation for all phishing severity levels.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 10, 2026</span>
          <span className="page-meta-item">· Version: 2.1</span>
          <span className="page-meta-item">· Most common incident type</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="warning" title="Severity Assessment">
          Before beginning this playbook, determine if any user clicked the link or opened
          the attachment. If yes: this is a potential P2 — open the{' '}
          <a href="/playbooks/incident-response">Incident Response Playbook</a> in parallel.
          If no: this is P3 — follow this playbook only.
        </Callout>

        <h2 id="phishing-detection">Phishing Detection</h2>
        <p>
          Phishing reports come from multiple sources. Handle each source differently.
        </p>

        <table>
          <thead>
            <tr>
              <th>Source</th>
              <th>Initial Action</th>
              <th>Initial Severity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>User report (phish@clinic.edu button)</td>
              <td>Retrieve original email from submission, begin header analysis</td>
              <td>P3 until click confirmed</td>
            </tr>
            <tr>
              <td>Email gateway alert</td>
              <td>Check if any copies delivered before block, check gateway logs</td>
              <td>P3</td>
            </tr>
            <tr>
              <td>User clicked link (reported or EDR alert)</td>
              <td>Begin IR playbook in parallel, isolate system if credentials entered</td>
              <td>P2</td>
            </tr>
            <tr>
              <td>Credential harvesting detected (SIEM)</td>
              <td>Immediate P2, isolate any affected accounts, force password reset</td>
              <td>P2</td>
            </tr>
          </tbody>
        </table>

        <StepGuide title="Initial Response Steps">
          <Step number={1} title="Retrieve the email">
            Pull the original email from the mail gateway quarantine or the user&apos;s mailbox.
            Save as .eml file for analysis. Do NOT open the email directly — use a text editor
            to view raw headers.
          </Step>
          <Step number={2} title="Create the incident ticket">
            Open Jira ticket with: subject line, sender address, date received, reporter name,
            initial severity. Attach the raw .eml file.
          </Step>
          <Step number={3} title="Determine delivery scope">
            Query the mail gateway: how many users received this email? Are there variants?
            Check for similar emails in the past 7 days. Document all recipients.
          </Step>
          <Step number={4} title="Check for clicks">
            Query proxy/web filter logs for connections to the phishing URL.
            Query email gateway click-tracking if enabled. Ask all recipients: did you click?
          </Step>
        </StepGuide>

        <h2 id="email-header-analysis">Email Header Analysis</h2>

        <CodeBlock language="python" filename="Email Header Parser">
{`#!/usr/bin/env python3
"""Parse email headers to identify phishing indicators."""
import email
import email.policy
from email.utils import parseaddr, getaddresses
import re

def analyze_email(eml_path: str):
    with open(eml_path, 'rb') as f:
        msg = email.message_from_binary_file(f, policy=email.policy.default)

    print("=== EMAIL HEADER ANALYSIS ===")
    print(f"From:     {msg.get('From')}")
    print(f"Reply-To: {msg.get('Reply-To', 'Not set')}")
    print(f"To:       {msg.get('To')}")
    print(f"Subject:  {msg.get('Subject')}")
    print(f"Date:     {msg.get('Date')}")

    # SPF/DKIM/DMARC authentication results
    auth_results = msg.get('Authentication-Results', '')
    print(f"\n=== AUTHENTICATION ===")
    for check in ['spf', 'dkim', 'dmarc']:
        match = re.search(rf'{check}=(\w+)', auth_results, re.IGNORECASE)
        result = match.group(1) if match else 'not found'
        status = "PASS" if result == 'pass' else f"FAIL ({result})"
        print(f"{check.upper()}: {status}")

    # Extract all URLs from body
    body = ""
    for part in msg.walk():
        if part.get_content_type() == 'text/html':
            body += part.get_content()
        elif part.get_content_type() == 'text/plain':
            body += part.get_content()

    urls = re.findall(r'https?://[^\s<>"\']+', body)
    print(f"\n=== URLS FOUND ({len(urls)}) ===")
    for url in set(urls):
        print(f"  {url}")

    # Check From vs Reply-To mismatch (common phishing indicator)
    from_addr = parseaddr(msg.get('From'))[1]
    reply_to = parseaddr(msg.get('Reply-To', ''))[1]
    if reply_to and from_addr != reply_to:
        print(f"\n[!] MISMATCH: From={from_addr}, Reply-To={reply_to}")

    return urls

if __name__ == "__main__":
    import sys
    urls = analyze_email(sys.argv[1])`}
        </CodeBlock>

        <h3>Authentication Checks</h3>
        <table>
          <thead>
            <tr>
              <th>Check</th>
              <th>What it Validates</th>
              <th>Fail = Phishing?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>SPF</td>
              <td>Sending server authorized to send for the domain</td>
              <td>Strong indicator (not definitive)</td>
            </tr>
            <tr>
              <td>DKIM</td>
              <td>Email was signed by the claimed sending domain</td>
              <td>Strong indicator if missing/invalid</td>
            </tr>
            <tr>
              <td>DMARC</td>
              <td>Domain policy for SPF/DKIM failures</td>
              <td>Fail means domain policy violated</td>
            </tr>
            <tr>
              <td>From vs Reply-To</td>
              <td>Mismatch often redirects replies to attacker</td>
              <td>Highly suspicious</td>
            </tr>
          </tbody>
        </table>

        <h2 id="containment--scope">Containment &amp; Scope</h2>

        <StepGuide title="Containment Steps">
          <Step number={1} title="Block the phishing email at the gateway">
            In the email gateway admin console, create a rule to block/quarantine all
            emails matching: same sender + same subject, or containing the phishing URL.
            Apply retroactively to inboxes if possible.
          </Step>
          <Step number={2} title="Remove from all inboxes">
            Use the mail admin tools to purge the phishing email from all user inboxes
            where it was delivered. In Microsoft 365: Content Search → Purge.
            In Google Workspace: Gmail toolbox Admin → Delete.
          </Step>
          <Step number={3} title="Block the phishing URL">
            Add the phishing URL and domain to the web filter blocklist.
            Block at DNS level and proxy level. Check for redirects and block those too.
          </Step>
          <Step number={4} title="Assess click victims">
            For each user who clicked: did they enter credentials? If yes: treat as
            account compromise — force password reset, revoke active sessions, check for
            MFA changes or forwarding rules added.
          </Step>
          <Step number={5} title="Check for account changes">
            For any account that may have been compromised, review in the past 24–48 hours:
            new email forwarding rules, MFA method changes, new OAuth app grants,
            password reset attempts. Revert any unauthorized changes.
          </Step>
        </StepGuide>

        <Callout type="danger" title="Credential Compromise">
          If any user entered credentials on a phishing site: force-reset their password
          immediately, revoke all active sessions, check for new MFA enrollments (may
          indicate MFA hijacking), and audit all actions taken in the account in the past 48 hours.
        </Callout>

        <h2 id="link--attachment-analysis">Link &amp; Attachment Analysis</h2>

        <Callout type="warning" title="Never Click Phishing Links Directly">
          Do not click phishing links from a production workstation. Use URLScan.io,
          VirusTotal, or the isolated analysis VM. Even &ldquo;safe&rdquo; preview tools can
          trigger analytics beacons that alert the attacker.
        </Callout>

        <CodeBlock language="bash" filename="URL Analysis (Safe Methods)">
{`# Check URL reputation without visiting (passive)
# 1. VirusTotal URL lookup (API)
curl -s "https://www.virustotal.com/api/v3/urls" \
  -X POST \
  -H "x-apikey: $VT_API_KEY" \
  -F "url=https://suspicious-site.example.com" | jq '.data.id'

# 2. URLScan.io submission
curl -s "https://urlscan.io/api/v1/scan/" \
  -H "API-Key: $URLSCAN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://suspicious-site.example.com","visibility":"private"}'

# 3. Domain age and registration info (WHOIS)
whois suspicious-site.example.com | grep -E '(Registered|Creation|Expiry|Registrar)'

# 4. Check DNS records
dig suspicious-site.example.com A
dig suspicious-site.example.com MX
dig suspicious-site.example.com NS

# 5. Check if domain was recently created (common phishing indicator)
# New domain + lookalike name = high confidence phishing`}
        </CodeBlock>

        <h3>Attachment Analysis</h3>
        <p>If the phishing email contains an attachment:</p>
        <ol>
          <li>Do not open the attachment on any production system</li>
          <li>Calculate the SHA-256 hash and search VirusTotal</li>
          <li>If malicious content confirmed: open the <a href="/playbooks/malware-analysis">Malware Analysis Playbook</a></li>
          <li>For Office documents: use <code>oletools</code> for macro analysis without execution</li>
        </ol>

        <CodeBlock language="bash" filename="Office Document Analysis (oletools)">
{`# Analyze Office document for macros without execution
pip install oletools

# Check for macros
olevba suspicious.docx

# Check for auto-execution macros
olevba --reveal suspicious.docx | grep -E '(AutoOpen|AutoClose|Document_Open|Shell|PowerShell|WScript)'

# Extract indicators from document metadata
olemeta suspicious.docx`}
        </CodeBlock>

        <h2 id="user-communication">User Communication</h2>

        <CodeBlock language="markdown" filename="User Notification Template">
{`Subject: Security Alert — Phishing Email Reported

Hi [Name / Team],

We are writing to let you know that a phishing email was recently identified
that may have been delivered to your inbox.

**Email details:**
- From: [Sender address]
- Subject: [Subject line]
- Date: [Date received]

**What you should do:**
1. Do NOT click any links or open any attachments in this email
2. If you already clicked a link or entered any information, reply to this
   email immediately and do not use your password until further notice
3. If you see the email in your inbox, do NOT forward it — our team will
   remove it from all mailboxes

We are actively investigating and have blocked this email at our systems.

If you have any questions or believe your account may be affected, contact
the security team at: soc@clinic.towson.edu or call [phone number].

Towson Cyber Clinic Security Team`}
        </CodeBlock>

        <h2 id="response-checklist">Response Checklist</h2>
        <Checklist
          title="Phishing Response Completion Checklist"
          items={[
            'Phishing email retrieved and saved as .eml',
            'Jira ticket created with initial details',
            'All email recipients identified',
            'Click/credential compromise assessment complete',
            'Email authentication results checked (SPF/DKIM/DMARC)',
            'Phishing URL analyzed safely (URLScan/VirusTotal)',
            'Phishing email blocked/quarantined at gateway',
            'Email purged from all user inboxes',
            'Phishing URL and domain blocked at web filter',
            'Any credential compromise handled (password reset, session revoke)',
            'Account changes reviewed and unauthorized changes reverted',
            'User notification sent to affected recipients',
            'Phishing indicators added to threat intel platform',
            'Splunk detection rules updated with phishing IOCs',
            'Ticket updated and closed with full timeline',
          ]}
        />
      </div>
    </Layout>
  );
}
