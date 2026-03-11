import { useState } from 'react';
import Layout from '@/components/Layout/Layout';
import { Tag } from '@carbon/react';

const terms = [
  { term: 'APT', category: 'Threat', def: 'Advanced Persistent Threat. A sophisticated, long-term intrusion campaign, typically state-sponsored, focused on espionage or disruption rather than quick financial gain.' },
  { term: 'ARP', category: 'Network', def: 'Address Resolution Protocol. Maps IP addresses to MAC addresses on a local network. ARP spoofing is a common LAN attack.' },
  { term: 'ATT&CK', category: 'Framework', def: 'MITRE Adversarial Tactics, Techniques, and Common Knowledge. A curated framework documenting real-world attacker behaviors used for threat modeling and detection engineering.' },
  { term: 'AUP', category: 'Policy', def: 'Acceptable Use Policy. A formal policy defining permitted and prohibited uses of organizational technology resources.' },
  { term: 'C2 / C&C', category: 'Threat', def: 'Command and Control. Infrastructure used by attackers to communicate with compromised systems, issue instructions, and receive stolen data.' },
  { term: 'CERT', category: 'Org', def: 'Computer Emergency Response Team. An organization that coordinates responses to cybersecurity incidents, often at a national or sector level.' },
  { term: 'CIA Triad', category: 'Concept', def: 'Confidentiality, Integrity, Availability. The three foundational properties of information security. All security controls map to protecting one or more of these.' },
  { term: 'CISA', category: 'Org', def: 'Cybersecurity and Infrastructure Security Agency. U.S. federal agency responsible for national cybersecurity, infrastructure protection, and incident coordination.' },
  { term: 'CVSS', category: 'Vulnerability', def: 'Common Vulnerability Scoring System. A standardized framework for scoring the severity of software vulnerabilities on a 0.0–10.0 scale.' },
  { term: 'CVE', category: 'Vulnerability', def: 'Common Vulnerabilities and Exposures. A publicly disclosed list of cybersecurity vulnerabilities. Each CVE has a unique identifier (e.g., CVE-2024-12345).' },
  { term: 'DDoS', category: 'Attack', def: 'Distributed Denial of Service. An attack that overwhelms a target system with traffic from many sources, making it unavailable to legitimate users.' },
  { term: 'DGA', category: 'Malware', def: 'Domain Generation Algorithm. Malware technique that generates large numbers of domain names algorithmically to find C2 servers, evading domain blocklists.' },
  { term: 'DKIM', category: 'Email', def: 'DomainKeys Identified Mail. An email authentication method that uses cryptographic signatures to verify a message was sent by an authorized server for a domain.' },
  { term: 'DMARC', category: 'Email', def: 'Domain-based Message Authentication, Reporting and Conformance. An email policy mechanism that specifies how to handle messages failing SPF or DKIM checks.' },
  { term: 'DNS', category: 'Network', def: 'Domain Name System. The distributed system that translates human-readable domain names to IP addresses. Frequently abused for C2 and data exfiltration.' },
  { term: 'EDR', category: 'Tool', def: 'Endpoint Detection and Response. Security software on endpoints that monitors, detects, and responds to threats in real time. Clinic uses CrowdStrike.' },
  { term: 'FERPA', category: 'Compliance', def: 'Family Educational Rights and Privacy Act. U.S. law protecting the privacy of student education records. Applies to all TU student data handled by the clinic.' },
  { term: 'FIM', category: 'Security', def: 'File Integrity Monitoring. Security technology that detects unauthorized changes to files or configurations, often used to detect tampering or persistence.' },
  { term: 'HIPAA', category: 'Compliance', def: 'Health Insurance Portability and Accountability Act. U.S. law governing the protection of health information (PHI). Applies to healthcare client engagements.' },
  { term: 'IOC', category: 'Threat Intel', def: 'Indicator of Compromise. Observable artifacts associated with malicious activity — IP addresses, domain names, file hashes, registry keys, etc.' },
  { term: 'IR', category: 'Operations', def: 'Incident Response. The structured process for detecting, containing, eradicating, and recovering from security incidents.' },
  { term: 'JA3', category: 'Network', def: 'A method for fingerprinting TLS client connections based on the parameters in the TLS handshake. Used to identify malware clients even when traffic is encrypted.' },
  { term: 'Lateral Movement', category: 'Attack', def: 'Techniques attackers use to progressively move through a network after initial compromise, accessing additional systems and data.' },
  { term: 'LSASS', category: 'Windows', def: 'Local Security Authority Subsystem Service. Windows process that handles authentication. Frequently targeted by credential dumping tools (Mimikatz).' },
  { term: 'MISP', category: 'Tool', def: 'Malware Information Sharing Platform. Open-source threat intelligence platform for sharing, storing, and correlating IOCs and threat data.' },
  { term: 'MFA', category: 'Security', def: 'Multi-Factor Authentication. Authentication requiring two or more verification factors: something you know (password), have (token), or are (biometric).' },
  { term: 'MTTD', category: 'Metrics', def: 'Mean Time to Detect. Average time between when an attack begins and when it is detected by the security team. Key SOC performance metric.' },
  { term: 'MTTR', category: 'Metrics', def: 'Mean Time to Respond. Average time from detection of an incident to its containment/resolution. Another key SOC performance metric.' },
  { term: 'NDA', category: 'Legal', def: 'Non-Disclosure Agreement. Legal contract prohibiting disclosure of confidential information. All clinic members sign an NDA before beginning work.' },
  { term: 'NIST', category: 'Framework', def: 'National Institute of Standards and Technology. U.S. federal agency that publishes widely-used cybersecurity standards including the CSF and SP 800-61.' },
  { term: 'NXDOMAIN', category: 'Network', def: 'Non-Existent Domain. DNS response code indicating a queried domain does not exist. High volumes of NXDOMAIN responses can indicate DGA malware activity.' },
  { term: 'OSINT', category: 'Recon', def: 'Open-Source Intelligence. Information collected from publicly available sources — social media, news, public databases, etc. Used in reconnaissance and threat research.' },
  { term: 'P1/P2/P3/P4', category: 'Operations', def: 'Incident severity classifications. P1=Critical (active breach), P2=High (confirmed incident), P3=Medium (suspicious activity), P4=Low (false positive or informational).' },
  { term: 'PII', category: 'Data', def: 'Personally Identifiable Information. Data that can be used to identify an individual — name, SSN, address, email, phone number, etc. Requires special handling.' },
  { term: 'PHI', category: 'Data', def: 'Protected Health Information. Health information that identifies an individual. Protected under HIPAA. Requires strict access controls and breach notification.' },
  { term: 'Playbook', category: 'Operations', def: 'A documented, step-by-step procedure for responding to a specific type of security incident. Clinic playbooks are in the IR Playbooks section.' },
  { term: 'RBAC', category: 'Security', def: 'Role-Based Access Control. Access control model where permissions are assigned to roles, and users are assigned to roles based on their job function.' },
  { term: 'SIEM', category: 'Tool', def: 'Security Information and Event Management. A platform that collects, correlates, and analyzes log data from multiple sources to detect threats. Clinic uses Splunk.' },
  { term: 'SOC', category: 'Operations', def: 'Security Operations Center. A team (and the physical or virtual space) responsible for monitoring, detecting, and responding to cybersecurity threats.' },
  { term: 'SPF', category: 'Email', def: 'Sender Policy Framework. An email authentication method that specifies which mail servers are authorized to send email for a domain.' },
  { term: 'TTPs', category: 'Threat Intel', def: 'Tactics, Techniques, and Procedures. The specific methods and behaviors used by threat actors. Understanding TTPs enables proactive detection and hunting.' },
  { term: 'VPN', category: 'Network', def: 'Virtual Private Network. Encrypted tunnel for remote network access. The clinic VPN uses Cisco AnyConnect and requires Duo MFA.' },
  { term: 'Vulnerability', category: 'Vulnerability', def: 'A weakness in a system that could be exploited by a threat actor. Distinguished from a threat (the potential exploit) and risk (likelihood × impact).' },
  { term: 'Zero-day', category: 'Vulnerability', def: 'A vulnerability that is exploited before the vendor has released a patch. Named because defenders have had zero days to respond.' },
].sort((a, b) => a.term.localeCompare(b.term));

const categories = ['All', ...new Set(terms.map(t => t.category))].sort();
const categoryColors = {
  'Attack': 'red', 'Compliance': 'purple', 'Concept': 'blue', 'Data': 'teal',
  'Email': 'cyan', 'Framework': 'blue', 'Legal': 'gray', 'Malware': 'red',
  'Metrics': 'green', 'Network': 'blue', 'Ops': 'blue', 'Operations': 'blue',
  'Org': 'gray', 'Policy': 'purple', 'Recon': 'orange', 'Security': 'teal',
  'Threat': 'red', 'Threat Intel': 'orange', 'Tool': 'green', 'Vulnerability': 'purple',
  'Windows': 'gray',
};

export default function GlossaryPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = terms.filter(t => {
    const matchSearch = search === '' ||
      t.term.toLowerCase().includes(search.toLowerCase()) ||
      t.def.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || t.category === category;
    return matchSearch && matchCat;
  });

  return (
    <Layout title="Glossary" description="Cybersecurity terms and clinic-specific terminology" showTOC={false}>
      <div className="page-header">
        <Tag type="teal">Reference</Tag>
        <h1 className="page-title">Glossary</h1>
        <p className="page-description">
          Definitions for cybersecurity terms, acronyms, and Towson Cyber Clinic specific
          terminology. {terms.length} terms indexed.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 1, 2026</span>
        </div>
      </div>

      <div className="mdx-content">
        {/* Search & Filter */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <input
            type="search"
            placeholder="Search terms..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              flex: 1,
              minWidth: 200,
              padding: '0.5rem 0.75rem',
              background: 'var(--cds-layer)',
              border: '1px solid var(--cds-border-subtle)',
              borderRadius: '4px',
              color: 'var(--cds-text-primary)',
              fontSize: '0.875rem',
            }}
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            style={{
              padding: '0.5rem 0.75rem',
              background: 'var(--cds-layer)',
              border: '1px solid var(--cds-border-subtle)',
              borderRadius: '4px',
              color: 'var(--cds-text-primary)',
              fontSize: '0.875rem',
            }}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div style={{ fontSize: '0.8rem', color: 'var(--cds-text-secondary)', marginBottom: '1rem' }}>
          Showing {filtered.length} of {terms.length} terms
        </div>

        {/* Terms List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {filtered.map((t, i) => (
            <div
              key={t.term}
              id={t.term.toLowerCase().replace(/[^a-z0-9]/g, '-')}
              style={{
                padding: '1rem',
                borderBottom: i < filtered.length - 1 ? '1px solid var(--cds-border-subtle)' : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.375rem' }}>
                <span style={{ fontWeight: 700, fontSize: '1rem', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {t.term}
                </span>
                <Tag type={categoryColors[t.category] || 'gray'} size="sm">{t.category}</Tag>
              </div>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--cds-text-secondary)', lineHeight: 1.6 }}>
                {t.def}
              </p>
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--cds-text-secondary)' }}>
              No terms match your search.
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
