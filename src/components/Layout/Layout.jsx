import { useState, useEffect } from 'react';
import Head from 'next/head';
import { Theme, Content } from '@carbon/react';
import SiteHeader from './Header';
import Sidebar from './Sidebar';
import TableOfContents from './TableOfContents';
import Breadcrumbs from './Breadcrumbs';

export default function Layout({ children, title, description, headings = [], showTOC = true }) {
  const [theme, setTheme] = useState('g100');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('tu-clinic-theme') || 'g100';
    setTheme(saved);
    // Default sidebar open on desktop, closed on mobile
    setSidebarOpen(window.innerWidth >= 768);
  }, []);

  function toggleTheme() {
    const next = theme === 'g100' ? 'white' : 'g100';
    setTheme(next);
    localStorage.setItem('tu-clinic-theme', next);
  }

  function toggleSidebar() {
    setSidebarOpen((prev) => !prev);
  }

  const pageTitle = title
    ? `${title} | TU Cyber Clinic`
    : 'Towson University Cyber Clinic';

  if (!mounted) {
    return (
      <div style={{ minHeight: '100vh', background: '#161616' }}>
        <div style={{ height: '48px', background: '#262626' }} />
      </div>
    );
  }

  return (
    <Theme theme={theme}>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description || 'Towson University Cyber Clinic documentation and operations playbook'} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="app-shell" data-carbon-theme={theme}>
        <SiteHeader
          theme={theme}
          onToggleTheme={toggleTheme}
          onToggleSidebar={toggleSidebar}
          sidebarOpen={sidebarOpen}
        />

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="d-md-none"
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              zIndex: 200,
              display: 'none',
            }}
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="app-body">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          <main
            className={`main-content ${!sidebarOpen ? 'sidebar-collapsed' : ''}`}
            id="main-content"
          >
            <div className="content-with-toc">
              <div className="page-content">
                <Breadcrumbs />
                {children}
              </div>

              {showTOC && headings.length > 0 && (
                <TableOfContents headings={headings} />
              )}
            </div>
          </main>
        </div>
      </div>
    </Theme>
  );
}
