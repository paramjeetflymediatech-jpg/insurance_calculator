'use client';

import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { BROKER_CONTACT } from '../data/providersData';

export function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{ name: string; email: string } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim() || null;
    const interest = String(formData.get('interest') || '').trim() || null;
    const message = String(formData.get('message') || '').trim() || null;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          interest,
          message,
          source: 'contact_page',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.');
      }

      setSubmittedData({ name, email });
      setSubmitted(true);
      form.reset();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenMailto = (event: React.MouseEvent) => {
    event.preventDefault();
    const subject = 'Insurance question for Insure Horizons';
    window.location.href = `mailto:${BROKER_CONTACT.email}?subject=${encodeURIComponent(subject)}`;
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
          <div className="contact-page-info-heading">
            <span><ShieldCheck className="w-5 h-5" /></span>
            <div>
              <h2>We’re here to help</h2>
              <p>Choose the way that works best for you.</p>
            </div>
          </div>
          <a className="contact-page-card" href={`tel:${BROKER_CONTACT.phone}`}>
            <span><Phone className="w-5 h-5" /></span>
            <div>
              <small>Call our team</small>
              <strong>{BROKER_CONTACT.phone}</strong>
              <em>Local office</em>
            </div>
            <ArrowRight className="contact-page-card-arrow w-4 h-4" />
          </a>
          <a className="contact-page-card" href={`tel:${BROKER_CONTACT.tollFree}`}>
            <span><Phone className="w-5 h-5" /></span>
            <div>
              <small>Call toll-free</small>
              <strong>{BROKER_CONTACT.tollFree}</strong>
              <em>Speak with an advisor</em>
            </div>
            <ArrowRight className="contact-page-card-arrow w-4 h-4" />
          </a>
          <a className="contact-page-card" href={`mailto:${BROKER_CONTACT.email}`}>
            <span><Mail className="w-5 h-5" /></span>
            <div>
              <small>Email</small>
              <strong>{BROKER_CONTACT.email}</strong>
              <em>Send us your question</em>
            </div>
            <ArrowRight className="contact-page-card-arrow w-4 h-4" />
          </a>
          <a className="contact-page-card" href={BROKER_CONTACT.bookingUrl} target="_blank" rel="noreferrer">
            <span><CalendarDays className="w-5 h-5" /></span>
            <div>
              <small>Book a meeting</small>
              <strong>Choose a time with an advisor</strong>
              <em>Discovery meeting</em>
            </div>
            <ArrowRight className="contact-page-card-arrow w-4 h-4" />
          </a>
          <a
            className="contact-page-address"
            href={`https://maps.google.com/?q=${encodeURIComponent(BROKER_CONTACT.address)}`}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin className="w-5 h-5" />
            <span>
              <small>Office address</small>
              <strong>{BROKER_CONTACT.address}</strong>
              <em>Open directions</em>
            </span>
          </a>
          <p className="contact-page-licensing">{BROKER_CONTACT.licensing}</p>
        </div>

        <div className="contact-page-form-wrapper">
          {submitted ? (
            <div className="contact-page-form contact-form-feedback-success" role="status">
              <div className="contact-feedback-icon">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3>Thank you, {submittedData?.name || 'friend'}!</h3>
              <p>
                Your inquiry has been stored securely in our database and forwarded to our licensed advisor team.
                We will review your notes and reach out to <strong>{submittedData?.email}</strong> shortly.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '10px' }}>
                <button
                  type="button"
                  className="button-primary"
                  onClick={() => setSubmitted(false)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <RotateCcw className="w-4 h-4" /> Send another inquiry
                </button>
                <a
                  href={`tel:${BROKER_CONTACT.phone}`}
                  className="button-secondary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <Phone className="w-4 h-4" /> Call us now
                </a>
              </div>
            </div>
          ) : (
            <form className="contact-form contact-page-form" onSubmit={handleSubmit}>
              <div className="contact-form-heading">
                <div>
                  <div className="section-eyebrow">Send an inquiry</div>
                  <h2>How can we help?</h2>
                </div>
                <span className="contact-form-icon"><Mail className="w-5 h-5" /></span>
              </div>
              <p className="contact-page-form-intro">
                Share a few details and an advisor will review your needs and reach out to you directly.
              </p>

              {error && (
                <div className="contact-form-feedback-error" role="alert">
                  <AlertCircle className="w-5 h-5" />
                  <div>
                    <strong>Submission failed:</strong> {error}
                    <div style={{ marginTop: '6px' }}>
                      <a
                        href="#"
                        onClick={handleOpenMailto}
                        style={{ textDecoration: 'underline', color: 'inherit', fontWeight: 600 }}
                      >
                        Click here to send an email directly instead
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <label>
                Your name <span className="required-mark">*</span>
                <input name="name" type="text" autoComplete="name" required placeholder="Enter your name" disabled={submitting} />
              </label>
              <div className="contact-form-grid">
                <label>
                  Email address <span className="required-mark">*</span>
                  <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" disabled={submitting} />
                </label>
                <label>
                  Phone number
                  <input name="phone" type="tel" autoComplete="tel" placeholder="Optional" disabled={submitting} />
                </label>
              </div>
              <label>
                What are you looking for?
                <select name="interest" defaultValue="" disabled={submitting}>
                  <option value="" disabled>Select a product</option>
                  <option>Travel and visitors insurance</option>
                  <option>Life insurance</option>
                  <option>Health or income protection</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>
                Message
                <textarea name="message" rows={5} placeholder="Tell us how we can help" disabled={submitting} />
              </label>
              <button className="button-primary contact-submit" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Saving your inquiry...
                  </>
                ) : (
                  <>
                    Send inquiry <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
              <small className="contact-mailto-note">
                <Mail className="w-3.5 h-3.5" /> Your message is stored securely and sent directly to our advisors.
              </small>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
