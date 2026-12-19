import { PRESS, PUBLICATION } from '../data/press';

const fmt = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Press() {
  const ld = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'XionERP in the press', url: 'https://xionerp.com/press/',
    mainEntity: { '@type': 'ItemList', itemListElement: PRESS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: p.url, name: p.title })) },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow"><span className="dot" />In the press</span>
          <h1 className="page-h">XionERP in the press</h1>
          <p className="page-sub">Guides and news on e-invoicing, VAT, payroll and cloud software for businesses in the GCC and Sri Lanka, from <a href={PUBLICATION.url} target="_blank" rel="noopener">{PUBLICATION.name}</a>.</p>
        </div>
      </section>
      <section>
        <div className="wrap" style={{ maxWidth: 860, paddingTop: 8, paddingBottom: 64 }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {PRESS.map((p) => (
              <li key={p.url} style={{ padding: '22px 0', borderBottom: '1px solid rgba(16,49,128,.12)' }}>
                <div style={{ fontSize: 13, letterSpacing: '.04em', textTransform: 'uppercase', opacity: .7, marginBottom: 6 }}>
                  {PUBLICATION.name} · {p.region} · {fmt(p.date)}
                </div>
                <h2 style={{ fontSize: 21, margin: "0 0 6px" }}><a href={p.url} target="_blank" rel="noopener" style={{ color: "#103180", textDecoration: "none" }}>{p.title}</a></h2>
                <p style={{ margin: 0, opacity: .85 }}>{p.desc}</p>
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 14, opacity: .7, marginTop: 24 }}>Inside Global Businesses and XionERP share the same owner. The magazine's articles are written by its own newsroom.</p>
        </div>
      </section>
    </>
  );
}
