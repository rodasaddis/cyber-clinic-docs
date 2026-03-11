import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Splunk Basics', id: 'splunk-basics' },
  { level: 2, text: 'SPL Query Reference', id: 'spl-query-reference' },
  { level: 2, text: 'Detection Queries', id: 'detection-queries' },
  { level: 2, text: 'Dashboards & Alerts', id: 'dashboards--alerts' },
  { level: 2, text: 'Threat Hunting', id: 'threat-hunting' },
];

export default function SplunkPage() {
  return (
    <Layout
      title="Splunk SIEM Guide"
      description="Splunk query reference, detection searches, and dashboard guide for clinic analysts"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="red">SIEM</Tag>
        <h1 className="page-title">Splunk SIEM</h1>
        <p className="page-description">
          The clinic&apos;s central security information and event management (SIEM) platform.
          Splunk collects and indexes all log data for alerting, investigation, and hunting.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 7, 2026</span>
          <span className="page-meta-item">· Version: Enterprise 9.x</span>
          <span className="page-meta-item">· Access: Licensed — clinic systems only</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="info" title="Clinic Splunk URL">
          Access Splunk at <code>https://splunk.clinic.local:8000</code> — requires VPN.
          Default time range: Last 24 hours. Always adjust time range before investigating
          an incident.
        </Callout>

        <h2 id="splunk-basics">Splunk Basics</h2>

        <h3>Key Indexes</h3>
        <table>
          <thead>
            <tr>
              <th>Index</th>
              <th>Data Source</th>
              <th>Retention</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>index=windows</code></td><td>Windows Event Logs (all hosts)</td><td>90 days</td></tr>
            <tr><td><code>index=network</code></td><td>Firewall, proxy, flow data</td><td>90 days</td></tr>
            <tr><td><code>index=dns</code></td><td>DNS query logs</td><td>90 days</td></tr>
            <tr><td><code>index=syslog</code></td><td>Linux servers, network devices</td><td>90 days</td></tr>
            <tr><td><code>index=endpoint</code></td><td>CrowdStrike EDR events</td><td>90 days</td></tr>
            <tr><td><code>index=email</code></td><td>Email gateway logs</td><td>30 days</td></tr>
            <tr><td><code>index=vuln</code></td><td>Nessus scan results</td><td>1 year</td></tr>
          </tbody>
        </table>

        <h3>SPL (Search Processing Language) Basics</h3>
        <CodeBlock language="splunk" filename="SPL Fundamentals">
{`# Basic search structure
index=windows EventCode=4625
| stats count by Account_Name
| sort -count

# Time modifiers
index=windows earliest=-24h latest=now
index=windows earliest="2026-03-01 00:00:00" latest="2026-03-02 00:00:00"

# Field extraction
index=network
| rex field=_raw "src=(?<src_ip>\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})"

# Lookup enrichment
index=network
| lookup geoip clientip AS src_ip OUTPUT City, Country

# Subsearch
index=windows EventCode=4624
[ search index=windows EventCode=4625
  | stats count AS failures BY Account_Name
  | where failures > 10
  | fields Account_Name ]`}
        </CodeBlock>

        <h2 id="spl-query-reference">SPL Query Reference</h2>

        <h3>Common Commands</h3>
        <table>
          <thead>
            <tr>
              <th>Command</th>
              <th>Purpose</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>stats</code></td>
              <td>Aggregate statistics</td>
              <td><code>stats count by src_ip</code></td>
            </tr>
            <tr>
              <td><code>timechart</code></td>
              <td>Time-based statistics</td>
              <td><code>timechart count by EventCode</code></td>
            </tr>
            <tr>
              <td><code>table</code></td>
              <td>Display specific fields</td>
              <td><code>table _time, src_ip, dest_ip, action</code></td>
            </tr>
            <tr>
              <td><code>sort</code></td>
              <td>Order results</td>
              <td><code>sort -count</code> (descending)</td>
            </tr>
            <tr>
              <td><code>where</code></td>
              <td>Filter results</td>
              <td><code>where count &gt; 100</code></td>
            </tr>
            <tr>
              <td><code>eval</code></td>
              <td>Create calculated fields</td>
              <td><code>eval GB = bytes/1073741824</code></td>
            </tr>
            <tr>
              <td><code>rex</code></td>
              <td>Regex extraction</td>
              <td><code>rex "src=(?&lt;src_ip&gt;\d+\.\d+\.\d+\.\d+)"</code></td>
            </tr>
            <tr>
              <td><code>lookup</code></td>
              <td>Enrich with lookup table</td>
              <td><code>lookup threat_intel ip AS src OUTPUT malicious</code></td>
            </tr>
            <tr>
              <td><code>join</code></td>
              <td>Join with another search</td>
              <td><code>join type=inner src_ip [search index=threat]</code></td>
            </tr>
            <tr>
              <td><code>dedup</code></td>
              <td>Remove duplicates</td>
              <td><code>dedup Account_Name</code></td>
            </tr>
          </tbody>
        </table>

        <h2 id="detection-queries">Detection Queries</h2>

        <CodeBlock language="splunk" filename="Brute Force Detection">
{`index=windows EventCode=4625
| bucket _time span=5m
| stats count AS failed_logins BY _time, Account_Name, IpAddress
| where failed_logins >= 10
| eval alert = "Potential brute force: " . Account_Name . " from " . IpAddress
| table _time, alert, failed_logins`}
        </CodeBlock>

        <CodeBlock language="splunk" filename="Successful Login After Brute Force">
{`index=windows (EventCode=4625 OR EventCode=4624)
| bucket _time span=1h
| stats count(eval(EventCode=4625)) AS failures,
        count(eval(EventCode=4624)) AS successes
        BY _time, Account_Name, IpAddress
| where failures > 5 AND successes > 0
| eval risk = "Brute force success: " . failures . " failures then login"
| sort -failures`}
        </CodeBlock>

        <CodeBlock language="splunk" filename="Lateral Movement Detection (Pass-the-Hash)">
{`index=windows (EventCode=4624 OR EventCode=4648)
| where Logon_Type = "3" AND Authentication_Package = "NTLM"
| stats dc(host) AS hosts_accessed BY Account_Name
| where hosts_accessed > 3
| eval alert = Account_Name . " accessed " . hosts_accessed . " hosts via NTLM (possible PtH)"`}
        </CodeBlock>

        <CodeBlock language="splunk" filename="Data Exfiltration Detection">
{`index=network direction=outbound
| stats sum(bytes) AS total_bytes BY src_ip, dest_ip
| where total_bytes > 104857600
| eval GB = round(total_bytes/1073741824, 2)
| lookup asset_inventory ip AS src_ip OUTPUT hostname, owner
| sort -total_bytes
| table src_ip, hostname, owner, dest_ip, GB`}
        </CodeBlock>

        <CodeBlock language="splunk" filename="New Admin Account Creation">
{`index=windows EventCode=4720
| join Account_Name [search index=windows EventCode=4728
  | rename Member_Name AS Account_Name]
| eval alert = "New account " . Account_Name . " added to privileged group"
| table _time, alert, Subject_Account_Name`}
        </CodeBlock>

        <CodeBlock language="splunk" filename="PowerShell Execution Detection">
{`index=windows source="WinEventLog:Microsoft-Windows-PowerShell/Operational"
  EventCode=4104
| search ScriptBlockText="*IEX*" OR ScriptBlockText="*DownloadString*"
  OR ScriptBlockText="*Invoke-Expression*" OR ScriptBlockText="*-EncodedCommand*"
| table _time, host, UserID, ScriptBlockText
| sort -_time`}
        </CodeBlock>

        <CodeBlock language="splunk" filename="DNS Tunneling Detection">
{`index=dns
| eval query_len = len(query)
| stats count AS queries, avg(query_len) AS avg_len, dc(query) AS unique_queries
  BY src_ip, domain
| where queries > 100 AND avg_len > 40
| eval alert = "Possible DNS tunneling from " . src_ip . " to " . domain`}
        </CodeBlock>

        <h2 id="dashboards--alerts">Dashboards &amp; Alerts</h2>

        <h3>Key Dashboards</h3>
        <table>
          <thead>
            <tr>
              <th>Dashboard</th>
              <th>Purpose</th>
              <th>Check Frequency</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>SOC Overview</td><td>Alert volume, severity breakdown, open incidents</td><td>Hourly</td></tr>
            <tr><td>Authentication</td><td>Login failures, privileged logins, new accounts</td><td>Every 2 hours</td></tr>
            <tr><td>Network Traffic</td><td>Top talkers, geo anomalies, C2 indicators</td><td>Every 2 hours</td></tr>
            <tr><td>Vulnerability Tracker</td><td>Open critical/high vulns, patch status trend</td><td>Daily</td></tr>
            <tr><td>User Activity</td><td>After-hours access, large file transfers, admin use</td><td>Daily</td></tr>
          </tbody>
        </table>

        <h3>Creating Alerts</h3>
        <p>
          To create a Splunk alert from a search:
        </p>
        <ol>
          <li>Run the detection search and verify it returns expected results</li>
          <li>Click <strong>Save As → Alert</strong></li>
          <li>Set <em>Schedule</em>: Real-time or Cron (e.g., <code>*/5 * * * *</code> for every 5 minutes)</li>
          <li>Set <em>Trigger condition</em>: Number of results &gt; 0</li>
          <li>Set <em>Action</em>: Send email + create Jira ticket (via webhook)</li>
          <li>Name format: <code>[SEVERITY] Detection Name</code></li>
        </ol>

        <h2 id="threat-hunting">Threat Hunting</h2>
        <p>
          Threat hunting uses Splunk to proactively search for indicators not caught
          by automated rules. Run the following hunts weekly.
        </p>

        <CodeBlock language="splunk" filename="Hunt: Off-Hours Admin Logins">
{`index=windows EventCode=4624 Logon_Type=2
| eval hour = strftime(_time, "%H")
| eval is_offhours = if(hour < "07" OR hour > "19", "YES", "NO")
| where is_offhours = "YES"
| lookup admin_accounts Account_Name OUTPUT is_admin
| where is_admin = "true"
| table _time, Account_Name, Workstation_Name, IpAddress`}
        </CodeBlock>

        <CodeBlock language="splunk" filename="Hunt: Newly Seen External Destinations">
{`index=network dest_category=external
| stats min(_time) AS first_seen BY dest_ip
| where first_seen > relative_time(now(), "-7d@d")
| lookup geoip dest_ip OUTPUT Country, City
| lookup threat_intel ip AS dest_ip OUTPUT reputation
| sort -first_seen
| table first_seen, dest_ip, Country, City, reputation`}
        </CodeBlock>

        <CodeBlock language="splunk" filename="Hunt: Scheduled Task Abuse (Persistence)">
{`index=windows EventCode=4698
| eval task_path = TaskName
| where match(task_path, "\\\\Windows\\\\System32\\\\") = 0
| table _time, host, SubjectUserName, TaskName, TaskContent
| sort -_time`}
        </CodeBlock>

        <Callout type="tip" title="Save Effective Hunts as Alerts">
          When a threat hunt query finds something real, convert it into a scheduled alert.
          Document the hunt-to-alert conversion in Jira with the original incident reference
          so future analysts understand why the rule exists.
        </Callout>
      </div>
    </Layout>
  );
}
