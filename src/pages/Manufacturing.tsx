import VideoGallery from '../components/VideoGallery';
import { VIDEOS } from '../data/videos';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus } from '../components/Icons';
import { APP_SIGNUP_URL } from '../components/Nav';
import { trackClick } from '../lib/analytics';
import seo from '../data/seo.json';
import { OrderToLedger, CutSewFinish, OneSystem } from '../components/MfgDiagrams';
import { PRODUCTION_TYPES, GROUPS, INDUSTRIES, STEPS_IMPLEMENT, FAQS } from '../data/manufacturing';

const MENU: [string, string][] = [
  ['flow', 'Order to ledger'], ['types', 'Production types'], ['capabilities', 'Capabilities'], ['cutsew', 'Cut and sew'],
  ['system', 'One system'], ['industries', 'Industries'], ['implementation', 'Implementation'], ['faq', 'FAQ'],
];
const CHIPS = ['Recipe to ledger, one system', 'Scan-and-record shop floor', 'Subcontract and piece-rate work', 'Every module on every plan'];

function Frame({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={'mfg-frame ' + className}>
      <div className="mfg-frame-bar"><i /><i /><i /><span>cloud.xionerp.com</span></div>
      <img src={src} alt={alt} width={1400} />
    </div>
  );
}

export default function Manufacturing() {
  const [open, setOpen] = useState<number | null>(0);
  const [tab, setTab] = useState(0);
  const g = GROUPS[tab];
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

      <header className="mfg-hero">
        <div className="wrap mfg-hero-in">
          <div className="mfg-hero-text">
            <span className="mfg-eyebrow">Manufacturing ERP</span>
            <h1>Run the factory and the books on <em>one</em> system</h1>
            <p>Bill of materials, production plan, shop floor, quality, subcontract and real costing, on the same stock and ledger as sales, purchasing, payroll and e-invoicing. For any product that has a recipe.</p>
            <div className="mfg-cta">
              <a className="btn btn-primary btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('mfg_start_trial', 'hero')}>Start 30-day free trial</a>
              <Link className="btn btn-lg mfg-btn-line" to="/contact" onClick={() => trackClick('mfg_demo', 'hero')}>Book a manufacturing demo</Link>
            </div>
            <div className="mfg-chips">{CHIPS.map((c) => (<span key={c}><Check />{c}</span>))}</div>
          </div>
          <div className="mfg-hero-art">
            <Frame src="/manufacturing/plan.jpg" alt="XionERP Production Plan: products to make, orders waiting, orders being made and materials needed" className="main" />
            <Frame src="/manufacturing/analysis.jpg" alt="XionERP Manufacturing Analysis: value made, yield, material efficiency, first-pass quality" className="float" />
          </div>
        </div>
      </header>

      <div className="mfg-menu"><div className="wrap mfg-menu-in">
        {MENU.map(([id, label]) => (<button key={id} onClick={() => go(id)}>{label}</button>))}
        <a className="btn btn-primary" href={APP_SIGNUP_URL} onClick={() => trackClick('mfg_start_trial', 'menu')}>Start free trial</a>
      </div></div>

      <section className="mfg-sec" id="flow">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Order to ledger</div><h2 className="sec-h">One order, followed all the way through</h2>
            <p>A customer order sets the plan. The plan raises the purchase and the production order. The floor reports as it works, quality gates the goods, and finished goods land in stock at what they really cost.</p></div>
          <div className="mfg-diagram"><OrderToLedger /></div>
        </div>
      </section>

      <section className="mfg-sec mfg-alt" id="types">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Production types</div><h2 className="sec-h">However you make it</h2></div>
          <div className="mfg-types">
            {PRODUCTION_TYPES.map(([t, b], i) => (<div className="mfg-type" key={t}><span className="mfg-num">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{b}</p></div>))}
          </div>
        </div>
      </section>

      <section className="mfg-sec" id="capabilities">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Capabilities</div><h2 className="sec-h">Everything from recipe to ledger</h2></div>
          <div className="mfg-tabs" role="tablist">
            {GROUPS.map((x, i) => (<button key={x.id} role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>{x.title}</button>))}
          </div>
          <div className="mfg-cap">
            <div className="mfg-cap-text">
              <h3>{g.blurb}</h3>
              <ul>{g.items.map((it) => (<li key={it}><Check />{it}</li>))}</ul>
            </div>
            {g.image && <Frame src={g.image.src} alt={g.image.alt} />}
          </div>
          <p className="mfg-note">Screens show sample data. Every XionERP plan includes every module. <Link to="/pricing">See pricing</Link>.</p>
        </div>
      </section>

      <section className="mfg-sec mfg-dark" id="cutsew">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Cut, sew and finish</div><h2 className="sec-h">From fabric roll to shipment, with outside work built in</h2>
            <p>Our deepest set-up. Bundles carry a coupon you scan, operators scan their badge, and work sent outside comes back through the same quality gates.</p></div>
          <div className="mfg-diagram dark"><CutSewFinish /></div>
        </div>
      </section>

      <section className="mfg-sec" id="system">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">One system</div><h2 className="sec-h">No second system for the factory</h2>
            <p>Materials are bought with landed cost, goods move through the same warehouses as sales, and every production figure lands on the same ledger. Roles, approvals and an audit trail apply across all of it.</p></div>
          <div className="mfg-diagram plain"><OneSystem /></div>
        </div>
      </section>

      <section className="mfg-sec mfg-alt" id="industries">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Industries</div><h2 className="sec-h">Built around the recipe, not the sector</h2>
            <p>If a product has a recipe, stages and a cost, XionERP can run it. Our deepest set-ups today are apparel and fashion, and food and consumer goods.</p></div>
          <div className="mfg-pills">
            {INDUSTRIES.map(([t, href]) => href ? (<Link key={t} to={href} className="on">{t} &rarr;</Link>) : (<span key={t}>{t}</span>))}
          </div>
        </div>
      </section>

      <section className="mfg-sec" id="implementation">
        <div className="wrap">
          <div className="sec-head"><div className="sec-eyebrow">Implementation</div><h2 className="sec-h">From first meeting to first production order</h2></div>
          <ol className="mfg-steps">
            {STEPS_IMPLEMENT.map(([t, b], i) => (<li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{b}</p></li>))}
          </ol>
          <p className="mfg-note">Learn it free in the <Link to="/academy">XionERP Academy</Link>. Pricing is by number of users, with every module included. <Link to="/pricing">See pricing</Link>.</p>
        </div>
      </section>

      <VideoGallery id="videos" videos={VIDEOS.filter((v) => v.group === 'manufacturing')} eyebrow="Watch" heading="Manufacturing in XionERP, on video" sub="Real screens from a factory run: recipes, planning, the sewing floor, print jobs and reports." />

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

      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <h2>Run your factory on one system</h2>
            <p>Start a 30-day free trial, or book a demo with your own products and recipes.</p>
            <a className="btn btn-white btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('mfg_final_cta', 'trial')}>Start your free trial</a>
            <div className="hero-note"><Check />No credit card &middot; Cancel anytime</div>
            <p style={{ marginTop: 18, fontSize: 14 }}><Link to="/solutions/manufacturing-erp/" style={{ color: '#fff' }}>Manufacturing module in detail</Link> &middot; <Link to="/solutions/inventory-and-warehouse-management/" style={{ color: '#fff' }}>Inventory and warehouses</Link> &middot; <Link to="/academy" style={{ color: '#fff' }}>Academy</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
