export const navigation = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    href: '/getting-started',
    icon: 'Rocket',
    items: [
      { label: 'Overview', href: '/getting-started' },
      { label: 'Environment Setup', href: '/getting-started/setup' },
      { label: 'First Steps', href: '/getting-started/first-steps' },
    ],
  },
  {
    id: 'operations',
    label: 'Clinic Operations',
    href: '/operations',
    icon: 'Activity',
    items: [
      { label: 'Overview', href: '/operations' },
      { label: 'Daily Procedures', href: '/operations/daily-procedures' },
      { label: 'Weekly Tasks', href: '/operations/weekly-tasks' },
    ],
  },
  {
    id: 'security',
    label: 'Security Procedures',
    href: '/security',
    icon: 'Security',
    items: [
      { label: 'Overview', href: '/security' },
      { label: 'Policies', href: '/security/policies' },
      { label: 'Best Practices', href: '/security/best-practices' },
    ],
  },
  {
    id: 'playbooks',
    label: 'IR Playbooks',
    href: '/playbooks',
    icon: 'Book',
    items: [
      { label: 'Overview', href: '/playbooks' },
      { label: 'Incident Response', href: '/playbooks/incident-response' },
      { label: 'Malware Analysis', href: '/playbooks/malware-analysis' },
      { label: 'Phishing Response', href: '/playbooks/phishing-response' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Resources',
    href: '/tools',
    icon: 'Tools',
    items: [
      { label: 'Overview', href: '/tools' },
      { label: 'Wireshark', href: '/tools/wireshark' },
      { label: 'Nessus', href: '/tools/nessus' },
      { label: 'Splunk SIEM', href: '/tools/splunk' },
      { label: 'Autopsy Forensics', href: '/tools/autopsy' },
    ],
  },
  {
    id: 'team',
    label: 'Team Guidelines',
    href: '/team',
    icon: 'Group',
    items: [
      { label: 'Overview', href: '/team' },
      { label: 'Roles & Responsibilities', href: '/team/roles' },
      { label: 'Contact Directory', href: '/team/contacts' },
    ],
  },
  {
    id: 'training',
    label: 'Training Materials',
    href: '/training',
    icon: 'Education',
    items: [
      { label: 'Overview', href: '/training' },
      { label: 'Module 1: Fundamentals', href: '/training/fundamentals' },
      { label: 'Module 2: Threat Analysis', href: '/training/threat-analysis' },
      { label: 'Module 3: Forensics', href: '/training/forensics' },
    ],
  },
  {
    id: 'glossary',
    label: 'Glossary',
    href: '/glossary',
    icon: 'Book',
    items: [],
  },
  {
    id: 'faq',
    label: 'FAQ',
    href: '/faq',
    icon: 'Help',
    items: [],
  },
];

export function getBreadcrumbs(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  const crumbs = [{ label: 'Home', href: '/' }];

  let currentPath = '';
  for (const part of parts) {
    currentPath += `/${part}`;
    const section = navigation.find((n) => n.href === currentPath);
    if (section) {
      crumbs.push({ label: section.label, href: currentPath });
    } else {
      // Find in sub-items
      for (const nav of navigation) {
        const item = nav.items.find((i) => i.href === currentPath);
        if (item) {
          if (!crumbs.find((c) => c.href === nav.href)) {
            crumbs.push({ label: nav.label, href: nav.href });
          }
          crumbs.push({ label: item.label, href: currentPath });
          break;
        }
      }
    }
  }

  return crumbs;
}

export function getNavSection(pathname) {
  return navigation.find(
    (n) => pathname === n.href || pathname.startsWith(n.href + '/')
  );
}
