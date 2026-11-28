'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle, ArrowDown, ArrowRight, ArrowUpRight, Check, CheckCircle2,
  HeartHandshake, Loader2, Mail, MapPin, Phone, RotateCcw, ShieldCheck
} from 'lucide-react';
import { BROKER_CONTACT } from './data/providersData';
import { getProduct } from './data/insuranceProducts';
import { InsuranceProductCatalog } from './components/InsuranceProductCatalog';
import { ProductQuoteForm } from './components/ProductQuoteForm';
import { ProductQuoteResults } from './components/ProductQuoteResults';
import { PurchaseRequestModal } from './components/PurchaseRequestModal';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { generateProductQuotes } from './services/productQuoteEngine';
import { InsuranceProduct, ProductId, ProductQuoteOption } from './types/products';
import type { SiteContent } from './types/siteContent';
import { BlogSection } from './components/BlogSection';
import { FaqSection } from './components/FaqSection';

type FlowStage = 'products' | 'details' | 'results';

interface AppProps {
  initialProductId?: ProductId | null;
  initialSiteContent: SiteContent;
}

export const App: React.FC<AppProps> = ({ initialProductId = null, initialSiteContent }) => {
  const router = useRouter();
  const initialProduct = initialProductId ? getProduct(initialProductId) || null : null;
  const [product, setProduct] = useState<InsuranceProduct | null>(initialProduct);
  const [answers, setAnswers] = useState<Record<string, string>>(() => initialProduct ? { ...initialProduct.defaults } : {});
  const [stage, setStage] = useState<FlowStage>(initialProduct ? 'details' : 'products');
  const scrollFormOnNextDetails = useRef(false);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [purchaseQuote, setPurchaseQuote] = useState<ProductQuoteOption | null>(null);

  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmittedInfo, setContactSubmittedInfo] = useState<{ name: string; email: string } | null>(null);
  const quotes = useMemo(
    () => product ? generateProductQuotes(product.id, answers) : [],
    [product, answers]
  );

  useEffect(() => {
    if (!product) return;
    const targetId = stage === 'results'
      ? 'quote-results'
      : stage === 'details' && scrollFormOnNextDetails.current
        ? 'quote-form'
        : null;
    if (!targetId) return;
    scrollFormOnNextDetails.current = false;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [product?.id, stage]);

  const isProductRoute = Boolean(initialProductId);

  const chooseProduct = (nextProduct: InsuranceProduct) => {
    router.push(`/insurance/${nextProduct.id}`);
    setProduct(nextProduct);
    setAnswers({ ...nextProduct.defaults });
    setComparedIds([]);
    setStage('details');
  };

  const showQuotes = () => {
    setComparedIds([]);
    setStage('results');
  };

  const goToDetails = () => {
    scrollFormOnNextDetails.current = true;
    setStage('details');
  };

  const backToProducts = () => {
    router.push('/#products');
    setProduct(null);
    setAnswers({});
    setStage('products');
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleCompare = (quoteId: string) => {
    setComparedIds((current) => current.includes(quoteId)
      ? current.filter((id) => id !== quoteId)
      : current.length < 3 ? [...current, quoteId] : current);
  };

  const contactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactError(null);
    setContactSubmitting(true);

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
          source: 'home_page',
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit inquiry.');
      }

      setContactSubmittedInfo({ name, email });
      setContactSuccess(true);
      form.reset();
    } catch (err: unknown) {
      setContactError(err instanceof Error ? err.message : 'An error occurred while sending your message.');
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <div className="redesign-app">
      <SiteHeader onSelectProduct={chooseProduct} isProductRoute={isProductRoute} />

      <main id="top">
        {!isProductRoute && <>
        <section className="landing-hero">
          <div className="hero-content">
            <div className="landing-eyebrow"><span /> COVER FOR EVERY CHAPTER</div>
            <h1>Make room for what matters.<br /><em>We’ll help protect it.</em></h1>
            <p>From welcoming family to planning for the future, compare insurance options around your life, your needs, and your budget.</p>
            <div className="landing-actions">
              <a className="landing-primary" href="#products">Explore insurance <ArrowDown className="w-4 h-4" /></a>
              <a className="landing-call" href={`tel:${BROKER_CONTACT.phone}`}><Phone className="w-4 h-4" /> Speak with an advisor</a>
            </div>
            <div className="hero-assurance-strip"><span><Check className="w-3.5 h-3.5" /> Multiple providers</span><span><Check className="w-3.5 h-3.5" /> Personal guidance</span><span><Check className="w-3.5 h-3.5" /> No obligation to buy</span></div>
          </div>
          <div className="hero-visual" aria-label="A family enjoying time outdoors">
            <div className="hero-image-frame">
              <div className="hero-image-topline"><span className="image-dot" /> Coverage for life's next steps</div>
              <div className="hero-image-landscape"><div className="landscape-sun" /><div className="landscape-hill hill-back" /><div className="landscape-hill hill-front" /><div className="landscape-tree tree-one" /><div className="landscape-tree tree-two" /><div className="landscape-family"><i /><i /><i /></div></div>
              <div className="hero-note-card"><span><HeartHandshake className="w-4 h-4" /></span><div><strong>Advice that fits your life</strong><small>Find your next step with confidence.</small></div><ArrowUpRight className="note-arrow w-4 h-4" /></div>
            </div>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          </div>
          <div className="hero-bottom-note"><span>01 / 03</span><span>Choose. Compare. Feel confident.</span><a href="#products" aria-label="Go to insurance products"><ArrowDown className="w-4 h-4" /></a></div>
        </section>

        <section className="value-band" id="how-it-works">
          <div className="value-intro"><div className="section-eyebrow">Insurance, made easier</div><h2>Good choices start with<br />a little more clarity.</h2></div>
          <div className="value-item"><span className="value-number">01</span><h3>Choose your cover</h3><p>Start with the kind of protection you’re looking for.</p></div>
          <div className="value-item"><span className="value-number">02</span><h3>Share a few details</h3><p>Answer a short set of questions made for that product.</p></div>
          <div className="value-item"><span className="value-number">03</span><h3>Compare your options</h3><p>Review sample estimates and ask an advisor about next steps.</p></div>
        </section>

        <InsuranceProductCatalog selectedProductId={product?.id} onSelect={chooseProduct} />
        <BlogSection heading={initialSiteContent.blogHeading} intro={initialSiteContent.blogIntro} posts={initialSiteContent.blogPosts} />
        <FaqSection heading={initialSiteContent.faqHeading} intro={initialSiteContent.faqIntro} faqs={initialSiteContent.faqs} />
        </>}

        {isProductRoute && product && (
          <section className={`product-route-hero product-route-${product.group}`} id="product-page">
            <div className="product-route-copy">
              <Link className="product-route-breadcrumb" href="/#products"><ArrowDown className="w-3.5 h-3.5" /> All insurance</Link>
              <div className="section-eyebrow">{product.group === 'travel' ? 'TRAVEL & VISITOR COVERAGE' : product.group === 'life' ? 'LIFE & FAMILY PROTECTION' : 'HEALTH & INCOME PROTECTION'}</div>
              <h1>{product.name}</h1>
              <p>{product.description} Share a few details to see options shaped around what you need.</p>
              <a className="landing-primary" href="#quote-form">Start your quote <ArrowDown className="w-4 h-4" /></a>
            </div>
            <aside className="product-route-note">
              <span className="product-route-note-icon"><ShieldCheck className="w-5 h-5" /></span>
              <div className="product-route-note-kicker">A tailored quote journey</div>
              <strong>{product.highlight}</strong>
              <p>Answer product-specific questions, then review and compare illustrative estimates from insurance providers.</p>
              <div className="product-route-note-foot"><CheckCircle2 className="w-4 h-4" /> No obligation to buy</div>
            </aside>
          </section>
        )}

        {product && stage !== 'products' && (
          <div className="quote-flow-wrap">
            <div className="quote-flow-progress" aria-label="Quote progress">
              <div className="flow-step complete"><span><Check className="w-3.5 h-3.5" /></span><b>Choose cover</b></div>
              <i className={stage === 'results' ? 'complete' : ''} />
              <div className={`flow-step${stage === 'details' ? ' active' : stage === 'results' ? ' complete' : ''}`}><span>{stage === 'results' ? <Check className="w-3.5 h-3.5" /> : '02'}</span><b>Your details</b></div>
              <i className={stage === 'results' ? 'complete' : ''} />
              <div className={`flow-step${stage === 'results' ? ' active' : ''}`}><span>03</span><b>Compare options</b></div>
            </div>

            {stage === 'details' && (
              <ProductQuoteForm
                product={product}
                answers={answers}
                onChange={setAnswers}
                onSubmit={showQuotes}
                onBack={backToProducts}
              />
            )}
            {stage === 'results' && (
              <ProductQuoteResults
                product={product}
                productId={product.id}
                answers={answers}
                quotes={quotes}
                comparedIds={comparedIds}
                onToggleCompare={toggleCompare}
                onBuy={setPurchaseQuote}
                onEdit={goToDetails}
              />
            )}
          </div>
        )}

        {!isProductRoute && <section className="about-section" id="about">
          <div className="about-visual"><div className="about-quote-mark">“</div><blockquote>Insurance is personal.<br />The advice should be, too.</blockquote><div className="about-signoff"><span className="about-signature">Insure Horizons</span><span>Independent guidance, built around you.</span></div><div className="about-sun" /></div>
          <div className="about-copy"><div className="section-eyebrow">A broker in your corner</div><h2>More than policies.<br /><em>People who listen.</em></h2><p>Choosing insurance can feel complicated. We help you understand the options, compare what matters, and find a next step that feels right for you.</p><ul><li><CheckCircle2 className="w-4 h-4" /> Guidance across life, health, and travel</li><li><CheckCircle2 className="w-4 h-4" /> Support from quote to application</li><li><CheckCircle2 className="w-4 h-4" /> Clear answers when your needs change</li></ul><Link className="text-action-link" href="/about">Meet your broker team <ArrowRight className="w-4 h-4" /></Link></div>
        </section>}

        <section className="contact-section" id="contact">
          <div className="contact-copy"><div className="section-eyebrow">We’re here when you’re ready</div><h2>Let’s talk about<br /><em>what matters to you.</em></h2><p>Ask a question, get help choosing a product, or talk through your options with a licensed advisor.</p>
            <div className="contact-methods"><a href={`tel:${BROKER_CONTACT.phone}`}><span><Phone className="w-4 h-4" /></span><div><small>Call us</small><strong>{BROKER_CONTACT.phone}</strong></div><ArrowUpRight className="contact-arrow w-4 h-4" /></a><a href={`mailto:${BROKER_CONTACT.email}`}><span><Mail className="w-4 h-4" /></span><div><small>Email us</small><strong>{BROKER_CONTACT.email}</strong></div><ArrowUpRight className="contact-arrow w-4 h-4" /></a><div><span><MapPin className="w-4 h-4" /></span><div><small>Visit us</small><strong>{BROKER_CONTACT.address}</strong></div></div></div>
          </div>
          {contactSuccess ? (
            <div className="contact-form contact-form-feedback-success" role="status">
              <div className="contact-feedback-icon">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3>Thank you, {contactSubmittedInfo?.name || 'friend'}!</h3>
              <p>
                Your inquiry has been stored securely in our database. An advisor will review your notes and reach out to <strong>{contactSubmittedInfo?.email}</strong> shortly.
              </p>
              <button
                type="button"
                className="button-primary"
                onClick={() => setContactSuccess(false)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}
              >
                <RotateCcw className="w-4 h-4" /> Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={contactSubmit}>
              <div className="contact-form-heading"><div><div className="section-eyebrow">Get in touch</div><h3>How can we help?</h3></div><span className="contact-form-icon"><Mail className="w-5 h-5" /></span></div>

              {contactError && (
                <div className="contact-form-feedback-error" role="alert">
                  <AlertCircle className="w-5 h-5" />
                  <div><strong>Error:</strong> {contactError}</div>
                </div>
              )}

              <label>Your name <span className="required-mark">*</span><input name="name" type="text" autoComplete="name" required placeholder="Enter your name" disabled={contactSubmitting} /></label>
              <div className="contact-form-grid">
                <label>Email address <span className="required-mark">*</span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" disabled={contactSubmitting} /></label>
                <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Optional" disabled={contactSubmitting} /></label>
              </div>
              <label>What are you looking for?<select name="interest" defaultValue="" disabled={contactSubmitting}><option value="" disabled>Select a product</option><option>Travel and visitors insurance</option><option>Life insurance</option><option>Health or income protection</option><option>Something else</option></select></label>
              <label>Message<textarea name="message" rows={3} placeholder="Tell us how we can help" disabled={contactSubmitting} /></label>
              <button className="button-primary contact-submit" type="submit" disabled={contactSubmitting}>
                {contactSubmitting ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Saving your inquiry...</>
                ) : (
                  <>Send inquiry <ArrowRight className="w-4 h-4" /></>
                )}
              </button>
              <small className="contact-mailto-note"><Mail className="w-3.5 h-3.5" /> Your message is stored securely and sent directly to our advisors.</small>
            </form>
          )}
        </section>
      </main>

      <SiteFooter isProductRoute={isProductRoute} />

      {product && purchaseQuote && <PurchaseRequestModal product={product} quote={purchaseQuote} onClose={() => setPurchaseQuote(null)} />}
    </div>
  );
};

export default App;
