# Insure Horizons

An insurance discovery and comparison experience for Canadian customers, built with Next.js App Router. Users choose a coverage type, answer a tailored set of questions, review illustrative estimates, compare options, and contact a broker about applying.

The home page is `/`. Product selections navigate to dedicated pages such as `/insurance/super_visa`, `/insurance/term_life`, and `/insurance/health_dental`.

## Product journey

The catalog includes Super Visa, Visitors to Canada, Travel, International Student, Term Life, Whole Life, Universal Life, No Medical Life, Children’s Life, Critical Illness, Disability, and Health & Dental insurance.

Each product has its own questionnaire and estimate logic. The comparison view lets customers select up to three sample options. Purchase and contact requests open the customer’s email application with a prefilled message; advisor meetings use the brokerage booking link.

## Estimates and carrier integration

The current product journey uses local illustrative estimates in `src/services/productQuoteEngine.ts`. The displayed provider options are examples and are not live quotes, insurer offers, underwriting decisions, or guarantees of eligibility. A licensed advisor must confirm current plan terms and premiums with the relevant insurer.

The earlier API client and demo generator remain in `src/services/insuranceApiClient.ts` and `src/services/demoQuoteGenerator.ts`. Connecting the product-specific questionnaires to a carrier or aggregator API requires a backend integration that maps each product’s answers to that API’s request format and returns its current products and prices.

## Run locally

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`. For production, use `npm run build` followed by `npm run start`.

## Blog, FAQ, and SEO content

Open `/admin/content` to edit the home page and blog SEO, per-product SEO, blog articles, and FAQs. Article edits include draft/publish controls and social preview metadata. Public content pages render on the server, and the FAQ section includes matching FAQ structured data.

Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in the server environment before using the editor. `.env.example` lists the required settings, and the local workspace credentials live in the ignored `.env.local` file. The admin session expires after eight hours. The editor stores changes in `content/site-content.json`, which requires a writable Node.js application directory. Keep a backup of that file with your site content.

## Main files

- `src/data/insuranceProducts.ts`: product groups, question sets, and form defaults.
- `src/services/productQuoteEngine.ts`: local illustrative estimate calculations.
- `src/components/InsuranceProductCatalog.tsx`: product selection.
- `src/components/ProductQuoteForm.tsx`: product-specific questionnaire.
- `src/components/ProductQuoteResults.tsx`: estimate cards and side-by-side comparison.
- `src/components/PurchaseRequestModal.tsx`: broker purchase inquiry handoff.
- `app/page.tsx`: product discovery home page.
- `app/insurance/[slug]/page.tsx`: slug-based product pages with per-product SEO metadata.
- `app/layout.tsx`: shared document metadata and global styles.
- `content/site-content.json`: editable site, blog, FAQ, and SEO content.
- `app/admin/content/page.tsx`: password-protected content editor.
- `app/blogs/`: article index and dynamic article pages.
- `app/contact/page.tsx`: standalone advisor contact page and inquiry form.
