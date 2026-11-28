import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock3 } from 'lucide-react';
import { BROKER_CONTACT } from '../data/providersData';

export interface SiteFooterProps {
  isProductRoute?: boolean;
}

export function SiteFooter({ isProductRoute }: SiteFooterProps = {}) {
  return (
    <footer className="redesign-footer">
      <div className="footer-main">
        <Link className="brand-lockup footer-brand" href="/" aria-label="Insure Horizons home">
          <Image className="brand-symbol-image" src="/apple-touch-icon.png" alt="" width={52} height={52} />
          <span className="brand-name">Insure<span>Horizons</span><small>Insurance, with a clearer view.</small></span>
        </Link>
        <p>Independent guidance for the people, plans, and possibilities you care about.</p>
        <a className="footer-booking" href={BROKER_CONTACT.bookingUrl} target="_blank" rel="noreferrer">
          <Clock3 className="w-4 h-4" /> Book an advisor meeting <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="footer-links">
        <div>
          <strong>Explore</strong>
          <Link href={isProductRoute ? '/#products' : '/#products'}>Insurance products</Link>
          <Link href={isProductRoute ? '/#how-it-works' : '/#how-it-works'}>How it works</Link>
          <Link href="/blogs">Blogs</Link>
          <Link href={isProductRoute ? '/#faq' : '/#faq'}>FAQs</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/admin/content">Content admin</Link>
          <Link href="/about">About us</Link>
        </div>

        <div>
          <strong>Get in touch</strong>
          <a href={`tel:${BROKER_CONTACT.phone}`}>{BROKER_CONTACT.phone}</a>
          <a href={`mailto:${BROKER_CONTACT.email}`}>{BROKER_CONTACT.email}</a>
          <span>{BROKER_CONTACT.address}</span>
        </div>

        <div>
          <strong>Important information</strong>
          <p>Pricing shown in the comparison experience is illustrative and for information only. Coverage, eligibility, and final premiums are confirmed by the insurer and may change after underwriting.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {BROKER_CONTACT.brokerageName}. All rights reserved.</span>
        <span>Licensed insurance broker · Alberta, Ontario & British Columbia</span>
      </div>
    </footer>
  );
}
