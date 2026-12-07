import { Fragment, useEffect, useState } from 'react';

/**
 * "Your business" inside the partner login (/partners/kit): the partner's own
 * customers and licences, renewal dates, commission statements and the period
 * running now. Every figure comes from XionERP for the signed-in partner only.
 */
const API = 'https://cloud.xionerp.com/api/v1/public/partner-kit/me';
type Tab = 'customers' | 'renewals' | 'commission' | 'quarter';

const money = (n: number) => Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const whole = (n: number) => Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 0 });
const day = (s: string | null | undefined) => s ? new Date(`${s}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

async function get(path: string, session: string) {
  const r = await fetch(`${API}/${path}`, { headers: { Accept: 'application/json', Authorization: `Bearer ${session}` } });
  if (!r.ok) {
    let m = 'Could not load this. Please try again.';
    try { const b = await r.json(); if (b?.message) m = Array.isArray(b.message) ? b.message.join(' · ') : String(b.message); } catch { /* keep */ }
    const e: any = new Error(m); e.status = r.status; throw e;
  }
  return r.json();
}

const th: React.CSSProperties = { whiteSpace: 'nowrap' };
const num: React.CSSProperties = { textAlign: 'right', whiteSpace: 'nowrap' };

export default function PartnerBusiness({ session, partnerType, onSignedOut }: { session: string; partnerType: string; onSignedOut: () => void }) {
  const [tab, setTab] = useState<Tab>('customers');
  const [data, setData] = useState<Record<string, any>>({});
  const [err, setErr] = useState('');
  const [open, setOpen] = useState<{ id: string; lines: any[] } | null>(null);
  const [qStart, setQStart] = useState<string | undefined>();

  const load = async (t: Tab, start?: string) => {
    setErr('');
    try {
      const path = t === 'customers' ? 'business' : t === 'quarter' ? `quarter${start ? `?start=${start}` : ''}` : t;
      const d = await get(path, session);
      setData((x) => ({ ...x, [t]: d }));
    } catch (e: any) {
      if (e.status === 401) onSignedOut();
      setData((x) => ({ ...x, [t]: null })); setErr(e.message);
    }
  };
  useEffect(() => { load(tab, tab === 'quarter' ? qStart : undefined); }, [tab, qStart]);

  const showStatement = async (id: string) => {
    if (open?.id === id) { setOpen(null); return; }
    try { setOpen({ id, lines: (await get(`commission/${id}`, session)).lines }); } catch (e: any) { setErr(e.message); }
  };

  const tabs: [Tab, string][] = [['customers', 'Customers and licences'], ['renewals', 'Renewals'], ['commission', 'Commission'], ['quarter', partnerType === 'DISTRIBUTOR' ? 'This quarter' : 'This period']];
  const d = data[tab];

  return (
    <section className="sol-sec"><div className="wrap" style={{ maxWidth: 1040 }}>
      <div className="sec-head"><div className="sec-eyebrow">Your business</div><h2 className="sec-h">Customers, renewals and commission</h2>
        <p className="sec-sub">From XionERP, up to date as of now.</p></div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        {tabs.map(([k, l]) => (
          <button key={k} type="button" className={tab === k ? 'btn btn-primary' : 'btn btn-ghost'} onClick={() => setTab(k)}>{l}</button>))}
      </div>
      {err && <div role="alert" style={{ color: '#b42318', fontWeight: 600, marginBottom: 12 }}>{err}</div>}
      {d === undefined && !err && <p style={{ color: 'var(--muted)' }}>One moment…</p>}

      {tab === 'customers' && d && (
        <>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', margin: '4px 0 18px' }}>
            <Figure value={whole(d.companies.length)} label="customers" />
            {d.totals.map((t: any) => <Figure key={t.currency} value={`${whole(t.users)}`} label={`user licences invoiced (${t.currency})`} />)}
            {d.totals.map((t: any) => <Figure key={`n${t.currency}`} value={`${t.currency} ${money(t.net)}`} label={`invoiced before VAT, ${d.from.slice(0, 4)}`} />)}
          </div>
          <table className="compare-table" style={{ marginBottom: 20 }}>
            <thead><tr><th style={th}>Customer</th><th style={th}>Through</th><th style={th}>Since</th><th style={{ ...th, ...num }}>Invoices</th><th style={{ ...th, ...num }}>Users</th></tr></thead>
            <tbody>{d.companies.length ? d.companies.map((c: any) => (
              <tr key={c.code}><td><strong style={{ color: 'var(--navy)' }}>{c.name}</strong></td><td>{c.through}</td><td>{day(c.since)}</td><td style={num}>{c.invoices}</td><td style={num}>{whole(c.users)}</td></tr>))
              : <tr><td colSpan={5}>No customers linked to you yet.</td></tr>}</tbody>
          </table>
          <table className="compare-table">
            <thead><tr><th style={th}>Invoice</th><th style={th}>Date</th><th style={th}>Customer</th><th style={{ ...th, ...num }}>Users</th><th style={{ ...th, ...num }}>Before VAT</th><th style={{ ...th, ...num }}>Still due</th></tr></thead>
            <tbody>{d.invoices.length ? d.invoices.map((i: any) => (
              <tr key={i.number}><td>{i.number}</td><td>{day(i.date)}</td><td>{i.company}{i.through && partnerType === 'DISTRIBUTOR' ? <div style={{ fontSize: 12 }}>through {i.through}</div> : null}</td>
                <td style={num}>{whole(i.users)}</td><td style={num}>{i.currency} {money(i.net)}</td><td style={num}>{Number(i.balance) > 0 ? `${i.currency} ${money(i.balance)}` : 'Paid'}</td></tr>))
              : <tr><td colSpan={6}>No invoices this year.</td></tr>}</tbody>
          </table>
        </>)}

      {tab === 'renewals' && d && (
        <table className="compare-table">
          <thead><tr><th style={th}>Renews on</th><th style={th}>Customer</th><th style={th}>What</th><th style={th}>Every</th><th style={{ ...th, ...num }}>Amount</th></tr></thead>
          <tbody>{d.items.length ? d.items.map((r: any, i: number) => (
            <tr key={i}><td><strong style={{ color: 'var(--navy)' }}>{day(r.nextRenewalOn)}</strong></td><td>{r.company}{partnerType === 'DISTRIBUTOR' && r.through ? <div style={{ fontSize: 12 }}>through {r.through}</div> : null}</td>
              <td>{r.title}</td><td>{({ YEARLY: 'year', QUARTERLY: 'quarter', MONTHLY: 'month' } as any)[r.cycle] || r.cycle}</td><td style={num}>{r.currency} {money(r.amount)}</td></tr>))
            : <tr><td colSpan={5}>No renewals on record yet.</td></tr>}</tbody>
        </table>)}

      {tab === 'commission' && d && (d.note ? <div className="fw-card">{d.note}</div> : (
        <>
          {d.running && (
            <div className="fw-card" style={{ marginBottom: 16 }}>
              <div className="sec-eyebrow" style={{ marginBottom: 6 }}>{d.running.label}, so far</div>
              <div style={{ fontSize: 15 }}>{whole(d.running.newUsers)} new users · {d.running.earned.length ? d.running.earned.map((e: any) => `${e.currency} ${money(e.total)} earned${e.mdf ? ` + ${money(e.mdf)} MDF` : ''}`).join(' · ') : 'nothing collected yet'}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>Earned on money your customers have paid. The statement is made when the period ends.</div>
            </div>)}
          <table className="compare-table">
            <thead><tr><th style={th}>Period</th><th style={{ ...th, ...num }}>New users</th><th style={{ ...th, ...num }}>Collected</th><th style={{ ...th, ...num }}>Commission</th><th style={{ ...th, ...num }}>MDF</th><th style={th}>Bill</th></tr></thead>
            <tbody>{d.statements.length ? d.statements.map((s: any) => (
              <Fragment key={s.id}>
                <tr onClick={() => showStatement(s.id)} style={{ cursor: 'pointer' }}>
                  <td><strong style={{ color: 'var(--navy)' }}>{s.label}</strong> <span style={{ fontSize: 12 }}>{open?.id === s.id ? '▲' : '▼'}</span></td>
                  <td style={num}>{whole(s.newUsers)}</td><td style={num}>{s.currency} {money(s.collected)}</td><td style={num}><strong>{s.currency} {money(s.total)}</strong></td>
                  <td style={num}>{s.mdf ? `${s.currency} ${money(s.mdf)}` : '—'}</td><td>{s.billNumber || '—'}</td></tr>
                {open && open.id === s.id && (
                  <tr><td colSpan={6} style={{ background: 'var(--paper-2)' }}>
                    {open.lines.map((l: any, i: number) => (
                      <div key={i} style={{ display: 'flex', gap: 12, fontSize: 13, padding: '3px 0' }}>
                        <span style={{ minWidth: 110 }}>{l.invoiceNumber || ''}</span><span style={{ flex: 1 }}>{l.company}{l.users ? `, ${whole(l.users)} users` : ''} <em style={{ color: 'var(--muted)' }}>({l.reason})</em></span>
                        <span style={num}>{money(l.collected)} × {l.ratePct}% = <strong>{money(l.amount)}</strong></span></div>))}
                  </td></tr>)}
              </Fragment>))
              : <tr><td colSpan={6}>No statements yet. The first one is made when your first period ends.</td></tr>}</tbody>
          </table>
        </>))}

      {tab === 'quarter' && d && <Quarter v={d} onMove={setQStart} />}
    </div></section>
  );
}

function Figure({ value, label }: { value: string; label: string }) {
  return <div><div style={{ fontFamily: "'Fraunces',serif", fontSize: 30, color: 'var(--navy)', lineHeight: 1.1 }}>{value}</div><div style={{ fontSize: 12, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 4 }}>{label}</div></div>;
}

function Quarter({ v, onMove }: { v: any; onMove: (s: string) => void }) {
  const bands = v.bands || [];
  const size = (b: any, i: number) => b.to != null ? b.to - b.from : (i > 0 ? bands[i - 1].to - bands[i - 1].from : 150);
  const total = bands.reduce((n: number, b: any, i: number) => n + size(b, i), 0) || 1;
  const t = v.target;
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <button type="button" className="btn btn-ghost" onClick={() => onMove(v.period.previous)}>‹</button>
        <div><strong style={{ color: 'var(--navy)', fontSize: 18 }}>{v.period.label}</strong><div style={{ fontSize: 13, color: 'var(--muted)' }}>{v.period.running ? `day ${v.period.daysGone} of ${v.period.days}` : ''}</div></div>
        <button type="button" className="btn btn-ghost" onClick={() => onMove(v.period.next)}>›</button>
      </div>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginBottom: 18 }}>
        <Figure value={whole(v.newUsers)} label={`new users${v.pace != null ? `, on pace for ${whole(v.pace)}` : ''}`} />
        {t?.newUsers != null && <Figure value={`${Math.round(v.newUsers / Math.max(1, t.newUsers) * 100)}%`} label={`of your target of ${whole(t.newUsers)}`} />}
        {v.earned.map((e: any) => <Figure key={e.currency} value={`${e.currency} ${money(e.total)}`} label="earned so far" />)}
        {v.mdf.available.map((a: any) => <Figure key={`m${a.currency}`} value={`${a.currency} ${money(a.amount)}`} label="MDF available" />)}
      </div>
      <div className="fw-card" style={{ marginBottom: 16 }}>
        {v.nextBand && <div style={{ marginBottom: 10, fontSize: 15 }}><strong>{whole(Math.ceil(v.nextBand.usersToGo))}</strong> more new users to reach {v.nextBand.cashPct}%{v.nextBand.mdfPct ? ` + ${v.nextBand.mdfPct}% MDF` : ''}</div>}
        <div style={{ display: 'flex', gap: 4 }}>
          {bands.map((b: any, i: number) => (
            <div key={b.fromUsers} style={{ flex: size(b, i) / total }}>
              <div style={{ height: 18, borderRadius: 4, background: '#E8EEF5', overflow: 'hidden' }}>
                <div style={{ width: `${Math.min(1, b.users / Math.max(1e-9, size(b, i))) * 100}%`, height: '100%', background: b.state === 'CURRENT' ? '#103080' : '#4A7FBF' }} /></div>
              <div style={{ fontSize: 12, marginTop: 6 }}><strong>{Math.round(b.from) === 0 ? 1 : Math.round(b.from) + 1}{b.to != null ? `–${Math.round(b.to)}` : '+'}</strong> users · {b.cashPct}%{b.mdfPct ? ` + ${b.mdfPct}% MDF` : ''}</div>
            </div>))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
        {v.minimum && <div className="fw-card"><div className="sec-eyebrow" style={{ marginBottom: 6 }}>Minimum</div>
          <div>{v.minimum.met ? '✓ Met' : 'Not met yet'}: {whole(v.minimum.newUsers)} of {v.minimum.newUsersNeeded} new users, or {v.minimum.implDeals} of {v.minimum.implNeeded} implementation</div></div>}
        {(v.staffing.current || v.staffing.next) && <div className="fw-card"><div className="sec-eyebrow" style={{ marginBottom: 6 }}>Team</div>
          {[['This band', v.staffing.current], ['Next band', v.staffing.next]].filter(([, s]: any) => s).map(([k, s]: any) => (
            <div key={k}>{s.ok ? '✓' : '•'} {k}: {s.salesRepsNeeded} sales, {s.consultantsNeeded} certified consultants</div>))}</div>}
        {t && <div className="fw-card"><div className="sec-eyebrow" style={{ marginBottom: 6 }}>Target</div>
          {t.newUsers != null && <div>{whole(v.newUsers)} of {whole(t.newUsers)} new users</div>}
          {t.revenue != null && <div>{t.currency} {money(v.earned.find((e: any) => e.currency === t.currency)?.collected || 0)} of {money(t.revenue)} collected</div>}</div>}
        {v.mdf.expiresOn && <div className="fw-card"><div className="sec-eyebrow" style={{ marginBottom: 6 }}>MDF</div>
          <div>Earning {v.mdf.earningThisPeriod.map((a: any) => `${a.currency} ${money(a.amount)}`).join(', ') || 'nothing yet'} this period, usable until {day(v.mdf.expiresOn)}. MDF pays for your marketing, matched by your own spend.</div></div>}
      </div>
    </>
  );
}
