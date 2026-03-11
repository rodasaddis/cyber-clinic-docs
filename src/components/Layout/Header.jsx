import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Header,
  HeaderName,
  HeaderGlobalBar,
  HeaderGlobalAction,
  SkipToContent,
} from '@carbon/react';
import {
  Search,
  Light,
  Asleep,
  Menu,
  Close,
} from '@carbon/icons-react';
import SearchModal from '@/components/Search/SearchModal';

export default function SiteHeader({ theme, onToggleTheme, onToggleSidebar, sidebarOpen }) {
  const [searchOpen, setSearchOpen] = useState(false);

  // Keyboard shortcut: Ctrl+K / Cmd+K to open search
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <Header aria-label="Towson Cyber Clinic" className="clinic-header">
        <SkipToContent />

        <HeaderGlobalAction
          aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
          onClick={onToggleSidebar}
          tooltipAlignment="end"
        >
          {sidebarOpen ? <Close size={20} /> : <Menu size={20} />}
        </HeaderGlobalAction>

        <HeaderName prefix="" href="/" element={Link}>
          <span className="tu-logo-text">TU</span>
          <span className="tu-logo-divider">|</span>
          <span style={{ fontWeight: 400 }}>Cyber Clinic</span>
        </HeaderName>

        <HeaderGlobalBar>
          <HeaderGlobalAction
            aria-label="Search (Ctrl+K)"
            onClick={() => setSearchOpen(true)}
            tooltipAlignment="end"
          >
            <Search size={20} />
          </HeaderGlobalAction>

          <HeaderGlobalAction
            aria-label={theme === 'g100' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggleTheme}
            tooltipAlignment="end"
          >
            {theme === 'g100' ? <Light size={20} /> : <Asleep size={20} />}
          </HeaderGlobalAction>
        </HeaderGlobalBar>
      </Header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
