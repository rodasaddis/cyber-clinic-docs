import { useState } from 'react';
import Layout from '@/components/Layout/Layout';
import { Tag } from '@carbon/react';
import { ChevronDown, ChevronUp } from '@carbon/icons-react';
import Link from 'next/link';

const faqs = [
  {
    category: 'Getting Started',
    q: 'How do I join the Towson Cyber Clinic?',
    a: 'Applications open at the start of each semester. Look for announcements in the CIS department and on the clinic\'s university page. The process involves a written application and a brief technical interview with the Clinic Lead.',
  },
  {
    category: 'Getting Started',
    q: 'What experience do I need to join?',
    a: 'You should have completed at least one security-related course (COSC 337 or equivalent). Practical experience is helpful but not required — the training program is designed to build skills from the ground up. Enthusiasm, reliability, and a willingness to learn are more important than prior experience.',
  },
  {
    category: 'Getting Started',
    q: 'How long does onboarding take?',
    a: 'Expect 2–3 hours for the Environment Setup guide, 1–2 days for access to be provisioned, and 2 weeks of shadowing before handling independent tickets. Most new members are fully operational within 3–4 weeks.',
  },
  {
    category: 'Getting Started',
    q: 'Do I get course credit for participating?',
    a: 'Participation may count as an independent study credit depending on your program and semester. Talk to your academic advisor and the Faculty Advisor to determine eligibility. Some members participate without credit.',
  },
  {
    category: 'Operations',
    q: 'What happens if I miss a shift?',
    a: 'Notify your shift lead at least 24 hours before a planned absence. Unplanned absences should be communicated as soon as possible. Two or more unexcused absences in a semester triggers a conduct review. The team depends on you — coverage gaps affect everyone.',
  },
  {
    category: 'Operations',
    q: 'Can I work remotely?',
    a: 'Yes, with lead approval for tasks that don\'t require physical lab access (log review, ticket documentation, report writing). Active incident response and forensics work must be done in person. You must be connected to the VPN for all remote clinic work.',
  },
  {
    category: 'Operations',
    q: 'What is the ticket SLA for P1 incidents?',
    a: 'P1 (Critical) incidents require a response within 15 minutes of detection and immediate phone notification to the Clinic Lead. P2 (High) requires acknowledgment within 1 hour. See the Severity Classifications in the Operations section for the full matrix.',
  },
  {
    category: 'Operations',
    q: 'Who should I call first during a P1 incident?',
    a: 'Call the Clinic Lead immediately. If there is no answer within 2 minutes, call the SOC Lead. If still no answer, call the Faculty Advisor. After calling, post in #soc-alerts on Slack and open a P1 Jira ticket. See the Emergency Contacts page for phone numbers (stored in Bitwarden).',
  },
  {
    category: 'Tools & Access',
    q: 'I cannot log into Splunk. What do I do?',
    a: 'First verify you are connected to the VPN (ping 10.20.0.1). If VPN is connected, check your credentials in the Bitwarden clinic vault. If credentials are correct and you still cannot log in, submit a Jira ticket assigned to the SOC Lead with the error message.',
  },
  {
    category: 'Tools & Access',
    q: 'Can I install new tools on clinic workstations?',
    a: 'No. All software on clinic-managed systems must be approved by the SOC Lead before installation. Submit a Jira ticket requesting approval with the tool name, version, purpose, and download source. Unauthorized software is a policy violation.',
  },
  {
    category: 'Tools & Access',
    q: 'Where are the license keys and shared credentials?',
    a: 'All shared credentials and license keys are in the clinic Bitwarden vault. You need access to the "Clinic Shared" collection. If you do not have access, submit a Jira access request to the SOC Lead.',
  },
  {
    category: 'Tools & Access',
    q: 'Can I use clinic tools (Nessus, Splunk) for personal projects?',
    a: 'No, without prior written approval from both the Clinic Lead and Faculty Advisor. Submit a request via Jira before starting any personal use. Unauthorized personal use of licensed tools is a policy violation.',
  },
  {
    category: 'Security & Policy',
    q: 'I accidentally clicked a suspicious link. What should I do?',
    a: 'Immediately disconnect your device from the network (pull the Ethernet cable or disable WiFi). Do NOT power off the device — this destroys volatile evidence. Then call the Clinic Lead or SOC Lead immediately. Do not try to investigate or fix it yourself. Quick action minimizes damage — there is no judgment for accidents, only for not reporting them.',
  },
  {
    category: 'Security & Policy',
    q: 'Can I discuss clinic incidents or clients on social media?',
    a: 'Never. All clinic work — incidents, clients, vulnerabilities, internal procedures — is confidential under the NDA you signed. This applies even after you leave the clinic. A general post like "worked on an interesting phishing case today" without any identifiable details is still a policy violation. When in doubt, say nothing.',
  },
  {
    category: 'Security & Policy',
    q: 'I noticed a policy violation by another member. What do I do?',
    a: 'Bring it to the Clinic Lead\'s attention privately. If the violation involves the Clinic Lead, go directly to the Faculty Advisor. You will not face retaliation for good-faith reports — the clinic has a zero-tolerance policy for retaliation.',
  },
  {
    category: 'Security & Policy',
    q: 'Can I take screenshots of client systems or data for my portfolio?',
    a: 'Absolutely not. Client data is confidential under the NDA and applicable regulations. Documenting, storing, or sharing client system information for personal use is a serious policy violation that could have legal consequences.',
  },
  {
    category: 'Training',
    q: 'Is there a deadline to complete the training modules?',
    a: 'Module 1 must be completed within your first two weeks. Module 2 is expected within the first semester. Module 3 is required only for members pursuing the Forensics Lead role. The Training Lead sends reminders and tracks progress.',
  },
  {
    category: 'Training',
    q: 'How do I mark a training module complete?',
    a: 'Add a completion comment to your Jira training ticket (created by the Training Lead at semester start), move the subtask to Done, and notify the Training Lead in Slack #training. Your mentor should also confirm the module assessment was completed.',
  },
  {
    category: 'Career',
    q: 'Will clinic experience help my job search?',
    a: 'Significantly. SOC analyst experience, hands-on work with enterprise tools (Splunk, Nessus, EDR), and incident response experience are highly valued by employers. Many clinic alumni have secured cybersecurity internships and full-time roles directly from their clinic experience. Document your clinic work carefully for your resume.',
  },
  {
    category: 'Career',
    q: 'Can I get a reference letter from the clinic?',
    a: 'Yes. The Clinic Lead and Faculty Advisor can provide references for members who have contributed meaningfully (minimum one semester in good standing). Request references at least 3 weeks before you need them.',
  },
];

const categories = ['All', ...new Set(faqs.map(f => f.category))];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      border: '1px solid var(--cds-border-subtle)',
      borderRadius: '6px',
      overflow: 'hidden',
      marginBottom: '0.5rem',
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem',
          background: open ? 'var(--cds-layer-selected)' : 'var(--cds-layer)',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--cds-text-primary)',
          textAlign: 'left',
          fontSize: '0.9rem',
          fontWeight: 500,
          gap: '1rem',
        }}
      >
        <span>{q}</span>
        {open ? <ChevronUp size={16} style={{ flexShrink: 0 }} /> : <ChevronDown size={16} style={{ flexShrink: 0 }} />}
      </button>
      {open && (
        <div style={{
          padding: '1rem',
          fontSize: '0.875rem',
          color: 'var(--cds-text-secondary)',
          lineHeight: 1.7,
          borderTop: '1px solid var(--cds-border-subtle)',
          background: 'var(--cds-background)',
        }}>
          {a}
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = faqs.filter(f => activeCategory === 'All' || f.category === activeCategory);

  return (
    <Layout title="FAQ" description="Frequently asked questions for Towson Cyber Clinic members" showTOC={false}>
      <div className="page-header">
        <Tag type="gray">Reference</Tag>
        <h1 className="page-title">Frequently Asked Questions</h1>
        <p className="page-description">
          Common questions from clinic members about operations, policies, tools, and training.
        </p>
        <div className="page-meta">
          <span className="page-meta-item">Last updated: March 1, 2026</span>
          <span className="page-meta-item">· {faqs.length} questions</span>
        </div>
      </div>

      <div className="mdx-content">
        {/* Category filter */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.375rem 0.875rem',
                borderRadius: '20px',
                border: '1px solid var(--cds-border-subtle)',
                background: activeCategory === cat ? 'var(--tu-gold)' : 'var(--cds-layer)',
                color: activeCategory === cat ? '#000' : 'var(--cds-text-primary)',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: activeCategory === cat ? 600 : 400,
                transition: 'all 0.15s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grouped FAQs */}
        {activeCategory === 'All'
          ? categories.filter(c => c !== 'All').map(cat => (
            <div key={cat} style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--tu-gold)' }}>
                {cat}
              </h2>
              {faqs.filter(f => f.category === cat).map(f => (
                <FAQItem key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          ))
          : filtered.map(f => <FAQItem key={f.q} q={f.q} a={f.a} />)
        }

        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          background: 'rgba(212,160,23,0.05)',
          border: '1px solid rgba(212,160,23,0.2)',
          borderRadius: '6px',
          fontSize: '0.875rem',
        }}>
          <strong>Don&apos;t see your question?</strong> Ask in Slack <code>#general</code> or submit a
          question to the Clinic Lead. If it&apos;s a common question, it will be added here.
          For urgent security issues, see the <Link href="/team/contacts" style={{ color: 'var(--tu-gold)' }}>Emergency Contacts</Link> page.
        </div>
      </div>
    </Layout>
  );
}
