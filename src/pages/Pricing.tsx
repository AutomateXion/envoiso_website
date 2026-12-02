import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus } from '../components/Icons';
import { APP_SIGNUP_URL } from '../components/Nav';
import { trackClick } from '../lib/analytics';
import { SEAT_TIERS, PRICES, PROMO, formatAmount, promoAmount, Currency } from '../data/pricing';

const COMPARE_ROWS = [
  'Accounting & general ledger',
  'Sales, CRM & quotations',
  'Purchase & supplier invoices',
  'Multi-location inventory',
  'Fixed assets & depreciation',
  'Projects & job costing',
  'GCC e-invoicing',
  'IFRS-standard financial reports',
  'Multi-currency',
  'Email support',
];

const FAQS = [
  ...(PROMO.active ? [  { q: 'How does the 50% off first year offer work?', a: 'Choose any annual plan at checkout and your first 12 months are billed at half the standard annual rate. From year two onward, billing continues at the regular annual rate. The offer applies to new subscriptions only and can\u2019t be combined with other discounts.' }] : []),
  { q: 'Do all plans include every module?', a: 'Yes. Every XionERP plan — Solo through Enterprise — includes the full platform: accounting, sales, CRM, inventory, purchase, manufacturing, projects, assets, reporting and GCC e-invoicing. Plans differ only by the number of user seats.' },
  { q: 'Does XionERP support e-invoicing?', a: 'XionERP creates the standard e-invoice file (UBL 2.1 / Peppol BIS 3.0) for each sales invoice, for you to download and pass to your Accredited Service Provider. Sending the file to the provider automatically is not built yet. See our Compliance page for the timeline.' },
  { q: 'Can I switch between monthly and annual billing?', a: 'Yes, you can switch billing frequency at any time from your account settings. Annual billing saves you about 20% compared with paying monthly.' },
  { q: 'What happens after my 30-day trial?', a: 'You can pick any plan and continue seamlessly, or your workspace pauses (your data is kept safely) until you\u2019re ready to subscribe. No credit card is required to start the trial.' },
  { q: 'Do you support multiple currencies?', a: 'Yes. XionERP supports OMR (to 3 decimal places), USD, LKR and other regional currencies, with real-time conversion for multi-entity and cross-border businesses.' },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);
  const [cur, setCur] = useState<Currency>('usd');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const p = PRICES[cur];
  const priceList = annual ? p.annual : p.monthly;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow"><span className="dot" />Pricing</span>
          <h1 className="page-h">Simple plans that grow with you</h1>
          <p className="page-sub">Start free for 30 days. Every plan includes the full platform &mdash; you only choose your team size. No hidden fees, cancel anytime.</p>
        </div>
      </section>

      <section className="pricing">
        <div className="wrap">
          {PROMO.active && (
            <div className="promo-strip">
              <div className="promo-ico"><Plus /></div>
              <div>
                <p><strong>{PROMO.label}</strong> &mdash; {PROMO.detail}</p>
              </div>
            </div>
          )}

          <div className="bill-toggle">
            <span className={'bill-opt' + (!annual ? ' on' : '')}>Monthly</span>
            <button className={'toggle' + (annual ? ' annual' : '')} onClick={() => setAnnual(!annual)} aria-label="Toggle billing period"><span className="knob" /></button>
            <span className={'bill-opt' + (annual ? ' on' : '')}>Annual</span>
            <span className="save-pill">{annual && PROMO.active ? '50% off your first year' : 'Save about 20% on annual'}</span>
          </div>
          <div className="cur-toggle">
            <button className={'cur-btn' + (cur === 'usd' ? ' on' : '')} onClick={() => setCur('usd')}>USD $</button>
            <button className={'cur-btn' + (cur === 'omr' ? ' on' : '')} onClick={() => setCur('omr')}>OMR &#xFDFC;</button>
            <button className={'cur-btn' + (cur === 'qar' ? ' on' : '')} onClick={() => setCur('qar')}>QAR QR</button>
            <button className={'cur-btn' + (cur === 'lkr' ? ' on' : '')} onClick={() => setCur('lkr')}>LKR Rs</button>
          </div>
          <div className="seat-note">Every plan includes <strong>all modules</strong> &mdash; accounting, sales, CRM, inventory, purchase, manufacturing, projects, assets and GCC e-invoicing. You only choose your team size.</div>

          <div className="seat-grid">
            {SEAT_TIERS.map((t, idx) => {
              const base = priceList[idx];
              const showPromo = annual && PROMO.active;
              const promo = promoAmount(base, cur, idx);
              return (
                <div className={'seat-tier' + (t.popular ? ' feat' : '')} key={t.name}>
                  {t.popular && <span className="tier-badge">Most popular</span>}
                  <div className="tier-name">{t.name}</div>
                  <div className="seat-users">{t.users}</div>
                  <div className="tier-price">
                    {showPromo && <span className="was">{p.symbol}{formatAmount(base, cur)}</span>}
                    <span className="amt">{p.symbol}{formatAmount(showPromo ? promo : base, cur)}</span>
                    <span className="per">/ mo</span>
                  </div>
                  <div className="tier-bill">{annual ? 'billed annually' : 'billed monthly'}</div>
                  {showPromo && <div className="tier-promo-note">for your first year, then {p.symbol}{formatAmount(base, cur)}/mo</div>}
                  <a className={'btn ' + (t.popular ? 'btn-primary' : 'btn-ghost')} href={`${APP_SIGNUP_URL}?plan=${t.name.toLowerCase()}&billing=${annual ? 'annual' : 'monthly'}`} onClick={() => trackClick(`pricing_tier_${t.name.toLowerCase()}`, `${t.name} — Start free trial (${annual ? 'annual' : 'monthly'})`)}>Start free trial</a>
                  <div className="seat-tier-for">{t.sub}</div>
                </div>
              );
            })}
            <div className="seat-tier seat-custom">
              <div className="tier-name">Custom</div>
              <div className="seat-users">15+ users</div>
              <div className="tier-price"><span className="amt" style={{ fontSize: 28 }}>Let&rsquo;s talk</span></div>
              <div className="tier-bill">tailored to your team</div>
              <Link className="btn btn-ghost" to="/contact" onClick={() => trackClick('pricing_contact_sales', 'Contact sales (custom plan)')}>Contact sales</Link>
              <div className="seat-tier-for">For larger teams &amp; multi-entity groups needing custom onboarding.</div>
            </div>
          </div>
          <p className="pricing-foot">All plans include <strong>every module</strong>, <strong>GCC e-invoicing compliance</strong>, IFRS-standard financials, and a <strong>30-day free trial</strong> &mdash; no credit card. {cur === 'lkr' && <strong>Sri Lanka pricing includes a regional rate.</strong>}</p>
        </div>
      </section>

      <section className="addon">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">Add-ons</div>
            <h2 className="sec-h">Two more products that work with XionERP</h2>
            <p className="sec-sub">Each is a separate product with its own price, so your ERP plan stays the same.</p>
          </div>
          <div className="addon-grid">
            <article className="addon-card">
              <img className="addon-logo" src="/logo-connect-horizontal.png" alt="XionConnect" />
              <h3>WhatsApp inbox and AI agent for your team</h3>
              <p>Bring every customer chat into one shared inbox, let an AI agent answer day and night, and run follow-ups with workflows.</p>
              <ul>
                <li>1 user and 1 WhatsApp number included</li>
                <li>Extra users are free; an extra number is $10 a month</li>
                <li>Social platform with every channel: $100 a month</li>
              </ul>
              <div className="addon-price"><b>From $25</b><span>/ month</span></div>
              <a className="btn btn-ghost" href="https://automatexion.com/xionconnect.html#pricing" onClick={() => trackClick('pricing_xionconnect', 'XionConnect pricing')}>See XionConnect pricing</a>
            </article>
            <article className="addon-card">
              <img className="addon-logo" src="/logo-webstore-horizontal.png" alt="Xion Webstore" />
              <h3>An online shop run from your XionERP stock</h3>
              <p>Items, prices and stock come straight from XionERP, and web orders land as sales orders and invoices, with no second system to keep up to date.</p>
              <ul>
                <li>Every feature included, 60+ in total</li>
                <li>Hosting, security, updates and a free preview address</li>
                <li>A one-time setup fee may apply, agreed first</li>
              </ul>
              <div className="addon-price"><b>$50</b><span>/ month</span></div>
              <a className="btn btn-ghost" href="https://automatexion.com/xionwebstore.html#pricing" onClick={() => trackClick('pricing_xionwebstore', 'Xion Webstore pricing')}>See Webstore pricing</a>
            </article>
          </div>
        </div>
      </section>

      <section className="compare">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">What's included</div>
            <h2 className="sec-h">Every plan, the full platform</h2>
            <p className="sec-sub">There's no feature paywall at XionERP &mdash; plans scale by team size, not by what you're allowed to use.</p>
          </div>
          <table className="compare-table">
            <thead>
              <tr><th>Capability</th><th>Included in every plan</th></tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map(row => (
                <tr key={row}><td>{row}</td><td><Check /></td></tr>
              ))}
            </tbody>
          </table>
          <p className="pricing-foot" style={{ marginTop: 24 }}>
            This is a snapshot &mdash; XionERP includes a full HRMS, recruitment/ATS, manufacturing, a field sales app, and enterprise-grade approvals &amp; governance too. <Link to="/#features" style={{ color: 'var(--blue)', fontWeight: 600 }}>See the complete feature list &rarr;</Link>
          </p>
        </div>
      </section>

      <section className="faq">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">FAQ</div>
            <h2 className="sec-h">Pricing questions, answered</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div className={'faq-item' + (openFaq === i ? ' open' : '')} key={f.q}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {f.q}<Plus />
                </button>
                {openFaq === i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <h2>{PROMO.active ? 'Lock in 50% off before it ends' : 'Start your free trial'}</h2>
            <p>{PROMO.active ? 'Start your 30-day free trial today, then choose any annual plan to secure half price for your first year.' : 'Start your 30-day free trial today, then choose the plan that fits your team.'}</p>
            <a className="btn btn-white btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('pricing_final_cta', 'Start your free trial (final CTA)')}>Start your free trial</a>
            <div className="hero-note"><Check />No credit card &middot; Cancel anytime</div>
          </div>
        </div>
      </section>
    </>
  );
}
