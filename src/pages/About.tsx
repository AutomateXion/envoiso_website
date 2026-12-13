import { APP_SIGNUP_URL } from '../components/Nav';
import { trackClick } from '../lib/analytics';
import { Check } from '../components/Icons';

const VALUES = [
  { n: '01', title: 'Intelligence', body: 'Every module runs on the same data, so decisions are made on real numbers — not a spreadsheet that\u2019s three days stale.' },
  { n: '02', title: 'Flow', body: 'Work should move without friction between teams. A sale should update stock. An invoice should update the ledger. Nothing re-typed twice.' },
  { n: '03', title: 'Trust', body: 'Compliance isn\u2019t a feature you bolt on before a deadline. It\u2019s built into how the platform generates and stores every record.' },
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow"><span className="dot" />About XionERP</span>
          <h1 className="page-h">Built by people who've run GCC operations, not just software</h1>
          <p className="page-sub">XionERP exists because too many growing businesses in the region are still stitching together spreadsheets and separate apps to run finance, sales, stock and customer chats.</p>
        </div>
      </section>

      <section className="about-story">
        <div className="wrap about-grid">
          <div>
            <h2>Our story</h2>
            <p>XionERP is built by AutomateXion, a digital transformation consultancy founded in Dubai in 2014. The product itself was started in Sri Lanka in 2024 by a team with more than 20 years of combined experience delivering digital transformation and enterprise consulting across the Middle East, South Asia and Asia-Pacific — work that repeatedly surfaced the same problem: growing companies outgrow spreadsheets long before they can justify an enterprise ERP price tag or a six-month implementation.</p>
            <p>We built XionERP to close that gap — a single cloud platform covering accounting, sales, CRM, inventory, purchase, manufacturing, projects and assets, with GCC compliance (including Oman's e-invoicing mandate) built in from day one rather than added later as a costly integration. The company has since grown into the GCC, with its team now operating in Oman.</p>
          </div>
          <div className="about-side">
            <div className="about-stats">
              <div className="about-stat"><span className="big">2014</span><span className="lbl">AutomateXion founded in Dubai</span></div>
              <div className="about-stat"><span className="big">10+</span><span className="lbl">Core business modules in one platform</span></div>
              <div className="about-stat"><span className="big">20+ yrs</span><span className="lbl">Combined regional operating experience</span></div>
              <div className="about-stat"><span className="big">2</span><span className="lbl">Countries: Oman &amp; Sri Lanka</span></div>
            </div>
            <div className="about-quote">
              <span className="about-quote-mark">&ldquo;</span>
              <p>The name reflects the mission: <strong>Intelligence</strong> to see your business clearly, <strong>Flow</strong> so work moves without friction between teams, and <strong>Trust</strong> so compliance and financial reporting are never a scramble.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">What we believe</div>
            <h2 className="sec-h">Three ideas behind every decision we make</h2>
          </div>
          <div className="value-grid">
            {VALUES.map(v => (
              <div className="value-card" key={v.n}>
                <div className="vnum">{v.n}</div>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="regions">
        <div className="wrap">
          <div className="sec-head" style={{ maxWidth: 640 }}>
            <div className="sec-eyebrow" style={{ color: 'var(--blue-lt)' }}>Where we operate</div>
            <h2 className="sec-h" style={{ color: '#fff' }}>Built in the region, for the region</h2>
            <p className="sec-sub" style={{ color: '#bccbdb' }}>XionERP operates from Oman, with an engineering base in Sri Lanka — and serves growing businesses across Oman, Qatar, the UAE and Sri Lanka.</p>
          </div>
          <div className="region-grid">
            <div className="region-card">
              <h3>Oman</h3>
              <p>Product strategy and GCC compliance — including our e-invoicing work aligned with Oman Tax Authority requirements.</p>
            </div>
            <div className="region-card">
              <h3>Sri Lanka</h3>
              <p>Engineering and platform development, building the accounting, ERP and e-invoicing core that powers every XionERP workspace.</p>
            </div>
            <div className="region-card">
              <h3>Qatar</h3>
              <p>Serving Qatar's growing businesses with the same multi-currency, GCC-compliant platform, ready as the country's own e-invoicing requirements take shape.</p>
            </div>
            <div className="region-card">
              <h3>United Arab Emirates</h3>
              <p>Supporting UAE businesses with multi-entity, multi-currency operations and full VAT-ready financial reporting.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <h2>Come see the platform for yourself</h2>
            <p>Start a free trial and run your own numbers through XionERP — no credit card, no sales call required to get started.</p>
            <a className="btn btn-white btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('about_final_cta', 'Start your free trial (final CTA)')}>Start your free trial</a>
            <div className="hero-note"><Check />30-day free trial &middot; Cancel anytime</div>
          </div>
        </div>
      </section>
    </>
  );
}
