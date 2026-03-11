import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import CodeBlock from '@/components/MDX/CodeBlock';
import { StepGuide, Step } from '@/components/MDX/StepGuide';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Accessing Nessus', id: 'accessing-nessus' },
  { level: 2, text: 'Configuring Scans', id: 'configuring-scans' },
  { level: 2, text: 'Interpreting Results', id: 'interpreting-results' },
  { level: 2, text: 'Reporting', id: 'reporting' },
  { level: 2, text: 'API Usage', id: 'api-usage' },
];

export default function NessusPage() {
  return (
    <Layout
      title="Nessus Guide"
      description="Nessus vulnerability scanner configuration, scan management, and result analysis"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="purple">Vuln Scanning</Tag>
        <h1 className="page-title">Nessus Professional</h1>
        <p className="page-description">
          Vulnerability scanning platform for weekly asset assessments, compliance checks,
          and targeted investigations. Licensed — clinic systems only.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: February 10, 2026</span>
          <span className="page-meta-item">· Version: 10.x</span>
          <span className="page-meta-item">· Access: Licensed — requires SOC Lead approval</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="danger" title="Scan Authorization Required">
          Every Nessus scan must have a corresponding Jira ticket with the target list
          and approver documented before launch. Scanning systems not in the approved asset
          inventory is a policy violation. When in doubt — do not scan, ask first.
        </Callout>

        <h2 id="accessing-nessus">Accessing Nessus</h2>
        <p>
          Nessus is accessible via the web UI at <code>https://nessus.clinic.local:8834</code>.
          VPN connection required. Credentials are in the Bitwarden clinic vault under
          &ldquo;Nessus Professional.&rdquo;
        </p>

        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>Nessus Access Level</th>
              <th>Can Launch Scans</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>New Member</td><td>Read-only (view results)</td><td>No</td></tr>
            <tr><td>Analyst</td><td>Standard</td><td>Scheduled templates only</td></tr>
            <tr><td>Senior Analyst</td><td>Standard + can create policies</td><td>Yes</td></tr>
            <tr><td>SOC Lead</td><td>Admin</td><td>Yes (all)</td></tr>
          </tbody>
        </table>

        <h2 id="configuring-scans">Configuring Scans</h2>

        <h3>Scan Templates</h3>
        <p>Use the pre-configured scan templates — do not create custom scans without SOC Lead approval.</p>
        <table>
          <thead>
            <tr>
              <th>Template Name</th>
              <th>Purpose</th>
              <th>Schedule</th>
              <th>Credentials</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Weekly-Internal</td>
              <td>Full internal asset inventory scan</td>
              <td>Wednesdays 9 AM</td>
              <td>Credentialed (Windows/Linux)</td>
            </tr>
            <tr>
              <td>External-Perimeter</td>
              <td>External-facing surface scan</td>
              <td>Monthly (last Wednesday)</td>
              <td>Unauthenticated</td>
            </tr>
            <tr>
              <td>Targeted-Investigation</td>
              <td>Single host deep scan for incidents</td>
              <td>On-demand</td>
              <td>Credentialed</td>
            </tr>
            <tr>
              <td>Compliance-CIS</td>
              <td>CIS Benchmark compliance audit</td>
              <td>Quarterly</td>
              <td>Credentialed (admin)</td>
            </tr>
          </tbody>
        </table>

        <StepGuide title="Launching the Weekly Scan">
          <Step number={1} title="Verify the asset list">
            Open the ASSETS board in Jira. Confirm the Nessus scan target list matches
            the current approved asset inventory. Any new assets must be approved by the
            SOC Lead before being added to the scan scope.
          </Step>
          <Step number={2} title="Open the Weekly-Internal template">
            In Nessus, navigate to <strong>Scans → My Scans → Weekly-Internal</strong>.
            Click the launch button (play icon). Do not modify any settings before launching.
          </Step>
          <Step number={3} title="Record the launch time">
            Note the exact launch time in the weekly tracking sheet:
            <code>/reports/tracking/weekly-scans.xlsx</code>. Include: date, time, your name.
          </Step>
          <Step number={4} title="Monitor scan progress">
            Scans typically complete in 3–5 hours. Monitor the Nessus scan status page.
            If a scan fails or stalls, notify the SOC Lead and create a Jira incident ticket.
          </Step>
          <Step number={5} title="Export results when complete">
            When scan status shows &ldquo;Completed,&rdquo; export as PDF and CSV.
            Store in: <code>/reports/vuln/YYYY-MM-DD-weekly.{'{'}pdf,csv{'}'}</code>.
          </Step>
        </StepGuide>

        <h2 id="interpreting-results">Interpreting Results</h2>

        <h3>CVSS Score Reference</h3>
        <table>
          <thead>
            <tr>
              <th>Score</th>
              <th>Severity</th>
              <th>Clinic Priority</th>
              <th>Patch SLA</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>9.0 – 10.0</td>
              <td><strong style={{ color: '#da1e28' }}>Critical</strong></td>
              <td>P2 ticket, notify lead immediately</td>
              <td>24–48 hours</td>
            </tr>
            <tr>
              <td>7.0 – 8.9</td>
              <td><strong style={{ color: '#ff832b' }}>High</strong></td>
              <td>P3 ticket, assign to owner</td>
              <td>7 days</td>
            </tr>
            <tr>
              <td>4.0 – 6.9</td>
              <td><strong style={{ color: '#f1c21b' }}>Medium</strong></td>
              <td>Vulnerability backlog</td>
              <td>30 days</td>
            </tr>
            <tr>
              <td>0.1 – 3.9</td>
              <td><strong>Low</strong></td>
              <td>Tracking sheet only</td>
              <td>Next quarter</td>
            </tr>
            <tr>
              <td>0.0</td>
              <td>Informational</td>
              <td>Log and review</td>
              <td>N/A</td>
            </tr>
          </tbody>
        </table>

        <h3>False Positive Handling</h3>
        <p>
          Not every Nessus finding is a real vulnerability. Before creating a ticket, verify:
        </p>
        <ul>
          <li>Is the affected software/version actually installed? (Check asset directly)</li>
          <li>Has the patch already been applied? (Check patch management system)</li>
          <li>Is there a compensating control? (WAF, network segmentation, etc.)</li>
          <li>Is the vulnerability exploitable in the clinic&apos;s specific configuration?</li>
        </ul>
        <p>
          Document your false positive determination in the Nessus finding (Notes field)
          and in the Jira ticket. False positive acceptances require SOC Lead approval.
        </p>

        <h2 id="reporting">Reporting</h2>
        <p>
          The weekly vulnerability report is included in the Friday weekly summary.
          For client-facing reports, use the detailed Nessus PDF export as an attachment
          to the formal report.
        </p>

        <h3>Report Metrics</h3>
        <ul>
          <li><strong>Total findings by severity</strong> — this week vs last week</li>
          <li><strong>New findings</strong> — appeared this week for the first time</li>
          <li><strong>Resolved findings</strong> — no longer present vs last week</li>
          <li><strong>Trending</strong> — are vulnerabilities increasing or decreasing?</li>
          <li><strong>Aged criticals</strong> — any critical vulns open more than 48 hours</li>
        </ul>

        <h2 id="api-usage">API Usage</h2>
        <p>
          The Nessus API can be used for automated scan management and result extraction.
          API credentials are separate from UI credentials — stored in Bitwarden under
          &ldquo;Nessus API Key.&rdquo;
        </p>

        <CodeBlock language="python" filename="Nessus API — List and Launch Scans">
{`#!/usr/bin/env python3
"""Nessus API helper for clinic automation."""
import os
import requests
import json
from datetime import datetime

# Disable SSL verification for self-signed cert (clinic internal only)
import urllib3
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

NESSUS_URL = "https://nessus.clinic.local:8834"
ACCESS_KEY = os.environ["NESSUS_ACCESS_KEY"]
SECRET_KEY = os.environ["NESSUS_SECRET_KEY"]
HEADERS = {
    "X-ApiKeys": f"accessKey={ACCESS_KEY}; secretKey={SECRET_KEY}",
    "Content-Type": "application/json"
}

def list_scans():
    """List all available scans."""
    r = requests.get(f"{NESSUS_URL}/scans", headers=HEADERS, verify=False)
    r.raise_for_status()
    return r.json()["scans"]

def launch_scan(scan_id: int) -> int:
    """Launch a scan and return the scan UUID."""
    r = requests.post(f"{NESSUS_URL}/scans/{scan_id}/launch", headers=HEADERS, verify=False)
    r.raise_for_status()
    return r.json()["scan_uuid"]

def get_scan_status(scan_id: int) -> str:
    """Get current scan status."""
    r = requests.get(f"{NESSUS_URL}/scans/{scan_id}", headers=HEADERS, verify=False)
    r.raise_for_status()
    return r.json()["info"]["status"]

def export_scan(scan_id: int, output_path: str):
    """Export scan results as CSV."""
    # Request export
    r = requests.post(
        f"{NESSUS_URL}/scans/{scan_id}/export",
        headers=HEADERS,
        json={"format": "csv"},
        verify=False
    )
    r.raise_for_status()
    file_id = r.json()["file"]

    # Wait for export to be ready
    import time
    while True:
        status_r = requests.get(
            f"{NESSUS_URL}/scans/{scan_id}/export/{file_id}/status",
            headers=HEADERS, verify=False
        )
        if status_r.json()["status"] == "ready":
            break
        time.sleep(2)

    # Download
    dl = requests.get(
        f"{NESSUS_URL}/scans/{scan_id}/export/{file_id}/download",
        headers=HEADERS, verify=False
    )
    with open(output_path, "wb") as f:
        f.write(dl.content)
    print(f"Exported to {output_path}")

if __name__ == "__main__":
    scans = list_scans()
    for scan in scans:
        print(f"ID: {scan['id']:4} | Status: {scan['status']:12} | Name: {scan['name']}")`}
        </CodeBlock>
      </div>
    </Layout>
  );
}
