import { FaqItem } from '../types/siteContent';

interface FaqSectionProps {
  heading: string;
  intro: string;
  faqs: FaqItem[];
}

export function FaqSection({ heading, intro, faqs }: FaqSectionProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer }
    }))
  };

  return (
    <section className="editorial-section faq-section" id="faq">
      <div className="faq-intro"><div className="section-eyebrow">Frequently asked questions</div><h2>{heading}</h2><p>{intro}</p></div>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <details className="faq-item" key={faq.id} open={index === 0}>
            <summary>{faq.question}<span aria-hidden="true" /></summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replaceAll('<', '\\u003c') }} />
    </section>
  );
}
