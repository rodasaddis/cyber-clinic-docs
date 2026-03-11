import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Checklist } from '@/components/MDX/StepGuide';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Workstation Hardening', id: 'workstation-hardening' },
  { level: 2, text: 'Password & Credential Hygiene', id: 'password--credential-hygiene' },
  { level: 2, text: 'Phishing Awareness', id: 'phishing-awareness' },
  { level: 2, text: 'Network Security', id: 'network-security' },
  { level: 2, text: 'Secure Coding Practices', id: 'secure-coding-practices' },
  { level: 2, text: 'Personal Security Hygiene', id: 'personal-security-hygiene' },
];

export default function BestPracticesPage() {
  return (
    <Layout
      title="Best Practices"
      description="Security hardening, credential hygiene, and phishing awareness guides"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="purple">Policy</Tag>
        <h1 className="page-title">Security Best Practices</h1>
        <p className="page-description">
          Practical security guidance for clinic members. These practices protect both
          clinic systems and your personal digital security.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: February 20, 2026</span>
          <span className="page-meta-item">· Read time: ~12 min</span>
        </div>
      </div>

      <div className="mdx-content">
        <h2 id="workstation-hardening">Workstation Hardening</h2>
        <p>
          A hardened workstation reduces your attack surface. These settings apply to
          all machines used for clinic work.
        </p>

        <h3>Windows Hardening Checklist</h3>
        <Checklist
          title="Windows Hardening"
          items={[
            'BitLocker full disk encryption enabled',
            'Windows Defender enabled (or clinic-approved AV)',
            'Windows Firewall enabled — all profiles (domain, private, public)',
            'UAC (User Account Control) set to default or higher',
            'Guest account disabled',
            'Remote Desktop disabled unless required',
            'PowerShell execution policy: RemoteSigned or AllSigned',
            'Audit logging enabled (logon events, policy changes, privilege use)',
            'Autorun disabled for all removable media',
            'SMBv1 disabled (Get-WindowsOptionalFeature -Online -FeatureName SMB1Protocol)',
          ]}
        />

        <CodeBlock language="powershell" filename="Windows Hardening Commands">
{`# Disable SMBv1
Set-SmbServerConfiguration -EnableSMB1Protocol $false -Force

# Enable audit logging
auditpol /set /category:"Logon/Logoff" /success:enable /failure:enable
auditpol /set /category:"Account Management" /success:enable /failure:enable
auditpol /set /category:"Policy Change" /success:enable /failure:enable

# Disable autorun
reg add "HKCU\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\Explorer" ^
  /v NoDriveTypeAutoRun /t REG_DWORD /d 255 /f

# Disable RDP (if not needed)
Set-ItemProperty -Path 'HKLM:\System\CurrentControlSet\Control\Terminal Server' ^
  -Name "fDenyTSConnections" -Value 1`}
        </CodeBlock>

        <h3>Linux Hardening Checklist</h3>
        <Checklist
          title="Linux / Ubuntu Hardening"
          items={[
            'Full disk encryption configured at install (LUKS)',
            'ufw (firewall) enabled and configured',
            'SSH root login disabled (PermitRootLogin no in sshd_config)',
            'SSH password auth disabled — key-based auth only',
            'Automatic security updates enabled (unattended-upgrades)',
            'Fail2ban installed and configured for SSH',
            'Auditd installed and running',
            'AppArmor or SELinux enforcing',
            'No world-writable files in sensitive directories',
            'ClamAV or Sophos for Linux AV scanning',
          ]}
        />

        <CodeBlock language="bash" filename="Linux Hardening Commands">
{`# Enable automatic security updates
sudo apt install unattended-upgrades -y
sudo dpkg-reconfigure -plow unattended-upgrades

# Disable SSH root login
sudo sed -i 's/^PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config
sudo sed -i 's/^PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config
sudo systemctl restart sshd

# Enable and configure firewall
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp comment 'SSH'
sudo ufw enable

# Install and configure fail2ban
sudo apt install fail2ban -y
sudo systemctl enable fail2ban --now`}
        </CodeBlock>

        <h2 id="password--credential-hygiene">Password &amp; Credential Hygiene</h2>

        <Callout type="danger" title="Never Reuse Passwords">
          Every account must have a unique password. A compromised password on one site
          must not be able to unlock any clinic system, personal email, or university account.
          Use Bitwarden to generate and store unique passwords for every account.
        </Callout>

        <h3>Password Requirements</h3>
        <table>
          <thead>
            <tr>
              <th>Account Type</th>
              <th>Minimum Length</th>
              <th>Complexity</th>
              <th>MFA Required</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bitwarden master</td>
              <td>20+ characters</td>
              <td>Passphrase recommended</td>
              <td>Yes (TOTP)</td>
            </tr>
            <tr>
              <td>Clinic system accounts</td>
              <td>16+ characters</td>
              <td>Upper, lower, digit, symbol</td>
              <td>Yes (Duo)</td>
            </tr>
            <tr>
              <td>TU NetID</td>
              <td>12+ characters</td>
              <td>Per TU policy</td>
              <td>Yes (Duo)</td>
            </tr>
            <tr>
              <td>Personal accounts</td>
              <td>12+ characters</td>
              <td>Upper, lower, digit</td>
              <td>Yes (where available)</td>
            </tr>
          </tbody>
        </table>

        <h3>MFA Best Practices</h3>
        <ul>
          <li><strong>Use TOTP apps</strong> (Duo Mobile, Authy) — not SMS for clinic accounts</li>
          <li><strong>Never share OTP codes</strong> — no legitimate service will ask for them via phone or email</li>
          <li><strong>Back up your TOTP seeds</strong> securely in Bitwarden or on paper in a safe place</li>
          <li><strong>Hardware keys</strong> (YubiKey) are preferred for the most sensitive accounts</li>
          <li>If your phone with TOTP is lost, report immediately to SOC Lead to reset accounts</li>
        </ul>

        <h2 id="phishing-awareness">Phishing Awareness</h2>
        <p>
          As security practitioners, we are often specifically targeted by threat actors
          who know we have privileged access. Apply heightened skepticism to all email.
        </p>

        <h3>Red Flags in Email</h3>
        <ul>
          <li>Sender domain that doesn&apos;t exactly match the claimed organization</li>
          <li>Urgency framing: &ldquo;Act now&rdquo;, &ldquo;Your account will be locked&rdquo;</li>
          <li>Request for credentials, MFA codes, or payment</li>
          <li>Unexpected attachments, especially Office files with macros</li>
          <li>Links with mismatched anchor text and destination URL</li>
          <li>Generic greeting (&ldquo;Dear User&rdquo;) from a supposedly known sender</li>
          <li>Request to bypass normal procedures &ldquo;just this once&rdquo;</li>
        </ul>

        <h3>Before Clicking Any Link</h3>
        <ol>
          <li>Hover over the link and verify the destination URL matches expectations</li>
          <li>Check the sending domain against known legitimate domains</li>
          <li>If in doubt, navigate directly to the site rather than clicking the link</li>
          <li>Submit suspicious emails to the clinic mailbox: <code>phishing-report@clinic.towson.edu</code></li>
        </ol>

        <Callout type="tip" title="Spear Phishing">
          As clinic members, you may be targeted by attackers who have researched your
          LinkedIn, GitHub, or university directory profile. A convincing email referencing
          your specific work is not proof of legitimacy — verify via a separate channel
          before acting on any unusual request.
        </Callout>

        <h2 id="network-security">Network Security</h2>

        <h3>Safe Network Practices</h3>
        <ul>
          <li><strong>Use VPN always</strong> when on untrusted networks (coffee shops, airports, home)</li>
          <li><strong>Never perform clinic work on public WiFi</strong> without VPN — even for &ldquo;quick checks&rdquo;</li>
          <li><strong>Avoid split tunneling</strong> — clinic VPN should route all traffic</li>
          <li><strong>DNS</strong> — use clinic DNS (10.20.0.1) when connected to VPN</li>
          <li>Report any unexpected network changes or new devices on clinic network segments</li>
        </ul>

        <h2 id="secure-coding-practices">Secure Coding Practices</h2>
        <p>
          Many clinic activities involve writing scripts and automation. Apply these
          principles to all code written for clinic use.
        </p>

        <CodeBlock language="python" filename="Secure Python Script Template">
{`#!/usr/bin/env python3
"""
Clinic script template with secure practices.
"""
import os
import logging
import subprocess
import shlex

# Never hardcode credentials
API_KEY = os.environ.get("CLINIC_API_KEY")
if not API_KEY:
    raise EnvironmentError("CLINIC_API_KEY not set in environment")

# Configure structured logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s %(levelname)s %(name)s: %(message)s'
)
logger = logging.getLogger(__name__)

def run_command(cmd: str, args: list[str]) -> str:
    """Run a command safely — never via shell=True with user input."""
    # GOOD: Use list-form args, never string interpolation with user data
    result = subprocess.run(
        [cmd] + args,  # Not: f"{cmd} {user_input}"
        capture_output=True,
        text=True,
        timeout=30,
        shell=False  # Never shell=True with untrusted input
    )
    if result.returncode != 0:
        logger.error("Command failed: %s", result.stderr)
        raise RuntimeError(f"Command failed with exit code {result.returncode}")
    return result.stdout`}
        </CodeBlock>

        <h3>Common Vulnerabilities to Avoid</h3>
        <ul>
          <li><strong>Hardcoded credentials</strong> — use environment variables or Bitwarden CLI</li>
          <li><strong>Shell injection</strong> — never use <code>shell=True</code> with untrusted input</li>
          <li><strong>Path traversal</strong> — validate and sanitize file paths from user input</li>
          <li><strong>Insecure deserialization</strong> — never <code>pickle.loads()</code> untrusted data</li>
          <li><strong>Logging sensitive data</strong> — never log passwords, tokens, or PII</li>
        </ul>

        <h2 id="personal-security-hygiene">Personal Security Hygiene</h2>
        <p>
          Your personal security posture affects the clinic. Compromised personal accounts
          can be used for social engineering or spear phishing attacks against the clinic.
        </p>

        <Checklist
          title="Personal Security Hygiene Audit"
          items={[
            'Bitwarden (or equivalent password manager) in use for all accounts',
            'No password reuse across any accounts',
            'MFA enabled on: Google, GitHub, LinkedIn, TU NetID, personal email',
            'Personal devices use full disk encryption',
            'Checked HaveIBeenPwned.com for your email addresses in the last 90 days',
            'Social media privacy settings reviewed — limit public professional info',
            'GitHub repositories checked for accidentally committed secrets',
            'Personal laptop screensaver lock set to 10 minutes or less',
          ]}
        />
      </div>
    </Layout>
  );
}
