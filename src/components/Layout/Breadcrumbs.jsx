import Link from 'next/link';
import { useRouter } from 'next/router';
import { Breadcrumb, BreadcrumbItem } from '@carbon/react';
import { getBreadcrumbs } from '@/lib/navigation';

export default function Breadcrumbs() {
  const router = useRouter();
  const crumbs = getBreadcrumbs(router.pathname);

  if (crumbs.length <= 1) return null;

  return (
    <Breadcrumb noTrailingSlash style={{ marginBottom: '1.5rem' }}>
      {crumbs.map((crumb, i) => (
        <BreadcrumbItem
          key={crumb.href}
          isCurrentPage={i === crumbs.length - 1}
          href={crumb.href}
        >
          {i === crumbs.length - 1 ? (
            crumb.label
          ) : (
            <Link href={crumb.href} style={{ color: 'var(--tu-gold)', textDecoration: 'none' }}>
              {crumb.label}
            </Link>
          )}
        </BreadcrumbItem>
      ))}
    </Breadcrumb>
  );
}
