import React from 'react';
import { ArrowLeft, ArrowRight, BadgeCheck, Calculator, ShieldCheck } from 'lucide-react';
import { InsuranceProduct } from '../types/products';

interface ProductQuoteFormProps {
  product: InsuranceProduct;
  answers: Record<string, string>;
  onChange: (answers: Record<string, string>) => void;
  onSubmit: () => void;
  onBack: () => void;
}

const getLocalDate = (offsetDays: number) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

export const ProductQuoteForm: React.FC<ProductQuoteFormProps> = ({ product, answers, onChange, onSubmit, onBack }) => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section className="quote-form-section" id="quote-form" aria-labelledby="quote-form-title">
      <div className="quote-form-aside">
        <div className="section-eyebrow">Step 02 <span className="eyebrow-line" /> A few details</div>
        <h2 id="quote-form-title">Let’s find the right {product.shortName.toLowerCase()} cover.</h2>
        <p>Share a few details so we can shape a useful starting point. You can review and change them before comparing.</p>
        <div className="quote-form-trust"><BadgeCheck className="w-4 h-4" /> Your details stay in this quote session.</div>
      </div>

      <form className="quote-form-card" onSubmit={handleSubmit}>
        <div className="quote-form-card-heading">
          <div className="quote-step-icon"><Calculator className="w-5 h-5" /></div>
          <div>
            <div className="form-product-name">{product.name}</div>
            <div className="form-product-subtitle">Tell us what matters for your coverage.</div>
          </div>
        </div>

        <div className="quote-fields-grid">
          {product.questions.filter((question) => !question.showWhen || answers[question.showWhen.questionId] === question.showWhen.value).map((question) => (
            <div className={`quote-field${question.type === 'date' ? ' quote-field-date' : ''}`} key={question.id}>
              <label htmlFor={`question-${question.id}`}>
                {question.label}{question.required && <span aria-hidden="true" className="required-mark"> *</span>}
              </label>
              {question.type === 'select' ? (
                <select
                  id={`question-${question.id}`}
                  value={answers[question.id] || ''}
                  required={question.required}
                  onChange={(event) => onChange({ ...answers, [question.id]: event.target.value })}
                >
                  <option value="" disabled>Select an option</option>
                  {question.options?.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              ) : (
                <div className="quote-input-wrap">
                  <input
                    id={`question-${question.id}`}
                    type={question.type}
                    value={answers[question.id] || ''}
                    required={question.required}
                    min={question.type === 'date' ? getLocalDate(1) : question.min}
                    max={question.type === 'date' ? undefined : question.max}
                    step={question.step}
                    onChange={(event) => onChange({ ...answers, [question.id]: event.target.value })}
                  />
                  {question.suffix && <span>{question.suffix}</span>}
                </div>
              )}
              {question.hint && <small>{question.hint}</small>}
            </div>
          ))}
        </div>

        <div className="quote-form-footer">
          <div className="estimate-disclaimer"><ShieldCheck className="w-4 h-4" /> Estimates are illustrative. An advisor confirms eligibility and actual rates.</div>
          <div className="quote-form-actions">
            <button type="button" className="button-secondary" onClick={onBack}><ArrowLeft className="w-4 h-4" /> Back to products</button>
            <button type="submit" className="button-primary">Show my matches <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </form>
    </section>
  );
};
