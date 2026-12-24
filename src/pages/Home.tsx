import solutions from '../data/solutions.json';
import { Check } from '../components/Icons';
import ModuleConstellation from '../components/ModuleConstellation';
import FeatureCategories from '../components/FeatureCategories';
import HeroMockup from '../components/HeroMockup';
import HeroBanners from '../components/HeroBanners';
import { APP_SIGNUP_URL } from '../components/Nav';
import { trackClick } from '../lib/analytics';
import { Link } from 'react-router-dom';
import ProductFamily from '../components/ProductFamily';
import VideoGallery from '../components/VideoGallery';
import { VIDEOS } from '../data/videos';

const TRUST_LOGOS = [
  { src: '/logo-shell.png', alt: 'Shell Oman Marketing' },
  { src: '/logo-royce.jpeg', alt: 'Royce World Group' },
  { src: '/logo-viking.png', alt: 'Viking' },
  { src: '/logo-hs.jpeg', alt: 'HS' },
  { src: '/logo-gs.png', alt: 'GS Group' },
  { src: '/logo-notebooklk.png', alt: 'notebook.lk', cls: 'logo-img logo-img--badge' },
  { src: '/logo-gulfcoat.png', alt: 'Gulf Coat Paints' },
  { src: '/logo-noir.png', alt: 'NOIR' },
  { src: '/logo-trichy.png', alt: 'Trichy Trading' },
  { src: '/logo-newcitypoint.png', alt: 'New City Point Private Limited', cls: 'logo-img logo-img--badge' },
  { src: '/logo-technocity.png', alt: 'Technocity Dubai', cls: 'logo-img logo-img--wide' },
  { src: '/logo-centralhardware.png', alt: 'Central Hardware, Yatiyantota', cls: 'logo-img logo-img--badge' },
  { src: '/logo-rajarata.png', alt: 'Rajarata Hardware', cls: 'logo-img logo-img--tall' },
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <HeroBanners />
          <span className="eyebrow"><span className="dot" />AI-enabled cloud ERP for Oman, Qatar, UAE and Sri Lanka</span>
          <h1 className="hero-h">Your whole business, in <em>one</em> flow.</h1>
          <p className="hero-sub">XionERP is a cloud ERP system for growing businesses in the GCC and Sri Lanka. It brings accounting, sales, inventory, CRM, <Link to="/manufacturing/">manufacturing</Link>, HR, projects and e-invoicing into a single platform &mdash; so your numbers, stock and customers finally speak to each other. Ask Claude about your business, answer customers on WhatsApp with an AI assistant, and sell online with Webstore.</p>
          <div className="hero-cta">
            <a className="btn btn-primary btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('hero_start_trial', 'Start free trial (hero)')}>Start free trial</a>
            <Link className="btn btn-ghost btn-lg" to="/pricing" onClick={() => trackClick('hero_see_pricing', 'See pricing')}>See pricing</Link>
          </div>
          <div className="hero-note"><Check />30-day free trial &middot; No credit card required</div>
          <div className="hero-einvoice">
            <span className="ff-badge"><Check />E-invoice files</span>
            Built for Oman e-invoicing (UBL 2.1) ahead of the OTA rollout
          </div>
          <div className="hero-shot">
            <HeroMockup />
          </div>
        </div>
        <div className="trust">
          <div className="wrap trust-in">
            <span className="trust-label">Trusted by teams across the GCC</span>
            <div className="trust-marquee">
              <div className="trust-track">
                <div className="trust-group">
                  {TRUST_LOGOS.map((l) => (
                    <img key={l.src} src={l.src} alt={l.alt} className={l.cls || 'logo-img'} />
                  ))}
                </div>
                <div className="trust-group" aria-hidden="true">
                  {TRUST_LOGOS.map((l) => (
                    <img key={l.src + '-dup'} src={l.src} alt="" className={l.cls || 'logo-img'} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="prob">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">Why XionERP</div>
            <h2 className="sec-h">One system for the whole business &mdash; 18 modules, one set of numbers</h2>
            <p className="sec-sub">From accounts, sales and stock to <Link to="/manufacturing/">manufacturing</Link>, HR, WhatsApp, Facebook and Instagram, the online store and the owner&rsquo;s dashboard &mdash; every module runs on the same data, so month-end stops being a guessing game.</p>
          </div>
          <div className="prob-grid">
            <div className="prob-before prob-col">
              <h3>Business as usual</h3>
              <ul className="prob-list">
                <li><svg className="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}><path d="M18 6L6 18M6 6l12 12" /></svg>Accounts in one place, sales and stock in another</li>
                <li><svg className="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}><path d="M18 6L6 18M6 6l12 12" /></svg>Stock counts that never match the books</li>
                <li><svg className="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}><path d="M18 6L6 18M6 6l12 12" /></svg>Customer chats scattered across personal phones</li>
                <li><svg className="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}><path d="M18 6L6 18M6 6l12 12" /></svg>No single view of cash, receivables or profit</li>
              </ul>
            </div>
            <div className="prob-after prob-col">
              <h3>Business on XionERP</h3>
              <ul className="prob-list">
                <li><span className="c"><Check /></span>One platform from quote to cash to ledger</li>
                <li><span className="c"><Check /></span>Sales reduce stock and post cost automatically</li>
                <li><span className="c"><Check /></span>GCC e-invoicing built in, compliant by default</li>
                <li><span className="c"><Check /></span>A CEO Dashboard for cash, profit and aging, live</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mods" id="features">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">One platform, every function</div>
            <h2 className="sec-h">Everything connected, by design</h2>
            <p className="sec-sub">One platform where every module shares the same data &mdash; so your numbers, stock and customers always agree. Tap a module to see what it does.</p>
          </div>
          <ModuleConstellation />
        </div>
      </section>

      <section className="mods" id="all-features">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">Beyond the basics</div>
            <h2 className="sec-h">What you get that most all-in-one platforms don't bundle</h2>
            <p className="sec-sub">These usually mean a separate app, a separate contract, or both. On XionERP they're just part of the platform.</p>
          </div>
          <FeatureCategories />
        </div>
      </section>

      <VideoGallery id="videos" videos={VIDEOS} eyebrow="See it in action" heading="XionERP in short videos" sub="Real screens, real workflows: sales, stock, manufacturing, POS and your CEO dashboard. Press play to watch." />

      <section className="comp" id="compliance">
        <div className="wrap comp-grid">
          <div>
            <div className="sec-eyebrow" style={{ color: 'var(--blue-lt)' }}>Built for the region</div>
            <h2>Compliant in the GCC, by default</h2>
            <p>XionERP speaks the language of regional finance &mdash; Arabic e-invoicing, OMR to three decimals, multi-currency, and IFRS-standard reporting out of the box. No bolt-ons, no scramble before a deadline.</p>
            <div className="badge-row">
              <div className="cbadge"><Check />E-invoicing ready (UBL 2.1)</div>
              <div className="cbadge"><Check />IFRS financials</div>
              <div className="cbadge"><Check />Multi-currency</div>
              <div className="cbadge"><Check />VAT &amp; tax reporting</div>
            </div>
            <div style={{ marginTop: 28 }}>
              <Link className="btn btn-white" to="/compliance" onClick={() => trackClick('home_fawtara_timeline', 'See the e-invoicing timeline')}>See the e-invoicing timeline &rarr;</Link>
            </div>
          </div>
          <div className="comp-stat">
            <div className="row"><span className="lbl">Decimal precision (OMR)</span><span className="big">3</span></div>
            <div className="row"><span className="lbl">Business modules</span><span className="big">18+</span></div>
            <div className="row"><span className="lbl">Setup to first invoice</span><span className="big">1 day</span></div>
            <div className="row"><span className="lbl">Free trial</span><span className="big">30 days</span></div>
          </div>
        </div>
      </section>

      <ProductFamily />

      <section className="mods" id="solutions">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">Solutions</div>
            <h2 className="sec-h">What you can run on XionERP</h2>
            <p className="sec-sub">Pick the part of the business you want to fix first. Every area runs on the same data, so adding the next one does not mean another system.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {solutions.solutions.filter((s) => s.kind === 'module').map((s) => (
              <Link className="fw-card" key={s.slug} to={`/solutions/${s.slug}/`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>{s.eyebrow}</h3>
                <p>{s.h1}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <h2>Bring your business into one flow</h2>
            <p>Join growing teams running finance, sales, stock and projects on a single platform. Set up in a day, free for 30 days.</p>
            <a className="btn btn-white btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('home_final_cta', 'Start your free trial (final CTA)')}>Start your free trial</a>
            <div className="hero-note"><Check />No credit card &middot; Cancel anytime</div>
          </div>
        </div>
      </section>
    </>
  );
}
