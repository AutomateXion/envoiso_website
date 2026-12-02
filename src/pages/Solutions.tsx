import { Link } from 'react-router-dom';
import { Check } from '../components/Icons';
import { APP_SIGNUP_URL } from '../components/Nav';
import { trackClick } from '../lib/analytics';
import data from '../data/solutions.json';
import seo from '../data/seo.json';

const KINDS: { kind: string; heading: string; blurb: string }[] = [
  { kind: 'module', heading: 'ERP solutions by module', blurb: 'Accounting, inventory, sales, HR, manufacturing and more, all on one cloud ERP system.' },
  { kind: 'industry', heading: 'ERP solutions by industry', blurb: 'How retailers, traders, electronics dealers and manufacturers use XionERP.' },
  { kind: 'country', heading: 'ERP software by country', blurb: 'Local currency, VAT and payroll rules for the markets we serve.' },
  { kind: 'compare', heading: 'Compare with other software', blurb: 'Moving from another system? See what changes and how to start.' },
];

export default function Solutions() {
  const crumbLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'XionERP', item: seo.origin + '/' },
      { '@type': 'ListItem', position: 2, name: 'ERP solutions', item: seo.origin + '/solutions/' },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow"><span className="dot" />ERP solutions</span>
          <h1 className="page-h">ERP solutions for every part of your business</h1>
          <p className="page-sub">XionERP is a cloud ERP system and ERP software for businesses in Oman, Qatar, the UAE, Kuwait, Bahrain and Sri Lanka. Every plan includes every module, so you choose the ERP solutions you need by module, industry or country, and use them all on one platform. New to ERP? Read <Link to="/solutions/what-is-an-erp-system/">what an ERP system is</Link>.</p>
          <div className="hero-cta" style={{ marginTop: 24 }}>
            <a className="btn btn-primary btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('solutions_start_trial', 'index')}>Start free trial</a>
            <Link className="btn btn-ghost btn-lg" to="/pricing">See pricing</Link>
          </div>
        </div>
      </section>
      {KINDS.map(({ kind, heading, blurb }) => (
        <section className="sol-sec" key={kind}>
          <div className="wrap">
            <div className="sec-head">
              <h2 className="sec-h">{heading}</h2>
              <p>{blurb}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
              {data.solutions.filter((s) => s.kind === kind).map((s) => (
                <Link className="fw-card" key={s.slug} to={`/solutions/${s.slug}/`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <h3>{s.eyebrow}</h3>
                  <p>{s.h1}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <h2>See it on your own numbers</h2>
            <p>Start a 30-day free trial and run your own data through XionERP.</p>
            <a className="btn btn-white btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('solutions_final_cta', 'index')}>Start your free trial</a>
            <div className="hero-note"><Check />No credit card &middot; Cancel anytime</div>
          </div>
        </div>
      </section>
    </>
  );
}
