import Layout from '@/components/Layout/Layout';
import Callout from '@/components/MDX/Callout';
import CodeBlock from '@/components/MDX/CodeBlock';
import { Tag } from '@carbon/react';

const headings = [
  { level: 2, text: 'Capture Setup', id: 'capture-setup' },
  { level: 2, text: 'Display Filters', id: 'display-filters' },
  { level: 2, text: 'Protocol Analysis', id: 'protocol-analysis' },
  { level: 2, text: 'Malware Traffic Analysis', id: 'malware-traffic-analysis' },
  { level: 2, text: 'Exporting Evidence', id: 'exporting-evidence' },
];

export default function WiresharkPage() {
  return (
    <Layout
      title="Wireshark Guide"
      description="Wireshark packet capture and analysis guide for clinic analysts"
      headings={headings}
    >
      <div className="page-header">
        <Tag type="blue">Network</Tag>
        <h1 className="page-title">Wireshark</h1>
        <p className="page-description">
          Network protocol analyzer for packet capture, traffic inspection, and incident
          investigation. Version 4.x — free and open source.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: February 10, 2026</span>
          <span className="page-meta-item">· Version: 4.x</span>
          <span className="page-meta-item">· License: GPL</span>
        </div>
      </div>

      <div className="mdx-content">
        <Callout type="warning" title="Capture Authorization">
          Packet capture must only be performed on authorized networks and for authorized
          systems. Capturing traffic on networks you do not own or manage without explicit
          written authorization is illegal. All captures for clinic work require a Jira ticket.
        </Callout>

        <h2 id="capture-setup">Capture Setup</h2>
        <p>
          Launch Wireshark and select the correct interface before starting a capture.
          Use promiscuous mode only when explicitly needed for network analysis.
        </p>

        <h3>Interface Selection</h3>
        <table>
          <thead>
            <tr>
              <th>Scenario</th>
              <th>Interface to Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monitor your own workstation traffic</td>
              <td>Local Ethernet or Wi-Fi adapter</td>
            </tr>
            <tr>
              <td>Monitor traffic from a specific subnet (SPAN port)</td>
              <td>Interface connected to the monitoring SPAN/mirror port</td>
            </tr>
            <tr>
              <td>Capture loopback (local services)</td>
              <td>Loopback (lo / Npcap Loopback)</td>
            </tr>
          </tbody>
        </table>

        <h3>Capture Filters (Before Capture)</h3>
        <CodeBlock language="wireshark" filename="Capture Filters (BPF Syntax)">
{`# Capture only traffic from/to specific host
host 192.168.1.100

# Capture only specific ports
port 80 or port 443 or port 53

# Capture traffic between two hosts
host 192.168.1.10 and host 192.168.1.20

# Capture DNS only
udp port 53

# Exclude multicast and broadcast (cleaner capture)
not broadcast and not multicast

# Capture from a specific subnet
net 192.168.1.0/24`}
        </CodeBlock>

        <h2 id="display-filters">Display Filters</h2>
        <p>
          Display filters are applied to an existing capture to narrow your view.
          These are more powerful than capture filters and use Wireshark&apos;s own syntax.
        </p>

        <CodeBlock language="wireshark" filename="Essential Display Filters">
{`# HTTP traffic only
http

# HTTPS (TLS) traffic
tls

# DNS queries and responses
dns

# Failed HTTP (4xx, 5xx)
http.response.code >= 400

# Show specific IP (either direction)
ip.addr == 192.168.1.100

# Show traffic from specific IP only
ip.src == 192.168.1.100

# Large packets (potential data exfil)
frame.len > 1400

# TCP SYN packets (connection attempts, port scans)
tcp.flags.syn == 1 and tcp.flags.ack == 0

# TCP RST (connections refused or reset)
tcp.flags.reset == 1

# Follow a specific TCP stream
tcp.stream eq 5

# HTTP POST requests (form submissions, uploads)
http.request.method == "POST"

# FTP commands
ftp

# SMB (lateral movement, file sharing)
smb or smb2

# Kerberos (auth analysis)
kerberos`}
        </CodeBlock>

        <h2 id="protocol-analysis">Protocol Analysis</h2>

        <h3>HTTP Traffic Analysis</h3>
        <p>
          Use <strong>Statistics → HTTP → Requests</strong> to get an overview of all HTTP
          requests. Use <strong>File → Export Objects → HTTP</strong> to extract files
          transferred over HTTP.
        </p>

        <CodeBlock language="wireshark" filename="HTTP Analysis Filters">
{`# Potential C2 beacon (regular intervals, small packets)
http.request and frame.len < 200

# User-agent strings (identify malware or unusual clients)
http.user_agent contains "curl" or http.user_agent contains "python"

# Suspicious URIs (common malware patterns)
http.request.uri contains ".php" or http.request.uri contains "cmd="

# POST with binary content (potential exfiltration)
http.request.method == "POST" and data`}
        </CodeBlock>

        <h3>DNS Analysis</h3>
        <CodeBlock language="wireshark" filename="DNS Analysis Filters">
{`# All DNS queries
dns.flags.response == 0

# Failed DNS (NXDOMAIN — domain doesn't exist, possible DGA)
dns.flags.rcode == 3

# Long domain names (common in DGA malware)
dns.qry.name matches "^.{40,}\\."

# DNS over unusual ports (DNS tunneling indicator)
dns and not (udp.port == 53 or tcp.port == 53)

# High query volume from single host (DGA or tunneling)
# Use Statistics → DNS to review query counts by host`}
        </CodeBlock>

        <h2 id="malware-traffic-analysis">Malware Traffic Analysis</h2>
        <p>
          When analyzing a capture from a potentially infected system, look for these
          behavioral patterns.
        </p>

        <h3>C2 Beaconing Indicators</h3>
        <ul>
          <li>Regular, periodic outbound connections to the same external IP (every 30s, 60s, etc.)</li>
          <li>Small, consistent packet sizes (beacons carry little data)</li>
          <li>Connections at unusual hours (overnight, weekends)</li>
          <li>HTTP requests with minimal headers or unusual user-agent strings</li>
          <li>JA3 TLS fingerprints matching known malware families</li>
        </ul>

        <h3>Identifying Beaconing</h3>
        <CodeBlock language="wireshark" filename="Beaconing Detection">
{`# Filter for outbound connections to external IPs
ip.dst != 192.168.0.0/16 and ip.dst != 10.0.0.0/8 and tcp.flags.syn == 1

# Then use Statistics → Conversations to see repeated connections
# Sort by "Packets" or "Duration" to identify high-frequency connections

# For timing analysis: Statistics → IO Graph
# Set X Axis to 1 second intervals, look for regular spikes`}
        </CodeBlock>

        <h3>TShark (Command Line)</h3>
        <CodeBlock language="bash" filename="TShark Analysis Commands">
{`# Top talkers by IP (potential exfiltration)
tshark -r capture.pcap -q -z conv,ip | head -20

# Extract all HTTP hosts
tshark -r capture.pcap -Y http.host -T fields -e http.host | sort | uniq -c | sort -rn

# Extract all DNS queries
tshark -r capture.pcap -Y dns.flags.response==0 -T fields -e dns.qry.name | sort | uniq -c | sort -rn

# Find large uploads (bytes sent > 1MB per session)
tshark -r capture.pcap -q -z conv,tcp | awk '$7 > 1000000 {print $0}' | head -20

# Extract certificates from TLS (for JA3 fingerprinting)
tshark -r capture.pcap -Y tls.handshake.type==11 -T fields -e x509sat.uTF8String

# Detect port scanning (many SYNs to sequential ports)
tshark -r capture.pcap -Y "tcp.flags.syn==1 && tcp.flags.ack==0" -T fields -e ip.src -e ip.dst -e tcp.dstport | awk '{count[$1" "$2]++} END {for(k in count) if(count[k]>50) print count[k], k}'`}
        </CodeBlock>

        <h2 id="exporting-evidence">Exporting Evidence</h2>
        <p>
          When using Wireshark captures as evidence in an incident, export and hash
          all relevant files before sharing.
        </p>

        <CodeBlock language="bash" filename="Evidence Export and Hashing">
{`# Export specific packets from a capture (tshark)
tshark -r full-capture.pcap -Y "ip.addr == 192.168.1.100" -w filtered-host.pcap

# Verify integrity after export
sha256sum full-capture.pcap
sha256sum filtered-host.pcap

# Export HTTP objects from GUI:
# File > Export Objects > HTTP > Save All

# Extract files by magic bytes (not just extension)
file extracted-*

# View pcap metadata
capinfos capture.pcap`}
        </CodeBlock>

        <Callout type="tip" title="Saving Filters">
          Save your commonly used display filters in Wireshark: Analyze → Display Filter
          Macros. Create macros for your most frequent searches (C2 detection, beaconing,
          exfiltration) to save time during active incidents.
        </Callout>
      </div>
    </Layout>
  );
}
