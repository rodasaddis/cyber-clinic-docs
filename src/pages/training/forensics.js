import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import { Checklist } from '@/components/MDX/StepGuide';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Digital Forensics Principles', id: 'digital-forensics-principles' },
  { level: 2, text: 'Evidence Acquisition', id: 'evidence-acquisition' },
  { level: 2, text: 'File System Forensics', id: 'file-system-forensics' },
  { level: 2, text: 'Memory Forensics', id: 'memory-forensics' },
  { level: 2, text: 'Forensic Report Writing', id: 'forensic-report-writing' },
  { level: 2, text: 'Module 3 Assessment', id: 'module-3-assessment' },
];

export default function ForensicsPage() {
  return (
    <Layout
      title="Module 3: Digital Forensics"
      description="Evidence handling, Autopsy, memory analysis with Volatility, and forensic reporting"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="purple">Module 3 · Advanced</Tag>
        <h1 className="page-title">Module 3: Digital Forensics</h1>
        <p className="page-description">
          Advanced module covering forensic evidence handling, disk and memory analysis,
          and professional forensic report writing. Estimated time: ~5 hours.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: January 15, 2026</span>
          <span className="page-meta-item">· Duration: ~5 hours</span>
          <span className="page-meta-item">· Prerequisites: Modules 1 & 2</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="warning" title="Prerequisites">
          This module requires completing Modules 1 and 2 first. It also requires
          access to the forensics workstation in Lab 214 — contact the Forensics Lead
          to arrange a supervised lab session.
        </Callout>

        <h2 id="digital-forensics-principles">Digital Forensics Principles</h2>
        <p>
          Digital forensics is the application of scientific methods to collect, analyze,
          and present digital evidence in a legally defensible manner. Three core principles
          govern all forensic work:
        </p>

        <h3>Core Principles</h3>
        <table>
          <thead>
            <tr>
              <th>Principle</th>
              <th>Definition</th>
              <th>How We Apply It</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Integrity</strong></td>
              <td>Evidence must be preserved exactly as found — no modification</td>
              <td>Work only on forensic copies; hash everything; use write blockers</td>
            </tr>
            <tr>
              <td><strong>Authenticity</strong></td>
              <td>Evidence must be verifiably what it claims to be</td>
              <td>Document collection method; maintain hash chain; chain of custody</td>
            </tr>
            <tr>
              <td><strong>Reproducibility</strong></td>
              <td>Another examiner should reach the same conclusions from the same evidence</td>
              <td>Document every step; note tool versions; include screenshots</td>
            </tr>
          </tbody>
        </table>

        <h3>The Locard Exchange Principle</h3>
        <p>
          In physical forensics, every contact leaves a trace. Digitally: every action
          on a system leaves artifacts. The attacker&apos;s presence leaves traces in logs,
          timestamps, registry entries, and memory. Your job is to find them.
        </p>

        <h3>Order of Volatility</h3>
        <p>
          Collect evidence from most volatile (disappears soonest) to least volatile.
          Never power off a running system without first collecting volatile data.
        </p>

        <ol>
          <li>CPU registers, cache</li>
          <li>RAM (memory)</li>
          <li>Network connections, ARP tables, routing tables</li>
          <li>Running processes</li>
          <li>Open files and handles</li>
          <li>Disk (filesystem)</li>
          <li>Removable media</li>
          <li>Logs and audit data (may also be on disk)</li>
          <li>Physical configuration documentation</li>
        </ol>

        <h2 id="evidence-acquisition">Evidence Acquisition</h2>

        <h3>Disk Imaging</h3>
        <p>
          Always create a forensic image rather than working with the original. Use
          FTK Imager or <code>dd</code>/<code>dcfldd</code> for imaging.
        </p>

        <CodeBlock language="bash" filename="Disk Imaging with dcfldd">
{`# List available drives
lsblk
fdisk -l

# Image the drive with dcfldd (adds hashing)
dcfldd if=/dev/sdb of=/media/external/evidence.dd \
  hash=sha256 \
  hashlog=/media/external/evidence.sha256.log \
  bs=512 \
  conv=noerror,sync

# Verify the image hash matches
sha256sum /media/external/evidence.dd

# Mount image read-only for analysis (Linux)
mkdir /mnt/evidence
mount -o ro,loop,noexec /media/external/evidence.dd /mnt/evidence`}
        </CodeBlock>

        <CodeBlock language="powershell" filename="Memory Acquisition (Windows)">
{`# Option 1: Winpmem (recommended — open source)
# Download from github.com/Velocidex/WinPmem
winpmem_mini_x64_rc2.exe memory.aff4

# Option 2: DumpIt (simple, single executable)
DumpIt.exe /O memory.raw /T RAW

# Verify hash after acquisition
certutil -hashfile memory.raw SHA256

# Document: hostname, date/time, analyst name, tool version, hash`}
        </CodeBlock>

        <h3>Chain of Custody</h3>
        <p>
          Every piece of evidence must have a documented chain of custody. Use the
          physical CoC form (clinic supply cabinet) for physical media. For digital evidence,
          document in Jira:
        </p>
        <ul>
          <li>What: description, filename, size, file type</li>
          <li>When: date and time of collection (with timezone)</li>
          <li>Who: analyst name and role</li>
          <li>How: tool used, method, version</li>
          <li>Where: current storage location and path</li>
          <li>Hash: SHA-256 of the evidence file</li>
        </ul>

        <h2 id="file-system-forensics">File System Forensics</h2>
        <p>
          File system forensics examines the disk structure to find files, deleted content,
          and timeline artifacts.
        </p>

        <h3>Key Windows Artifacts</h3>
        <table>
          <thead>
            <tr>
              <th>Artifact</th>
              <th>Location</th>
              <th>What It Reveals</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Prefetch files</td>
              <td><code>C:\Windows\Prefetch\</code></td>
              <td>Programs executed, run count, last run time</td>
            </tr>
            <tr>
              <td>Windows Event Logs</td>
              <td><code>C:\Windows\System32\winevt\Logs\</code></td>
              <td>Security, system, application events</td>
            </tr>
            <tr>
              <td>Registry hives</td>
              <td><code>C:\Windows\System32\config\</code></td>
              <td>Persistence, user activity, connected devices</td>
            </tr>
            <tr>
              <td>Browser history</td>
              <td><code>%AppData%\...\History</code></td>
              <td>URLs visited, search queries, downloads</td>
            </tr>
            <tr>
              <td>LNK files</td>
              <td><code>%AppData%\Roaming\Microsoft\Windows\Recent\</code></td>
              <td>Recently accessed files (survives deletion)</td>
            </tr>
            <tr>
              <td>Shellbags</td>
              <td>Registry: <code>USRCLASS.DAT</code></td>
              <td>Folders accessed even if files deleted</td>
            </tr>
            <tr>
              <td>Amcache.hve</td>
              <td><code>C:\Windows\appcompat\Programs\</code></td>
              <td>Program execution and installation history</td>
            </tr>
            <tr>
              <td>$MFT</td>
              <td>Root of NTFS volume</td>
              <td>Master file table — all files including deleted</td>
            </tr>
          </tbody>
        </table>

        <h3>Timeline Analysis with Sleuth Kit</h3>
        <CodeBlock language="bash" filename="Create a Super-Timeline">
{`# Extract MFT timeline
fls -r -m "/" /media/external/evidence.dd > body.txt

# Create mactime timeline
mactime -b body.txt -d > timeline.csv

# Filter for a specific time range (e.g., day of compromise)
mactime -b body.txt -d -z UTC 2026-03-01 2026-03-02 > targeted-timeline.csv

# View with less
sort timeline.csv | less`}
        </CodeBlock>

        <h2 id="memory-forensics">Memory Forensics</h2>
        <p>
          Memory forensics analyzes RAM dumps to find running processes, network connections,
          injected code, and encryption keys that may not appear on disk.
        </p>

        <h3>Volatility 3 — Essential Commands</h3>
        <CodeBlock language="bash" filename="Volatility 3 Analysis">
{`# Profile identification (Volatility 3 auto-detects)
python3 vol.py -f memory.raw windows.info

# List running processes (with parent relationships)
python3 vol.py -f memory.raw windows.pstree

# Detect process injection (hollowing, DLL injection)
python3 vol.py -f memory.raw windows.malfind

# List network connections at time of capture
python3 vol.py -f memory.raw windows.netstat

# Dump a suspicious process for static analysis
python3 vol.py -f memory.raw windows.dumpfiles --pid 1234

# Command history (what was typed in cmd.exe)
python3 vol.py -f memory.raw windows.cmdline

# Registry hives (in-memory)
python3 vol.py -f memory.raw windows.registry.hivelist

# Extract NTLM hashes (credential access forensics)
python3 vol.py -f memory.raw windows.hashdump`}
        </CodeBlock>

        <h3>What to Look For</h3>
        <ul>
          <li><strong>Unusual parent-child process relationships</strong> — e.g., Word spawning PowerShell</li>
          <li><strong>Processes with no disk backing</strong> — injected shellcode lives in memory only</li>
          <li><strong>High-entropy memory regions</strong> — encrypted/packed code (malfind highlights these)</li>
          <li><strong>Known-bad process names with wrong paths</strong> — e.g., svchost.exe in C:\Temp\</li>
          <li><strong>Unexpected network connections</strong> — especially to external IPs from system processes</li>
        </ul>

        <h2 id="forensic-report-writing">Forensic Report Writing</h2>
        <p>
          A forensic report must be clear, factual, and defensible. It will be read by
          non-technical stakeholders and potentially by legal counsel.
        </p>

        <h3>Report Structure</h3>
        <ol>
          <li><strong>Executive Summary</strong> — non-technical overview of findings (1 page)</li>
          <li><strong>Case Information</strong> — case number, dates, examiner, tools used</li>
          <li><strong>Evidence List</strong> — all items examined with hashes and CoC reference</li>
          <li><strong>Methodology</strong> — what tools and techniques were used and why</li>
          <li><strong>Findings</strong> — detailed technical findings organized chronologically</li>
          <li><strong>Timeline</strong> — chronological reconstruction of events</li>
          <li><strong>Conclusions</strong> — what the evidence shows (factual, not speculative)</li>
          <li><strong>Appendices</strong> — raw data, screenshots, tool output</li>
        </ol>

        <Callout type="warning" title="Facts Only">
          Forensic reports must state facts, not opinions. Write: &ldquo;The file malware.exe was
          created at 14:32 UTC on March 10, 2026, as shown in the MFT record.&rdquo; Not:
          &ldquo;The attacker probably created malware.exe.&rdquo; If you speculate, label it explicitly
          as your analysis opinion, separate from the facts.
        </Callout>

        <h2 id="module-3-assessment">Module 3 Assessment</h2>

        <ol>
          <li>Why must you always work from a forensic copy rather than the original evidence?</li>
          <li>List the order of volatility from most to least. Why does this order matter in practice?</li>
          <li>You find prefetch files for an application called svchost32.exe. What does this tell you, and what would you do next?</li>
          <li>Write the Volatility 3 command to list all running processes with their parent processes from a Windows memory dump.</li>
          <li>What is the difference between Prefetch and Amcache? What does each artifact prove?</li>
          <li>A forensic report says &ldquo;the attacker accessed the file.&rdquo; What is wrong with this statement? How would you rewrite it?</li>
        </ol>

        <Checklist
          title="Module 3 Completion Checklist"
          items={[
            'Read all sections of this module',
            'Completed supervised lab session with Forensics Lead',
            'Successfully imaged a practice drive with dcfldd and verified hash',
            'Created a memory dump from a lab VM and analyzed with Volatility',
            'Navigated an Autopsy case and found at least 3 artifact types',
            'Created a timeline from MFT data using mactime',
            'Written a sample 1-page forensic report for review by Forensics Lead',
            'Answered all 6 module assessment questions with Forensics Lead',
            'Updated Jira training ticket as complete',
            'Notified Training Lead in #training',
          ]}
        />
      </div>
    </Layout>
  );
}
