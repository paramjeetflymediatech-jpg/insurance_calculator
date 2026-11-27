import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function ContentPageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="content-site-frame">
      <header className="content-site-header">
        <Link className="content-site-brand" href="/"><Image src="/apple-touch-icon.png" alt="" width={42} height={42} /><span>Insure<span>Horizons</span><small>Insurance, with a clearer view.</small></span></Link>
        <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/#products">Insurance</Link><Link href="/blogs">Blogs</Link><Link href="/#faq">FAQs</Link><Link className="content-site-contact" href="/#contact">Contact</Link></nav>
      </header>
      {children}
      <footer className="content-site-footer"><Link href="/">Insure Horizons</Link><span>Independent Canadian insurance guidance</span><Link href="/#contact">Contact an advisor</Link></footer>
    </div>
  );
}
