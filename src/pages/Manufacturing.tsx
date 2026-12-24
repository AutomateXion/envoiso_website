import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus } from '../components/Icons';
import { APP_SIGNUP_URL } from '../components/Nav';
import { trackClick } from '../lib/analytics';
import seo from '../data/seo.json';
import { PRODUCTION_TYPES, GROUPS, INDUSTRIES, CONNECTED, ROADMAP, FLOW, STEPS_IMPLEMENT, FAQS } from '../data/manufacturing';

const MENU: [string, string][] = [
  ['types', 'Production types'], ['capabilities', 'Capabilities'], ['flow', 'How it flows'], ['industries', 'Industries'],
  ['connected', 'Connected'], ['roadmap', 'In development'], ['implementation', 'Implementation'], ['faq', 'FAQ'],
];

export default function Manufacturing() {
  const [open, setOpen] = useState<number | null>(0);
  const faqLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  const crumbLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'XionERP', item: seo.origin + '/' },
      { '@type': 'ListItem', position: 2, name: 'Manufacturing ERP', item: seo.origin + '/manufacturing/' },
    ],
  };
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />

      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow"><span className="dot" />Manufacturing ERP</span>
          <h1 className="page-h">Manufacturing ERP for any industry, on one system with your books</h1>
          <p className="page-sub">From bill of materials to production plan, shop floor, quality, costing and the ledger. XionERP runs production on the same stock and accounts as sales, purchasing, payroll and e-invoicing, so nothing is keyed twice.</p>
          <div className="hero-cta" style={{ marginTop: 24 }}>
            <a className="btn btn-primary btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('mfg_start_trial', 'hero')}>Start 30-day free trial</a>
            <Link className="btn btn-ghost btn-lg" to="/contact" onClick={() => trackClick('mfg_demo', 'hero')}>Book a manufacturing demo</Link>
          </div>
          <div className="hero-note"><Check />No credit card &middot; Every module on every plan</div>
        </div>
      </section>

      <div className="mfg-menu"><div className="wrap mfg-menu-in">
        {MENU.map(([id, label]) => (<button key={id} onClick={() => go(id)}>{label}</button>))}
        <a className="btn btn-primary" href={APP_SIGNUP_URL} onClick={() => trackClick('mfg_start_trial', 'menu')}>Start free trial</a>
      </div></div>

      <section className="sol-sec" id="types">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Production types</div><h2 className="sec-h">However you make it</h2></div>
          <div className="mfg-grid">
            {PRODUCTION_TYPES.map(([t, b]) => (<div className="fw-card" key={t}><h3>{t}</h3><p>{b}</p></div>))}
          </div>
        </div>
      </section>

      <section className="sol-sec mfg-alt" id="capabilities">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Capabilities</div><h2 className="sec-h">Everything from recipe to ledger</h2></div>
          {GROUPS.map((g, i) => (
            <div className={'mfg-row' + (i % 2 ? ' flip' : '')} key={g.id}>
              <div className="mfg-text">
                <h3 className="mfg-h3">{g.title}</h3>
                <p>{g.blurb}</p>
                <ul>{g.items.map((it) => (<li key={it}><span><Check /></span><span>{it}</span></li>))}</ul>
              </div>
              {g.image && (<div className="mfg-shot"><img src={g.image.src} alt={g.image.alt} width={1400} /></div>)}
            </div>
          ))}
          <p style={{ marginTop: 24 }}>Sample data shown. Every XionERP plan includes every module. <Link to="/pricing">See pricing</Link>.</p>
        </div>
      </section>

      <section className="sol-sec sol-deep" id="flow">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">How it flows</div><h2 className="sec-h">From recipe to finished goods</h2></div>
          <ol className="sol-steps">{FLOW.map(([t, b]) => (<li key={t}><h3>{t}</h3><p>{b}</p></li>))}</ol>
        </div>
      </section>

      <section className="sol-sec mfg-alt" id="industries">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Industries</div><h2 className="sec-h">Built around the recipe, not the sector</h2>
            <p>If a product has a recipe, stages and a cost, XionERP can run it. Our deepest set-ups today are apparel and fashion, and food and consumer goods.</p></div>
          <div className="mfg-grid">
            {INDUSTRIES.map(([t, href]) => href
              ? (<Link className="fw-card" key={t} to={href} style={{ textDecoration: 'none', color: 'inherit' }}><h3>{t}</h3><p>Read the page for this industry</p></Link>)
              : (<div className="fw-card" key={t}><h3>{t}</h3><p>Bills of materials, production orders, costing and wastage</p></div>))}
          </div>
        </div>
      </section>

      <section className="sol-sec" id="connected">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Connected to the business</div><h2 className="sec-h">No second system for the factory</h2></div>
          <ul className="mfg-list">{CONNECTED.map((c) => (<li key={c}><span><Check /></span><span>{c}</span></li>))}</ul>
        </div>
      </section>

      <section className="sol-sec mfg-alt" id="roadmap">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">In development</div><h2 className="sec-h">What we are building next for larger manufacturers</h2>
            <p>These are not live yet. They are on our build list now. Tell us which matter to you and we will tell you where each stands.</p></div>
          <div className="mfg-grid">
            {ROADMAP.map(([t, b]) => (<div className="fw-card" key={t}><span className="mfg-tag">In development</span><h3>{t}</h3><p>{b}</p></div>))}
          </div>
        </div>
      </section>

      <section className="sol-sec" id="implementation">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Implementation</div><h2 className="sec-h">From first meeting to first production order</h2></div>
          <ol className="sol-steps">{STEPS_IMPLEMENT.map(([t, b]) => (<li key={t}><h3>{t}</h3><p>{b}</p></li>))}</ol>
          <p className="sol-para">Learn it free in the <Link to="/academy">XionERP Academy</Link>. Pricing is by number of users, with every module included. <Link to="/pricing">See pricing</Link>.</p>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">FAQ</div><h2 className="sec-h">Questions, answered</h2></div>
          <div className="faq-list">
            {FAQS.map(([q, a], i) => (
              <div className={'faq-item' + (open === i ? ' open' : '')} key={q}>
                <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>{q}<Plus /></button>
                <div className="faq-a" hidden={open !== i}>{a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-sec">
        <div className="wrap">
          <div className="sec-head"><h2 className="sec-h">Related on XionERP</h2></div>
          <div className="mfg-grid">
            <Link className="fw-card" to="/solutions/manufacturing-erp/" style={{ textDecoration: 'none', color: 'inherit' }}><h3>Manufacturing ERP with BOM and costing</h3><p>The module in detail</p></Link>
            <Link className="fw-card" to="/solutions/inventory-and-warehouse-management/" style={{ textDecoration: 'none', color: 'inherit' }}><h3>Inventory and warehouse management</h3><p>Stock, bins and transfers</p></Link>
            <Link className="fw-card" to="/academy/" style={{ textDecoration: 'none', color: 'inherit' }}><h3>XionERP Academy</h3><p>Manufacturing Expert course with certificate</p></Link>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <h2>Run your factory on one system</h2>
            <p>Start a 30-day free trial, or book a demo with your own products and recipes.</p>
            <a className="btn btn-white btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('mfg_final_cta', 'trial')}>Start your free trial</a>
            <div className="hero-note"><Check />No credit card &middot; Cancel anytime</div>
          </div>
        </div>
      </section>
    </>
  );
}
