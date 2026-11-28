import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, Award, Calendar, CheckCircle2,
  Clock3, FileCheck, HeartHandshake, MapPin, Phone,
  Scale, ShieldCheck, Sparkles, Users
} from 'lucide-react';
import { BROKER_CONTACT, PROVIDERS_DATA } from '../data/providersData';

export function AboutPage() {
  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="about-page-hero">
        <div className="section-eyebrow">About Insure Horizons</div>
        <h1>Insurance is personal.<br /><em>The advice should be, too.</em></h1>
        <p>
          We are an independent Canadian insurance brokerage dedicated to helping families,
          newcomers, and individuals make confident coverage choices with transparent comparisons
          and certified broker guidance.
        </p>
        <div className="about-page-hero-badges">
          <span><ShieldCheck className="w-4 h-4" /> Licensed in AB, ON & BC</span>
          <span><Scale className="w-4 h-4" /> 100% Independent & Multi-Carrier</span>
          <span><HeartHandshake className="w-4 h-4" /> Zero-Fee Advisory</span>
        </div>
      </section>

      {/* Stats Ribbon */}
      <section className="about-stats-ribbon">
        <div className="about-stat-item">
          <strong>{PROVIDERS_DATA.length}+</strong>
          <span>Top Canadian Insurers</span>
        </div>
        <div className="about-stat-item">
          <strong>3</strong>
          <span>Licensed Canadian Provinces</span>
        </div>
        <div className="about-stat-item">
          <strong>100%</strong>
          <span>Independent & Unbiased</span>
        </div>
        <div className="about-stat-item">
          <strong>$0</strong>
          <span>Cost to Compare & Quote</span>
        </div>
      </section>

      {/* Mission & Story Grid */}
      <section className="about-page-content">
        <div className="about-story-section">
          <div className="about-story-card">
            <div className="section-eyebrow">Our Mission</div>
            <h2>Clear answers in a complicated industry.</h2>
            <p>
              Navigating insurance policies in Canada can quickly feel overwhelming. Between dense policy
              wordings, fine-print exclusions, waiting periods, and deductible structures, it’s hard
              to know whether you are truly protected when you need it most.
            </p>
            <p>
              Insure Horizons was founded on a simple promise: <strong>put the client first, always</strong>.
              We combine modern comparison technology with certified human guidance so you understand
              exactly what each policy covers, what it costs, and why it fits your specific situation.
            </p>
          </div>

          <div className="about-broker-advantage-card">
            <div className="advantage-heading">
              <span className="advantage-icon"><Award className="w-5 h-5" /></span>
              <div>
                <h3>The Independent Broker Advantage</h3>
                <small>Why working with a broker protects you better</small>
              </div>
            </div>
            <p>
              Unlike direct agents who work for a single insurance brand and are limited to selling only their
              company’s products, Insure Horizons is an <strong>independent brokerage</strong>.
            </p>
            <ul className="advantage-list">
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <div>
                  <strong>We shop Canada’s top insurers for you</strong>
                  <span>We compare rates from underwriters like TuGo, Manulife, Allianz, Travelance, and 21st Century to find the best value.</span>
                </div>
              </li>
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <div>
                  <strong>Unbiased policy matching</strong>
                  <span>We recommend coverage based solely on your age, pre-existing medical history, travel dates, and budget.</span>
                </div>
              </li>
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <div>
                  <strong>Your advocate when filing a claim</strong>
                  <span>When you need to make a claim, we stand in your corner to help guide you through the underwriter’s paperwork.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Core Values */}
        <div className="about-values-section">
          <div className="about-values-header">
            <div className="section-eyebrow">Our Core Principles</div>
            <h2>What guides every recommendation we make</h2>
            <p>We hold ourselves to high ethical and professional standards so you can make decisions with complete peace of mind.</p>
          </div>

          <div className="about-values-grid">
            <div className="about-value-card">
              <span className="value-icon"><Sparkles className="w-5 h-5" /></span>
              <h3>Clarity over Jargon</h3>
              <p>We translate complex policy terms, deductible options, and pre-existing stability periods into plain, everyday English.</p>
            </div>

            <div className="about-value-card">
              <span className="value-icon"><FileCheck className="w-5 h-5" /></span>
              <h3>IRCC & Regulatory Rigor</h3>
              <p>For Super Visa and visitor coverage, we verify compliance with IRCC requirements, minimum coverage limits, and refund policies.</p>
            </div>

            <div className="about-value-card">
              <span className="value-icon"><Users className="w-5 h-5" /></span>
              <h3>Personal Relationship</h3>
              <p>You speak directly with licensed advisors who listen to your life changes, family chapters, and long-term financial goals.</p>
            </div>

            <div className="about-value-card">
              <span className="value-icon"><Clock3 className="w-5 h-5" /></span>
              <h3>Lifetime Support</h3>
              <p>Our commitment doesn’t end when your policy is issued. We assist with renewals, policy changes, extensions, and claims.</p>
            </div>
          </div>
        </div>

        {/* Lead Advisor & Team Section */}
        <div className="about-team-section">
          <div className="about-team-visual">
            <div className="about-team-quote-mark">“</div>
            <blockquote>
              Our clients trust us with what matters most to them — their parents’ health during a visit to Canada,
              their family’s financial future, or their own income protection. We treat that trust as our highest responsibility.
            </blockquote>
            <div className="about-team-signoff">
              <strong>{BROKER_CONTACT.leadAdvisor}</strong>
              <span>Lead Broker & Founder · {BROKER_CONTACT.brokerageName}</span>
            </div>
          </div>

          <div className="about-team-details">
            <div className="section-eyebrow">Licensed Leadership</div>
            <h2>A team dedicated to Canadian families and newcomers.</h2>
            <p>
              Based in Alberta and serving clients across Alberta, Ontario, and British Columbia, our advisory team
              specializes in cross-border visitor protection and domestic life and health coverage.
            </p>
            <div className="about-team-meta">
              <div className="meta-row">
                <MapPin className="w-4 h-4" />
                <span>Headquartered at <strong>{BROKER_CONTACT.address}</strong></span>
              </div>
              <div className="meta-row">
                <ShieldCheck className="w-4 h-4" />
                <span>{BROKER_CONTACT.licensing}</span>
              </div>
              <div className="meta-row">
                <Phone className="w-4 h-4" />
                <span>Direct advisory line: <a href={`tel:${BROKER_CONTACT.phone}`}>{BROKER_CONTACT.phone}</a></span>
              </div>
            </div>

            <div className="about-team-actions">
              <a className="button-primary" href={BROKER_CONTACT.bookingUrl} target="_blank" rel="noreferrer">
                <Calendar className="w-4 h-4" /> Book a meeting with Jas <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link className="button-secondary" href="/contact">
                Contact our office <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Coverage Specialties Overview */}
        <div className="about-coverage-overview">
          <div className="coverage-header">
            <div className="section-eyebrow">What We Specialize In</div>
            <h2>Coverage tailored to every stage of life</h2>
          </div>
          <div className="coverage-cards-grid">
            <Link className="coverage-card" href="/insurance/super-visa">
              <div className="coverage-card-icon">🍁</div>
              <h3>Super Visa & Visitors Insurance</h3>
              <p>IRCC-compliant medical insurance for parents, grandparents, and guests visiting Canada with pre-existing stability options.</p>
              <span className="coverage-card-link">Compare visitor plans <ArrowRight className="w-3.5 h-3.5" /></span>
            </Link>

            <Link className="coverage-card" href="/insurance/term-life">
              <div className="coverage-card-icon">🛡️</div>
              <h3>Life & Family Protection</h3>
              <p>Term life, whole life, and mortgage protection designed to preserve your family’s standard of living and assets.</p>
              <span className="coverage-card-link">Explore life options <ArrowRight className="w-3.5 h-3.5" /></span>
            </Link>

            <Link className="coverage-card" href="/insurance/critical-illness">
              <div className="coverage-card-icon">🌱</div>
              <h3>Living Benefits & Health</h3>
              <p>Critical illness, disability, and comprehensive health & dental coverage to shield your income against unforeseen medical events.</p>
              <span className="coverage-card-link">View living benefits <ArrowRight className="w-3.5 h-3.5" /></span>
            </Link>
          </div>
        </div>

        {/* Final CTA Banner */}
        <div className="about-page-cta">
          <div>
            <div className="section-eyebrow">Get Started Today</div>
            <h2>Let’s find the right protection for your next chapter.</h2>
            <p>Compare quotes online in minutes or speak directly with a licensed Canadian advisor with zero obligation.</p>
          </div>
          <div className="about-cta-buttons">
            <Link className="landing-primary" href="/#products">
              Compare plans online <ArrowRight className="w-4 h-4" />
            </Link>
            <a className="landing-call" href={`tel:${BROKER_CONTACT.phone}`}>
              <Phone className="w-4 h-4" /> Call {BROKER_CONTACT.phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
