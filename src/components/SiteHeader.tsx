'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight, ArrowUpRight, ChevronDown, ChevronRight,
  Mail, MapPin, Menu, Phone, ShieldCheck, X, Clock3
} from 'lucide-react';
import { BROKER_CONTACT } from '../data/providersData';
import { INSURANCE_PRODUCTS, PRODUCT_GROUPS } from '../data/insuranceProducts';
import type { InsuranceProduct } from '../types/products';

export interface SiteHeaderProps {
  onSelectProduct?: (product: InsuranceProduct) => void;
  isProductRoute?: boolean;
}

export function SiteHeader({ onSelectProduct, isProductRoute }: SiteHeaderProps = {}) {
  const [isInsuranceMenuOpen, setIsInsuranceMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>('travel');
  const insuranceMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close desktop dropdown on outside click
  useEffect(() => {
    if (!isInsuranceMenuOpen) return;
    const closeWhenClickingOutside = (event: PointerEvent) => {
      if (!insuranceMenuRef.current?.contains(event.target as Node)) {
        setIsInsuranceMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', closeWhenClickingOutside);
    return () => document.removeEventListener('pointerdown', closeWhenClickingOutside);
  }, [isInsuranceMenuOpen]);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsInsuranceMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('mobile-nav-lock');
    } else {
      document.body.classList.remove('mobile-nav-lock');
    }
    return () => {
      document.body.classList.remove('mobile-nav-lock');
    };
  }, [isMobileMenuOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsInsuranceMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleProductClick = (item: InsuranceProduct) => {
    setIsInsuranceMenuOpen(false);
    setIsMobileMenuOpen(false);
    if (onSelectProduct) {
      onSelectProduct(item);
    }
  };

  return (
    <>
      <div className="redesign-utility-bar">
        <span className="utility-badge">
          <ShieldCheck className="w-3.5 h-3.5 flex-none" /> Licensed Canadian Insurance Brokerage
        </span>
        <div className="utility-contacts">
          <a href={`tel:${BROKER_CONTACT.phone}`} className="utility-link" aria-label={`Call ${BROKER_CONTACT.phone}`}>
            <Phone className="w-3.5 h-3.5 flex-none" /> {BROKER_CONTACT.phone}
          </a>
          <span className="utility-divider" />
          <a href={`mailto:${BROKER_CONTACT.email}`} className="utility-link utility-email" aria-label={`Email ${BROKER_CONTACT.email}`}>
            <Mail className="w-3.5 h-3.5 flex-none" /> {BROKER_CONTACT.email}
          </a>
          <span className="utility-divider" />
          <span className="utility-city">
            <MapPin className="w-3.5 h-3.5 flex-none" /> Calgary, AB
          </span>
        </div>
      </div>

      <header className="redesign-header">
        <div className="redesign-nav-wrap">
          <Link className="brand-lockup" href="/" aria-label="Insure Horizons home" onClick={() => setIsMobileMenuOpen(false)}>
            <Image className="brand-symbol-image" src="/apple-touch-icon.png" alt="" width={48} height={48} priority />
            <span className="brand-name">
              Insure<span>Horizons</span>
              <small>Insurance, with a clearer view.</small>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="redesign-nav" aria-label="Main navigation">
            <Link className={`home-nav-link${pathname === '/' ? ' active' : ''}`} href="/">Home</Link>
            
            <div
              ref={insuranceMenuRef}
              className="insurance-nav-menu"
              onKeyDown={(event) => { if (event.key === 'Escape') setIsInsuranceMenuOpen(false); }}
            >
              <button
                type="button"
                className="insurance-nav-trigger"
                aria-expanded={isInsuranceMenuOpen}
                aria-controls={isInsuranceMenuOpen ? 'insurance-nav-dropdown' : undefined}
                onClick={() => setIsInsuranceMenuOpen((open) => !open)}
              >
                Insurance <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200${isInsuranceMenuOpen ? ' rotate-180' : ''}`} />
              </button>

              {isInsuranceMenuOpen && (
                <div className="insurance-dropdown" id="insurance-nav-dropdown">
                  <div className="insurance-dropdown-heading">
                    <div>
                      <span>Explore coverage</span>
                      <strong>Choose the protection you need.</strong>
                    </div>
                    <button type="button" aria-label="Close insurance menu" onClick={() => setIsInsuranceMenuOpen(false)}>×</button>
                  </div>

                  <div className="insurance-dropdown-groups">
                    {PRODUCT_GROUPS.map((group) => (
                      <div className="insurance-dropdown-group" key={group.id}>
                        <h3>{group.name}</h3>
                        {INSURANCE_PRODUCTS.filter((item) => item.group === group.id).map((item) => (
                          onSelectProduct ? (
                            <button
                              type="button"
                              key={item.id}
                              onClick={() => handleProductClick(item)}
                            >
                              <span>{item.name}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <Link
                              key={item.id}
                              href={`/insurance/${item.id}`}
                              onClick={() => setIsInsuranceMenuOpen(false)}
                            >
                              <span>{item.name}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          )
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="insurance-dropdown-footer">
                    <div className="insurance-dropdown-quick-links">
                      <Link href="/" onClick={() => setIsInsuranceMenuOpen(false)}>Home</Link>
                      <Link href="/about" onClick={() => setIsInsuranceMenuOpen(false)}>About</Link>
                      <Link href="/blogs" onClick={() => setIsInsuranceMenuOpen(false)}>Blogs</Link>
                      <Link href="/contact" onClick={() => setIsInsuranceMenuOpen(false)}>Contact</Link>
                      <a href={`tel:${BROKER_CONTACT.phone}`}><Phone className="w-3.5 h-3.5" /> Call advisor</a>
                    </div>
                    <Link
                      className="insurance-dropdown-all"
                      href={isProductRoute ? '/#products' : '/#products'}
                      onClick={() => setIsInsuranceMenuOpen(false)}
                    >
                      Browse all insurance options <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link className={pathname === '/about' ? 'active' : ''} href="/about">About us</Link>
            <Link className={pathname === '/blogs' ? 'active' : ''} href="/blogs">Blogs</Link>
          </nav>

          {/* Desktop Actions */}
          <div className="nav-actions">
            <Link className={`nav-contact${pathname === '/contact' ? ' active' : ''}`} href="/contact">Contact us</Link>
            <a className="nav-cta" href={`tel:${BROKER_CONTACT.phone}`}>
              <Phone className="w-4 h-4" /> Talk to an advisor
            </a>
          </div>

          {/* Mobile Actions: Call Button & Hamburger Toggle */}
          <div className="mobile-header-actions">
            <a
              href={`tel:${BROKER_CONTACT.phone}`}
              className="mobile-quick-call"
              aria-label={`Call advisor at ${BROKER_CONTACT.phone}`}
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-panel"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          id="mobile-nav-panel"
          className={`mobile-nav-drawer${isMobileMenuOpen ? ' is-open' : ''}`}
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="mobile-nav-inner">
            <nav className="mobile-nav-links" aria-label="Mobile primary navigation">
              <Link
                href="/"
                className={`mobile-nav-link${pathname === '/' ? ' active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>Home</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>

              {/* Mobile Insurance Products Accordion */}
              <div className="mobile-nav-accordion">
                <button
                  type="button"
                  className="mobile-accordion-toggle"
                  onClick={() => setExpandedMobileGroup((prev) => prev ? null : 'travel')}
                  aria-expanded={Boolean(expandedMobileGroup)}
                >
                  <span>Insurance Products</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200${expandedMobileGroup ? ' rotate-180' : ''}`} />
                </button>

                {Boolean(expandedMobileGroup) && (
                  <div className="mobile-accordion-content">
                    {PRODUCT_GROUPS.map((group) => (
                      <div className="mobile-accordion-group" key={group.id}>
                        <div className="mobile-group-title">{group.name}</div>
                        <div className="mobile-group-items">
                          {INSURANCE_PRODUCTS.filter((item) => item.group === group.id).map((item) => (
                            onSelectProduct ? (
                              <button
                                type="button"
                                key={item.id}
                                className="mobile-product-item"
                                onClick={() => handleProductClick(item)}
                              >
                                <span>{item.name}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </button>
                            ) : (
                              <Link
                                key={item.id}
                                href={`/insurance/${item.id}`}
                                className="mobile-product-item"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                <span>{item.name}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            )
                          ))}
                        </div>
                      </div>
                    ))}
                    <Link
                      href="/#products"
                      className="mobile-all-products-link"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      View all 12 insurance options <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/about"
                className={`mobile-nav-link${pathname === '/about' ? ' active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>About us</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>

              <Link
                href="/blogs"
                className={`mobile-nav-link${pathname === '/blogs' ? ' active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>Blogs & Guides</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>

              <Link
                href="/contact"
                className={`mobile-nav-link${pathname === '/contact' ? ' active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>Contact us</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
            </nav>

            {/* Mobile Contact & Action Box */}
            <div className="mobile-nav-actions">
              <a href={`tel:${BROKER_CONTACT.phone}`} className="mobile-cta-primary">
                <Phone className="w-4 h-4" /> Call Advisor: {BROKER_CONTACT.phone}
              </a>
              <a
                href={BROKER_CONTACT.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="mobile-cta-secondary"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Clock3 className="w-4 h-4" /> Book a meeting online
              </a>
              <div className="mobile-nav-footer-meta">
                <span>{BROKER_CONTACT.brokerageName} · Calgary, AB</span>
                <small>Licensed in Alberta, Ontario & British Columbia</small>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
