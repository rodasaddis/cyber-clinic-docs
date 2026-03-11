import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  SideNav,
  SideNavItems,
  SideNavLink,
  SideNavMenu,
  SideNavMenuItem,
} from '@carbon/react';
import {
  Launch,
  ChevronDown,
  Home,
  Document,
  Settings,
  SecurityServices,
  Warning,
  Catalog,
  GroupResource,
  Education,
  Help,
  Book,
  Activity,
  Tools,
} from '@carbon/icons-react';
import { navigation } from '@/lib/navigation';

const iconMap = {
  Rocket: Launch,
  Activity: Activity,
  Security: SecurityServices,
  Book: Book,
  Tools: Tools,
  Group: GroupResource,
  Education: Education,
  Help: Help,
};

function NavIcon({ name, size = 16 }) {
  const Icon = iconMap[name] || Document;
  return <Icon size={size} />;
}

export default function Sidebar({ isOpen, onClose }) {
  const router = useRouter();
  const [expandedSections, setExpandedSections] = useState(() => {
    // Auto-expand the active section
    const active = navigation.find(
      (n) =>
        router.pathname === n.href || router.pathname.startsWith(n.href + '/')
    );
    return active ? { [active.id]: true } : {};
  });

  function toggleSection(id) {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function isActive(href) {
    return router.pathname === href;
  }

  function isSectionActive(section) {
    return (
      router.pathname === section.href ||
      router.pathname.startsWith(section.href + '/')
    );
  }

  return (
    <nav
      className={`clinic-sidebar ${!isOpen ? 'collapsed' : ''} ${
        isOpen ? 'mobile-open' : ''
      }`}
      aria-label="Site navigation"
    >
      {/* Quick Links */}
      <div style={{ padding: '1rem 0 0.5rem' }}>
        <div
          style={{
            padding: '0 1rem 0.5rem',
            fontSize: '0.7rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--cds-text-helper)',
          }}
        >
          Navigation
        </div>

        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem',
            padding: '0.625rem 1rem',
            fontSize: '0.875rem',
            color:
              router.pathname === '/'
                ? 'var(--tu-gold)'
                : 'var(--cds-text-secondary)',
            textDecoration: 'none',
            fontWeight: router.pathname === '/' ? 600 : 400,
            background:
              router.pathname === '/' ? 'var(--cds-layer-selected)' : 'none',
            borderLeft:
              router.pathname === '/'
                ? '3px solid var(--tu-gold)'
                : '3px solid transparent',
            transition: 'all 0.15s',
          }}
        >
          <Home size={16} />
          Home
        </Link>
      </div>

      <div style={{ height: '1px', background: 'var(--cds-border-subtle)', margin: '0.5rem 0' }} />

      {/* Main Navigation */}
      <div style={{ paddingBottom: '2rem' }}>
        {navigation.map((section) => {
          const sectionActive = isSectionActive(section);
          const expanded = expandedSections[section.id];

          if (section.items.length === 0) {
            return (
              <Link
                key={section.id}
                href={section.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.625rem',
                  padding: '0.625rem 1rem',
                  fontSize: '0.875rem',
                  color: sectionActive ? 'var(--tu-gold)' : 'var(--cds-text-secondary)',
                  textDecoration: 'none',
                  fontWeight: sectionActive ? 600 : 400,
                  background: sectionActive ? 'var(--cds-layer-selected)' : 'none',
                  borderLeft: sectionActive
                    ? '3px solid var(--tu-gold)'
                    : '3px solid transparent',
                  transition: 'all 0.15s',
                }}
              >
                <NavIcon name={section.icon} />
                {section.label}
              </Link>
            );
          }

          return (
            <div key={section.id}>
              {/* Section Toggle */}
              <button
                onClick={() => toggleSection(section.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.625rem',
                  padding: '0.625rem 1rem',
                  fontSize: '0.875rem',
                  color: sectionActive ? 'var(--tu-gold)' : 'var(--cds-text-secondary)',
                  fontWeight: sectionActive ? 600 : 400,
                  background: 'none',
                  border: 'none',
                  borderLeft: sectionActive
                    ? '3px solid var(--tu-gold)'
                    : '3px solid transparent',
                  width: '100%',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                <NavIcon name={section.icon} />
                <span style={{ flex: 1 }}>{section.label}</span>
                <ChevronDown
                  size={16}
                  style={{
                    transition: 'transform 0.2s',
                    transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </button>

              {/* Sub-items */}
              {expanded && (
                <div style={{ background: 'var(--cds-layer-02)' }}>
                  {section.items.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        style={{
                          display: 'block',
                          padding: '0.5rem 1rem 0.5rem 2.75rem',
                          fontSize: '0.8125rem',
                          color: active ? 'var(--tu-gold)' : 'var(--cds-text-secondary)',
                          textDecoration: 'none',
                          fontWeight: active ? 600 : 400,
                          borderLeft: active
                            ? '3px solid var(--tu-gold)'
                            : '3px solid transparent',
                          background: active ? 'var(--cds-layer-selected)' : 'none',
                          transition: 'all 0.15s',
                        }}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div
        style={{
          position: 'sticky',
          bottom: 0,
          padding: '0.75rem 1rem',
          borderTop: '1px solid var(--cds-border-subtle)',
          background: 'var(--cds-layer)',
          fontSize: '0.75rem',
          color: 'var(--cds-text-helper)',
        }}
      >
        Towson University Cyber Clinic
        <br />
        Academic Year 2025–2026
      </div>
    </nav>
  );
}
