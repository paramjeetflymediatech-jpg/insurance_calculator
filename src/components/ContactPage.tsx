'use client';

import type { FormEvent } from 'react';
import { ArrowRight, CalendarDays, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BROKER_CONTACT } from '../data/providersData';

export function ContactPage() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Insurance question from ${String(form.get('name') || 'website visitor')}`;
    const body = [
      `Name: ${String(form.get('name') || '')}`,
      `Email: ${String(form.get('email') || '')}`,
      `Phone: ${String(form.get('phone') || '')}`,
      `I'm interested in: ${String(form.get('interest') || '')}`,
      '', String(form.get('message') || '')
    ].join('\n');
    window.location.href = `mailto:${BROKER_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="contact-page">
      <section className="contact-page-hero">
        <div className="section-eyebrow">Contact Insure Horizons</div>
        <h1>Let’s find a <em>clear next step.</em></h1>
        <p>Ask a question, get help comparing coverage, or talk with an advisor about what matters to you.</p>
      </section>
      <section className="contact-page-content">
        <div className="contact-page-info">
          <div className="contact-page-info-heading"><span><ShieldCheck className="w-5 h-5" /></span><div><h2>We’re here to help</h2><p>Choose the way that works best for you.</p></div></div>
          <a className="contact-page-card" href={`tel:${BROKER_CONTACT.phone}`}><span><Phone className="w-5 h-5" /></span><div><small>Call our team</small><strong>{BROKER_CONTACT.phone}</strong><em>Local office</em></div><ArrowRight className="contact-page-card-arrow w-4 h-4" /></a>
          <a className="contact-page-card" href={`tel:${BROKER_CONTACT.tollFree}`}><span><Phone className="w-5 h-5" /></span><div><small>Call toll-free</small><strong>{BROKER_CONTACT.tollFree}</strong><em>Speak with an advisor</em></div><ArrowRight className="contact-page-card-arrow w-4 h-4" /></a>
          <a className="contact-page-card" href={`mailto:${BROKER_CONTACT.email}`}><span><Mail className="w-5 h-5" /></span><div><small>Email</small><strong>{BROKER_CONTACT.email}</strong><em>Send us your question</em></div><ArrowRight className="contact-page-card-arrow w-4 h-4" /></a>
          <a className="contact-page-card" href={BROKER_CONTACT.bookingUrl} target="_blank" rel="noreferrer"><span><CalendarDays className="w-5 h-5" /></span><div><small>Book a meeting</small><strong>Choose a time with an advisor</strong><em>Discovery meeting</em></div><ArrowRight className="contact-page-card-arrow w-4 h-4" /></a>
          <a className="contact-page-address" href={`https://maps.google.com/?q=${encodeURIComponent(BROKER_CONTACT.address)}`} target="_blank" rel="noreferrer"><MapPin className="w-5 h-5" /><span><small>Office address</small><strong>{BROKER_CONTACT.address}</strong><em>Open directions</em></span></a>
          <p className="contact-page-licensing">{BROKER_CONTACT.licensing}</p>
        </div>

        <form className="contact-form contact-page-form" onSubmit={handleSubmit}>
          <div className="contact-form-heading"><div><div className="section-eyebrow">Send an inquiry</div><h2>How can we help?</h2></div><span className="contact-form-icon"><Mail className="w-5 h-5" /></span></div>
          <p className="contact-page-form-intro">Share a few details and your email app will open with a message ready for you to review.</p>
          <label>Your name<input name="name" type="text" autoComplete="name" required placeholder="Enter your name" /></label>
          <div className="contact-form-grid"><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Optional" /></label></div>
          <label>What are you looking for?<select name="interest" defaultValue=""><option value="" disabled>Select a product</option><option>Travel and visitors insurance</option><option>Life insurance</option><option>Health or income protection</option><option>Something else</option></select></label>
          <label>Message<textarea name="message" rows={5} placeholder="Tell us how we can help" /></label>
          <button className="button-primary contact-submit" type="submit">Prepare email <ArrowRight className="w-4 h-4" /></button>
          <small className="contact-mailto-note"><Mail className="w-3.5 h-3.5" /> Your email app opens so you can review before sending.</small>
        </form>
      </section>
    </main>
  );
}
