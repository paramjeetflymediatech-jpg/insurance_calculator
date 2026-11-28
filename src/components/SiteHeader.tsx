'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BROKER_CONTACT } from '../data/providersData';
import { INSURANCE_PRODUCTS, PRODUCT_GROUPS } from '../data/insuranceProducts';
import type { InsuranceProduct } from '../types/products';

export interface SiteHeaderProps {
  onSelectProduct?: (product: InsuranceProduct) => void;
  isProductRoute?: boolean;
}

export function SiteHeader({ onSelectProduct, isProductRoute }: SiteHeaderProps = {}) {
  const [isInsuranceMenuOpen, setIsInsuranceMenuOpen] = useState(false);
  const insuranceMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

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

  return (
    <>
      <div className="redesign-utility-bar">
        <span><ShieldCheck className="w-3.5 h-3.5" /> Licensed Canadian Insurance Brokerage</span>
        <div>
          <a href={`tel:${BROKER_CONTACT.phone}`}><Phone className="w-3.5 h-3.5" /> {BROKER_CONTACT.phone}</a>
          <span className="utility-divider" />
          <a href={`mailto:${BROKER_CONTACT.email}`}><Mail className="w-3.5 h-3.5" /> {BROKER_CONTACT.email}</a>
          <span className="utility-divider" />
          <span><MapPin className="w-3.5 h-3.5" /> Calgary, AB</span>
        </div>
      </div>

      <header className="redesign-header">
        <div className="redesign-nav-wrap">
          <Link className="brand-lockup" href="/" aria-label="Insure Horizons home">
            <Image className="brand-symbol-image" src="/apple-touch-icon.png" alt="" width={52} height={52} priority />
            <span className="brand-name">Insure<span>Horizons</span><small>Insurance, with a clearer view.</small></span>
          </Link>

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
                Insurance <ChevronDown className={`w-3.5 h-3.5${isInsuranceMenuOpen ? ' is-rotated' : ''}`} />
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
                              onClick={() => {
                                onSelectProduct(item);
                                setIsInsuranceMenuOpen(false);
                              }}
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

          <div className="nav-actions">
            <Link className={`nav-contact${pathname === '/contact' ? ' active' : ''}`} href="/contact">Contact us</Link>
            <a className="nav-cta" href={`tel:${BROKER_CONTACT.phone}`}><Phone className="w-4 h-4" /> Talk to an advisor</a>
          </div>
        </div>
      </header>
    </>
  );
}
