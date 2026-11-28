import React from 'react';
import { ArrowRight, Check, CheckCircle2, Circle, GitCompareArrows, Shield, Sparkles } from 'lucide-react';
import { buildProductAnswersSummary } from '../services/productQuoteEngine';
import { InsuranceProduct, ProductId, ProductQuoteOption } from '../types/products';

interface ProductQuoteResultsProps {
  product: InsuranceProduct;
  answers: Record<string, string>;
  quotes: ProductQuoteOption[];
  comparedIds: string[];
  onToggleCompare: (quoteId: string) => void;
  onBuy: (quote: ProductQuoteOption) => void;
  onEdit: () => void;
  productId: ProductId;
}

const cad = (value: number) => new Intl.NumberFormat('en-CA', {
  style: 'currency', currency: 'CAD', maximumFractionDigits: 0
}).format(value);

export const ProductQuoteResults: React.FC<ProductQuoteResultsProps> = ({
  product, answers, quotes, comparedIds, onToggleCompare, onBuy, onEdit, productId
}) => {
  const comparedQuotes = quotes.filter((quote) => comparedIds.includes(quote.id));
  const answersSummary = buildProductAnswersSummary(productId, answers).slice(0, 4);

  return (
    <section className="quote-results" id="quote-results" aria-labelledby="results-title">
      <div className="results-heading-row">
        <div>
          <div className="section-eyebrow">Step 03 <span className="eyebrow-line" /> Your comparison</div>
          <h2 id="results-title">Options for {product.name.toLowerCase()}.</h2>
          <p>These sample estimates are shaped by the details you entered. Choose plans to compare them side by side.</p>
        </div>
        <button className="button-secondary results-edit-button" type="button" onClick={onEdit}>Edit my details</button>
      </div>

      <div className="quote-context">
        <div className="quote-context-icon"><Sparkles className="w-4 h-4" /></div>
        <div className="quote-context-copy"><strong>Based on your answers</strong><span>{answersSummary.join(' · ')}</span></div>
        <span className="estimate-tag">Illustrative estimates</span>
      </div>

      <div className="quote-options-grid">
        {quotes.map((quote) => {
          const selected = comparedIds.includes(quote.id);
          const compareDisabled = !selected && comparedIds.length >= 3;
          const displayPrice = quote.priceLabel === 'Estimated trip total' ? quote.totalEstimate : quote.monthlyEstimate;
          const priceSuffix = quote.priceLabel === 'Estimated trip total' ? ' total' : ' / month';
          return (
            <article className={`quote-option${selected ? ' quote-option-selected' : ''}`} key={quote.id}>
              <div className="quote-option-topline">
                <span className="provider-mark">{quote.providerMark}</span>
                <span className="provider-name">{quote.provider}</span>
                {quote.monthlyAvailable && <span className="quote-badge-monthly">Monthly Pay</span>}
              </div>
              <div className="quote-option-plan">{quote.plan}</div>
              {quote.underwriter && <small className="quote-underwriter-tag">Underwritten by {quote.underwriter}</small>}
              <p className="quote-option-summary">{quote.summary}</p>

              <div className="quote-price-block">
                <div className="quote-price-label">{quote.priceLabel}</div>
                <div className="quote-price">{cad(displayPrice)}<span>{priceSuffix}</span></div>
                {quote.priceLabel !== 'Estimated trip total' && <div className="quote-total-caption">Approx. {cad(quote.totalEstimate)} over 12 months</div>}
              </div>

              <div className="quote-coverage-line"><Shield className="w-4 h-4" /> {quote.coverageLabel}</div>
              <ul className="quote-highlight-list">
                {quote.highlights.map((highlight) => <li key={highlight}><CheckCircle2 className="w-4 h-4" /> {highlight}</li>)}
              </ul>
              <div className="quote-fit-note"><span>{quote.fitLabel}</span><span>Plan terms apply</span></div>

              <div className="quote-option-actions">
                <button
                  type="button"
                  className={`compare-toggle${selected ? ' is-active' : ''}`}
                  onClick={() => onToggleCompare(quote.id)}
                  disabled={compareDisabled}
                  aria-pressed={selected}
                >
                  {selected ? <Check className="w-4 h-4" /> : <GitCompareArrows className="w-4 h-4" />}
                  {selected ? 'Added to compare' : compareDisabled ? 'Compare up to 3' : 'Compare'}
                </button>
                <button type="button" className="buy-button" onClick={() => onBuy(quote)}>Buy this plan <ArrowRight className="w-4 h-4" /></button>
              </div>
            </article>
          );
        })}
      </div>

      {comparedQuotes.length >= 2 ? (
        <div className="side-by-side" id="side-by-side">
          <div className="side-by-side-heading">
            <div>
              <div className="section-eyebrow">Side by side</div>
              <h3>Compare your choices</h3>
            </div>
            <div className="side-by-side-tags">
              <span className="mobile-scroll-badge">Scroll horizontally →</span>
              <span>{comparedQuotes.length} plans selected</span>
            </div>
          </div>
          <div className="comparison-scroll">
            <table>
              <thead><tr><th scope="col">Plan details</th>{comparedQuotes.map((quote) => <th scope="col" key={quote.id}>{quote.provider}<span>{quote.plan}</span></th>)}</tr></thead>
              <tbody>
                <tr><th scope="row">Estimated price</th>{comparedQuotes.map((quote) => <td key={quote.id}>{quote.priceLabel === 'Estimated trip total' ? `${cad(quote.totalEstimate)} trip total` : `${cad(quote.monthlyEstimate)} / month`}</td>)}</tr>
                <tr><th scope="row">Coverage</th>{comparedQuotes.map((quote) => <td key={quote.id}>{quote.coverageLabel}</td>)}</tr>
                <tr><th scope="row">Plan fit</th>{comparedQuotes.map((quote) => <td key={quote.id}>{quote.fitLabel}</td>)}</tr>
                <tr><th scope="row">Highlights</th>{comparedQuotes.map((quote) => <td key={quote.id}>{quote.highlights.slice(0, 2).join(' · ')}</td>)}</tr>
                <tr><th scope="row">Next step</th>{comparedQuotes.map((quote) => <td key={quote.id}><button className="compare-buy-link" type="button" onClick={() => onBuy(quote)}>Request this plan <ArrowRight className="w-3.5 h-3.5" /></button></td>)}</tr>
              </tbody>
            </table>
          </div>
          <p className="comparison-disclaimer"><Circle className="w-3.5 h-3.5" /> Illustrative figures for comparison only. Final premiums, benefits, and eligibility are set by the insurer.</p>
        </div>
      ) : (
        <div className="compare-hint"><GitCompareArrows className="w-4 h-4" /> Select at least two options above to see a side-by-side comparison.</div>
      )}
    </section>
  );
};
