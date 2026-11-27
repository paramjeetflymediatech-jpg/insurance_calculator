import React from 'react';
import { ArrowRight, CalendarDays, CheckCircle2, Mail, Phone, ShieldCheck, X } from 'lucide-react';
import { BROKER_CONTACT } from '../data/providersData';
import { InsuranceProduct, ProductQuoteOption } from '../types/products';

interface PurchaseRequestModalProps {
  product: InsuranceProduct;
  quote: ProductQuoteOption;
  onClose: () => void;
}

const cad = (value: number) => new Intl.NumberFormat('en-CA', {
  style: 'currency', currency: 'CAD', maximumFractionDigits: 0
}).format(value);

export const PurchaseRequestModal: React.FC<PurchaseRequestModalProps> = ({ product, quote, onClose }) => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '');
    const email = String(form.get('email') || '');
    const phone = String(form.get('phone') || '');
    const subject = `Purchase inquiry: ${product.name} with ${quote.provider}`;
    const body = [
      'Hello Insure Horizons,', '',
      'I would like help applying for this insurance option.',
      `Product: ${product.name}`,
      `Provider: ${quote.provider}`,
      `Estimate: ${quote.priceLabel === 'Estimated trip total' ? `${cad(quote.totalEstimate)} trip total` : `${cad(quote.monthlyEstimate)} per month`}`,
      `Coverage: ${quote.coverageLabel}`,
      '', `Name: ${name}`, `Email: ${email}`, `Phone: ${phone}`
    ].join('\n');
    window.location.href = `mailto:${BROKER_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="purchase-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="purchase-modal" role="dialog" aria-modal="true" aria-labelledby="purchase-modal-title">
        <button className="purchase-modal-close" type="button" onClick={onClose} aria-label="Close purchase inquiry"><X className="w-5 h-5" /></button>
        <div className="purchase-modal-icon"><ShieldCheck className="w-6 h-6" /></div>
        <div className="section-eyebrow">Your next step</div>
        <h2 id="purchase-modal-title">Let’s help you get covered.</h2>
        <p className="purchase-modal-description">An advisor will confirm the insurer’s current rate, eligibility, and application details before anything is issued.</p>

        <div className="purchase-summary">
          <div><span>{product.name}</span><strong>{quote.provider}</strong></div>
          <b>{quote.priceLabel === 'Estimated trip total' ? `${cad(quote.totalEstimate)} trip estimate` : `${cad(quote.monthlyEstimate)} / month estimate`}</b>
        </div>

        <form className="purchase-request-form" onSubmit={handleSubmit}>
          <label>Your name<input name="name" type="text" autoComplete="name" required placeholder="Name" /></label>
          <div className="purchase-contact-fields">
            <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
            <label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="(555) 123-4567" /></label>
          </div>
          <button className="button-primary purchase-submit" type="submit">Send purchase inquiry <ArrowRight className="w-4 h-4" /></button>
        </form>

        <div className="modal-contact-row">
          <a href={BROKER_CONTACT.bookingUrl} target="_blank" rel="noreferrer"><CalendarDays className="w-4 h-4" /> Book a call</a>
          <a href={`tel:${BROKER_CONTACT.phone}`}><Phone className="w-4 h-4" /> {BROKER_CONTACT.phone}</a>
          <a href={`mailto:${BROKER_CONTACT.email}`}><Mail className="w-4 h-4" /> Email</a>
        </div>
        <p className="purchase-modal-footnote"><CheckCircle2 className="w-3.5 h-3.5" /> Your email app will open so you can review the inquiry before sending.</p>
      </section>
    </div>
  );
};
