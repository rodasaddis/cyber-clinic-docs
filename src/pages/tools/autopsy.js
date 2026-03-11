import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { StepGuide, Step, Checklist } from '@/components/MDX/StepGuide';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Lab Setup', id: 'lab-setup' },
  { level: 2, text: 'Creating a Case', id: 'creating-a-case' },
  { level: 2, text: 'Ingest Modules', id: 'ingest-modules' },
  { level: 2, text: 'Key Analysis Areas', id: 'key-analysis-areas' },
  { level: 2, text: 'Exporting Evidence', id: 'exporting-evidence' },
];

export default function AutopsyPage() {
  return (
    <Layout
      title="Autopsy Forensics Guide"
      description="Digital forensics case management and evidence analysis with Autopsy"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="teal">Forensics</Tag>
        <h1 className="page-title">Autopsy Digital Forensics</h1>
        <p className="page-description">
          Open-source digital forensics platform for disk image analysis, evidence review,
          deleted file recovery, and artifact extraction.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: January 20, 2026</span>
          <span className="page-meta-item">· Version: 4.21+</span>
          <span className="page-meta-item">· Lab 214 forensics workstation only</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="danger" title="Evidence Integrity — Chain of Custody">
          Before adding any evidence to an Autopsy case, verify the SHA-256 hash against
          the acquisition hash recorded during imaging. If hashes do not match, the evidence
          is inadmissible and the clinic lead must be notified immediately. Never work with
          the original drive — always analyze forensic copies.
        </Callout>

        <h2 id="lab-setup">Lab Setup</h2>
        <p>
          All forensic analysis must be performed on the dedicated forensics workstation
          in Lab 214. Do not install Autopsy on general clinic workstations.
        </p>

        <ul>
          <li>Book the forensics workstation via the clinic calendar</li>
          <li>Connect only write-protected media when adding evidence images</li>
          <li>Cases are stored on the local forensics drive (<code>D:\cases\</code>) — not shared drives</li>
          <li>After completing analysis, export your report to the shared evidence store, then close and archive the local case</li>
        </ul>

        <h3>Write Blocker</h3>
        <p>
          Always attach physical drives through the USB write blocker (stored in Lab 214
          supply cabinet). This prevents accidental modification of evidence. Verify the
          write blocker LED is showing write-protected status before connecting the drive.
        </p>

        <h2 id="creating-a-case">Creating a Case</h2>

        <StepGuide title="New Case Setup">
          <Step number={1} title="Launch Autopsy and create new case">
            Open Autopsy → New Case. Use the naming convention:
            <code>JIRA-[TICKET#]-[YYYY-MM-DD]</code> (e.g., <code>JIRA-SOC-1234-2026-03-10</code>).
            Base directory: <code>D:\cases\</code>
          </Step>
          <Step number={2} title="Add investigator information">
            In the case creation wizard, add: your name, badge/student ID, and the Jira ticket
            number as the case number. This metadata appears in all reports.
          </Step>
          <Step number={3} title="Add a data source">
            Click <strong>Add Data Source</strong>. Select the image type:
            <ul>
              <li><em>Disk Image or VM File</em> — for .E01, .dd, .img files</li>
              <li><em>Local Disk</em> — only if using with a write blocker</li>
              <li><em>Logical Files</em> — for a folder of files (not a full image)</li>
            </ul>
            Point to the forensic image file on the write-protected media.
          </Step>
          <Step number={4} title="Verify hash before proceeding">
            When prompted, enter the MD5 and SHA-256 hashes from the acquisition report.
            Autopsy will verify integrity before ingest. If verification fails, stop and
            notify the clinic lead.
          </Step>
          <Step number={5} title="Configure ingest modules">
            Select ingest modules based on the investigation type (see next section).
            For a general investigation, enable all standard modules. Ingest will take
            30 minutes to several hours depending on image size.
          </Step>
        </StepGuide>

        <h2 id="ingest-modules">Ingest Modules</h2>
        <p>
          Autopsy&apos;s ingest modules automatically extract artifacts from the evidence image.
          Enable the following based on investigation type:
        </p>

        <table>
          <thead>
            <tr>
              <th>Module</th>
              <th>What It Finds</th>
              <th>Enable For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Recent Activity</td>
              <td>Browser history, recent docs, downloads, run keys</td>
              <td>All investigations</td>
            </tr>
            <tr>
              <td>Hash Lookup</td>
              <td>Matches files against NSRL (known-good) and custom malware hashes</td>
              <td>All investigations</td>
            </tr>
            <tr>
              <td>File Type Identification</td>
              <td>Identifies files by signature, not extension (finds hidden types)</td>
              <td>All investigations</td>
            </tr>
            <tr>
              <td>Keyword Search</td>
              <td>Full-text search across all file content</td>
              <td>Insider threat, data theft, phishing</td>
            </tr>
            <tr>
              <td>Email Parser</td>
              <td>Extracts email from PST, OST, MBOX files</td>
              <td>Email-related incidents, phishing</td>
            </tr>
            <tr>
              <td>Embedded File Extractor</td>
              <td>Extracts files within archives, Office docs</td>
              <td>Malware, data theft</td>
            </tr>
            <tr>
              <td>EXIF Parser</td>
              <td>Metadata from images (camera, GPS, timestamps)</td>
              <td>Data leak, policy violations</td>
            </tr>
            <tr>
              <td>Windows Registry</td>
              <td>Registry hives — persistence, user activity, USB devices</td>
              <td>Malware, lateral movement</td>
            </tr>
            <tr>
              <td>Prefetch</td>
              <td>Windows prefetch files — program execution evidence</td>
              <td>Malware, insider threat</td>
            </tr>
          </tbody>
        </table>

        <h2 id="key-analysis-areas">Key Analysis Areas</h2>

        <h3>Windows Artifacts</h3>
        <p>
          After ingest, review these artifact categories in the left panel:
        </p>
        <ul>
          <li>
            <strong>Web Artifacts</strong> — browser history, downloads, cookies, search terms.
            Look for downloads of unusual file types or visits to hacker tool sites.
          </li>
          <li>
            <strong>Run Programs</strong> — programs that were executed (from prefetch, UserAssist, ShimCache).
            Confirms whether a suspicious file was actually run.
          </li>
          <li>
            <strong>Installed Programs</strong> — software present on the system. Check for
            remote access tools (TeamViewer, AnyDesk, ngrok) not approved by policy.
          </li>
          <li>
            <strong>OS Accounts</strong> — all user accounts. Look for new or unfamiliar accounts.
          </li>
          <li>
            <strong>USB Device Attached</strong> — history of connected USB devices, including
            serial numbers and connection timestamps.
          </li>
          <li>
            <strong>Recycle Bin</strong> — deleted files. Check for evidence of deliberate cleanup.
          </li>
        </ul>

        <h3>Timeline Analysis</h3>
        <p>
          Autopsy&apos;s Timeline feature (<strong>Tools → Timeline</strong>) shows a chronological
          view of all filesystem, registry, and web activity. Use this to:
        </p>
        <ul>
          <li>Establish when the compromise began (look for unusual activity spike)</li>
          <li>Confirm when specific files were created, accessed, or modified</li>
          <li>Identify gaps in activity (system may have been offline or wiped)</li>
          <li>Correlate actions to known attack stages</li>
        </ul>

        <h3>Keyword Search</h3>
        <CodeBlock language="text" filename="Useful Keyword Search Terms">
{`# Credential harvesting indicators
password
passwd
credential
admin123

# Exfiltration indicators
7z a (archiving command)
xcopy /s (bulk copy)
robocopy

# Persistence mechanisms
HKCU\Software\Microsoft\Windows\CurrentVersion\Run
schtasks /create
sc create

# Lateral movement tools
psexec
wmic /node
net use \\

# Data staging
%temp%
AppData\Roaming

# Common malware file names
svchost32.exe
winlogon32.exe
lsass_helper.exe`}
        </CodeBlock>

        <h2 id="exporting-evidence">Exporting Evidence</h2>

        <Checklist
          title="Evidence Export Checklist"
          items={[
            'Ingest complete and all modules finished',
            'Reviewed all flagged hits in hash lookup module',
            'Timeline exported as CSV for Jira attachment',
            'Relevant files tagged in Autopsy (right-click → Add Tag)',
            'Report generated: Generate Report → HTML Report',
            'Report stored in shared evidence drive with Jira ticket number',
            'SHA-256 hash of report calculated and recorded in ticket',
            'Any extracted malware samples handled per Malware Analysis Playbook',
            'Chain of custody documentation completed and signed',
            'Autopsy case archived to D:\\cases\\archive\\',
          ]}
        />

        <Callout type="tip" title="Report Generation">
          Generate the Autopsy HTML report before closing a case — it captures all your
          tagged artifacts, search hits, and findings in a format suitable for attaching
          to a Jira ticket or including in a formal forensic report. The HTML report
          includes a case summary, analyst details, and all tagged items.
        </Callout>
      </div>
    </Layout>
  );
}
