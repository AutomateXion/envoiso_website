import { Check, Shield, FileCheck, Globe, Clock } from '../components/Icons';
import { APP_SIGNUP_URL } from '../components/Nav';
import { trackClick } from '../lib/analytics';

const TIMELINE = [
  { mark: <Check />, done: true,  tag: 'Complete', title: 'OTA becomes a Peppol Authority', body: 'The Oman Tax Authority was approved as an official Peppol Authority, adopting the Peppol five-corner model as the backbone of the national e-invoicing system — supplier, supplier\u2019s service provider, buyer\u2019s service provider, buyer, with reporting to the OTA.' },
  { mark: <Check />, done: true,  tag: 'Complete', title: 'Sandbox & technical specification', body: 'A developer sandbox opened for testing, and the OTA published its PINT-OM technical specification and a draft data dictionary defining the fields, formats and validation rules for a compliant e-invoice.' },
  { mark: <Check />, done: true,  tag: 'In progress', title: 'Service provider accreditation', body: 'Accredited Service Providers (ASPs) — the certified intermediaries that transmit e-invoices to the national e-invoicing platform — are being registered and tested ahead of go-live.' },
  { mark: <Check />, done: true,  tag: 'From August 2026', title: 'Voluntary pilot', body: 'About 100 large taxpayers notified by the OTA began a voluntary pilot in August 2026. No legal duty to issue e-invoices arises before the dates below.' },
  { mark: '1', done: false, tag: '1 April 2027', title: 'Group A: annual supplies above OMR 5 million', body: 'E-invoicing becomes mandatory for VAT-registered businesses with annual supplies above OMR 5 million, under OTA Decision No. 189/2026. Invoices must be issued as structured e-invoices through an Accredited Service Provider.' },
  { mark: '2', done: false, tag: '1 October 2027', title: 'Group B: all other VAT-registered businesses', body: 'Every other VAT-registered business, including SMEs, comes into scope. No industry-wide exceptions have been announced; a business can apply to the OTA for a temporary exemption, and VAT returns and payments still apply.' },
  { mark: '3', done: false, tag: 'Date not confirmed', title: 'Government transactions (B2G)', body: 'Government entities as issuers are not covered by the Decision. The OTA has not confirmed a date.' },
];

const CARDS = [
  { icon: <Shield />, title: 'Peppol five-corner model', body: 'Invoices move from your ERP to your Accredited Service Provider, to your counterparty\u2019s provider, to them — with tax data reported to the OTA in parallel. XionERP is built to plug into this model as an ASP integration becomes available.' },
  { icon: <FileCheck />, title: 'UBL 2.1 & PINT-OM ready', body: 'XionERP generates structured invoices aligned with the international UBL 2.1 standard and the Omani PINT-OM specification, so your data is in the shape the Oman Tax Authority expects from day one.' },
  { icon: <Globe />, title: 'Built for GCC finance', body: 'Three-decimal OMR, multi-currency, Arabic-ready invoicing and IFRS-standard reporting are native to the platform — not bolt-ons added for one regulation.' },
  { icon: <Clock />, title: '10-year digital archiving', body: 'Every e-invoice is stored securely and retrievable for the audit and retention periods regulators expect, without you having to manage a separate archive.' },
];

export default function Compliance() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow"><span className="dot" />Compliance</span>
          <h1 className="page-h">Oman e-invoicing, explained &mdash; and ready when you are</h1>
          <p className="page-sub">Oman's e-invoicing mandate starts on 1 April 2027 for businesses with annual supplies above OMR 5 million, and on 1 October 2027 for every other VAT-registered business. Here's what's confirmed, what's still provisional, and how XionERP fits in.</p>
        </div>
      </section>

      <section className="fw-intro">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">What is Oman e-invoicing</div>
            <h2 className="sec-h">Oman's B2B e-invoicing mandate</h2>
            <p className="sec-sub">Oman's e-invoicing is the Oman Tax Authority's programme requiring VAT-registered businesses to issue structured, machine-readable e-invoices instead of paper or PDF documents — validated in real time and reported through a Peppol-based network.</p>
          </div>
        </div>
      </section>

      <section className="fw-timeline">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">Rollout timeline</div>
            <h2 className="sec-h">Where the OTA rollout stands today</h2>
            <p className="sec-sub">The 1 April 2027 and 1 October 2027 dates come from OTA Decision No. 189/2026, as reported by tax advisers. The OTA's own FAQ may still show its earlier four-phase schedule, so plan against these dates and confirm with the OTA.</p>
          </div>
          <div className="fw-steps">
            {TIMELINE.map((s, i) => (
              <div className={'fw-step' + (s.done ? ' done' : '')} key={i}>
                <div className="fw-step-num">{s.mark}</div>
                <div className="fw-step-body">
                  <span className="fw-step-tag">{s.tag}</span>
                  <h3 style={{ marginTop: 10 }}>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fw-grid">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {CARDS.map(c => (
            <div className="fw-card" key={c.title}>
              <h3>{c.icon}{c.title}</h3>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="comp">
        <div className="wrap comp-grid">
          <div>
            <div className="sec-eyebrow" style={{ color: 'var(--blue-lt)' }}>Get ahead of your date</div>
            <h2>Don't wait for a deadline to find out you're not ready</h2>
            <p>Whichever group your business falls into, the groundwork is the same: clean VAT data, an ERP that can produce structured invoices, and a service provider relationship in place before go-live.</p>
            <div className="badge-row">
              <div className="cbadge"><Check />UBL 2.1 / PINT-OM formats</div>
              <div className="cbadge"><Check />IFRS-standard reporting</div>
              <div className="cbadge"><Check />Multi-currency &amp; OMR to 3 decimals</div>
              <div className="cbadge"><Check />10-year e-invoice archiving</div>
            </div>
          </div>
          <div className="comp-stat">
            <div className="row"><span className="lbl">Mandate starts (above OMR 5m)</span><span className="big">1 Apr 2027</span></div>
            <div className="row"><span className="lbl">All VAT-registered businesses</span><span className="big">1 Oct 2027</span></div>
            <div className="row"><span className="lbl">Invoice retention</span><span className="big">10 yrs</span></div>
            <div className="row"><span className="lbl">Setup to first invoice</span><span className="big">1 day</span></div>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <h2>Get your e-invoicing readiness sorted early</h2>
            <p>Start a free trial and see how XionERP structures your invoicing for Oman's e-invoicing mandate &mdash; well before your date arrives.</p>
            <a className="btn btn-white btn-lg" href={APP_SIGNUP_URL} onClick={() => trackClick('compliance_final_cta', 'Start your free trial (final CTA)')}>Start your free trial</a>
            <div className="hero-note"><Check />No credit card &middot; Cancel anytime</div>
          </div>
        </div>
      </section>
    </>
  );
}
