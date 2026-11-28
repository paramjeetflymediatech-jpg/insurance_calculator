import type { ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

export function ContentPageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="redesign-app content-site-frame">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
