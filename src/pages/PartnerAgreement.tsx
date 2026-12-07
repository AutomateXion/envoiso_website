import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * The partner agreement, reached from the "Read and sign" link in the
 * congratulations email (#a=<48 hex>). The text comes from the server, filled
 * in for this partner; signing is typing a full name and title and ticking
 * "I have read and agree". The signed PDF is emailed, and the page then goes
 * straight on to the partner login.
 */
const API = 'https://cloud.xionerp.com/api/v1/public/partner-agreement';

type Block = { kind: 'h' | 'p' | 'li'; text: string } | { kind: 'table'; rows: string[][] };
type View = {
  title: string; version: number; status: 'SENT' | 'SIGNED'; blocks: Block[]; body: string;
  companyName: string; companySignerName: string; companySignerTitle: string; effectiveDate: string;
  partnerCompany: string; partnerCode: string; partnerType: string; country: string; contactName: string | null;
  signedAt: string | null; signerName: string | null; signerTitle: string | null; kitLink: string | null;
};

async function call(path: string, opts: { method?: string; body?: unknown } = {}) {
  const r = await fetch(`${API}/${path}`, {
    method: opts.method || 'GET',
    headers: { Accept: 'application/json', ...(opts.body !== undefined ? { 'Content-Type': 'application/json' } : {}) },
    body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
  });
  if (!r.ok) {
    let m = 'Something went wrong. Please try again.';
    try { const b = await r.json(); if (r.status === 429) m = 'Too many attempts. Please wait a few minutes.'; else if (b?.message) m = Array.isArray(b.message) ? b.message.join(' · ') : String(b.message); } catch { /* keep default */ }
    const e: any = new Error(m); e.status = r.status; throw e;
  }
  return r.json();
}

/** The fingerprint of the text shown, sent back with the signature so a changed text is refused. */
async function sha256(text: string): Promise<string | undefined> {
  try {
    const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch { return undefined; }
}

const when = (v: string | null) => (v ? new Date(v).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');

export default function PartnerAgreement() {
  const token = useMemo(() => (/[#&]a=([0-9a-f]{48})/.exec(window.location.hash) || [])[1] || '', []);
  const [view, setView] = useState<View | null>(null);
  const [state, setState] = useState<'loading' | 'read' | 'bad' | 'error'>('loading');
  const [badText, setBadText] = useState('');
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [signed, setSigned] = useState<{ kitLink: string; emailed: string[]; emailError: string | null } | null>(null);

  useEffect(() => {
    document.title = 'Your XionERP partner agreement';
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow'; document.head.appendChild(m);
    return () => { m.remove(); };
  }, []);

  useEffect(() => {
    if (!token) { setState('bad'); return; }
    call(token).then((v: View) => { setView(v); setName(v.contactName || ''); setState('read'); })
      .catch((e) => { setBadText(e.status === 404 ? e.message : ''); setState(e.status === 404 ? 'bad' : 'error'); });
  }, [token]);

  const sign = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('');
    if (name.trim().split(/\s+/).length < 2) { setMsg('Type your full name, first and last, as your signature.'); return; }
    if (title.trim().length < 2) { setMsg('Type your job title, e.g. Director.'); return; }
    if (!agree) { setMsg('Tick "I have read and agree" to sign.'); return; }
    setBusy(true);
    try {
      const r = await call(`${token}/sign`, { method: 'POST', body: { name: name.trim(), title: title.trim(), agree: true, bodySha256: await sha256(view!.body) } });
      setSigned({ kitLink: r.kitLink, emailed: r.emailed || [], emailError: r.emailError });
      window.scrollTo(0, 0);
    } catch (e2: any) { setMsg(e2.message); }
    finally { setBusy(false); }
  };

  const shell = (h: string, body: React.ReactNode) => (
    <section className="sol-sec"><div className="wrap" style={{ maxWidth: 640 }}>
      <span className="eb-pill eyebrow"><span className="dot" />XionERP partners</span>
      <h1 className="page-h" style={{ fontSize: 'clamp(28px, 5vw, 40px)', margin: '16px 0 10px', maxWidth: 'none', textAlign: 'left' }}>{h}</h1>
      <div style={{ color: 'var(--muted)', lineHeight: 1.6 }}>{body}</div>
    </div></section>
  );

  if (state === 'loading') return shell('One moment…', null);
  if (state === 'bad') return shell('This link is not valid', <p>{badText || 'Use the "Read and sign" link in the email we sent you.'} If you are stuck, reply to that email and we will help. <Link to="/partners">Back to Partners</Link></p>);
  if (state === 'error') return shell('We could not open your agreement', <p>Please try again in a few minutes.</p>);
  const v = view!;
  const pdf = `${API}/${token}/pdf`;

  if (signed) {
    return shell('Thank you, your agreement is signed', <>
      <p>Welcome to XionERP, {v.partnerCompany}. {signed.emailed.length && !signed.emailError
        ? 'Your signed copy is on its way to your email as a PDF.' : 'Download your signed copy below and keep it for your records.'}</p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 18 }}>
        <a className="btn btn-primary" href={signed.kitLink}>Open your partner login</a>
        <a className="btn btn-ghost" href={pdf}>Download the signed PDF</a>
      </div>
      <p style={{ fontSize: 14, marginTop: 18 }}>In your partner login you choose your password, then find your media kit, your customers, renewals and commission.</p>
    </>);
  }

  const isSigned = v.status === 'SIGNED';
  return (
    <>
      <section className="page-hero"><div className="wrap" style={{ maxWidth: 860 }}>
        <span className="eb-pill eyebrow"><span className="dot" />{v.partnerType === 'DISTRIBUTOR' ? 'Distributor' : 'Reseller'} · {v.partnerCode}</span>
        <h1 className="page-h">{v.title}</h1>
        <p className="page-sub">{isSigned
          ? `Signed by ${v.signerName}, ${v.signerTitle}, on ${when(v.signedAt)}.`
          : `Filled in for ${v.partnerCompany}. Please read it, then sign at the bottom. It takes a few minutes.`}</p>
        {isSigned && (
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
            {v.kitLink && <a className="btn btn-primary" href={v.kitLink}>Open your partner login</a>}
            <a className="btn btn-ghost" href={pdf}>Download the signed PDF</a>
          </div>)}
      </div></section>

      <section className="sol-sec"><div className="wrap" style={{ maxWidth: 860 }}>
        <div className="form-card" style={{ fontSize: 15, lineHeight: 1.65 }}>
          <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 14, marginBottom: 18 }}>between {v.companyName} and {v.partnerCompany}</div>
          {v.blocks.map((b, i) => {
            if (b.kind === 'h') return <h3 key={i} style={{ fontSize: 17, margin: '22px 0 6px', color: 'var(--navy, #103080)' }}>{b.text}</h3>;
            if (b.kind === 'li') return <div key={i} style={{ display: 'flex', gap: 10, margin: '4px 0' }}><span>•</span><span>{b.text}</span></div>;
            if (b.kind === 'p') return <p key={i} style={{ margin: '0 0 10px' }}>{b.text}</p>;
            if (b.kind !== 'table') return null;
            return (
              <div key={i} style={{ overflowX: 'auto', margin: '8px 0 14px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                  <tbody>{b.rows.map((r, j) => (
                    <tr key={j} style={{ background: j === 0 ? '#103080' : j % 2 === 0 ? '#F4F6FA' : undefined, color: j === 0 ? '#fff' : undefined }}>
                      {r.map((c, k) => <td key={k} style={{ padding: '8px 10px', fontWeight: j === 0 ? 600 : 400, borderBottom: '1px solid var(--line)' }}>{c}</td>)}
                    </tr>))}</tbody>
                </table>
              </div>);
          })}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginTop: 28 }}>
            <div style={{ border: '1px solid var(--line)', borderRadius: 10, padding: 16 }}>
              <div className="sec-eyebrow" style={{ marginBottom: 8 }}>For {v.companyName}</div>
              <div>{v.companySignerName}</div><div style={{ color: 'var(--muted)', fontSize: 14 }}>{v.companySignerTitle} · {v.effectiveDate}</div>
            </div>
            <div style={{ border: '1px solid var(--line)', borderRadius: 10, padding: 16 }}>
              <div className="sec-eyebrow" style={{ marginBottom: 8 }}>For {v.partnerCompany}</div>
              {isSigned
                ? <><div>{v.signerName}</div><div style={{ color: 'var(--muted)', fontSize: 14 }}>{v.signerTitle} · signed {when(v.signedAt)}</div></>
                : <div style={{ color: 'var(--muted)', fontSize: 14 }}>Your signature below</div>}
            </div>
          </div>

          {!isSigned && (
            <form onSubmit={sign} noValidate style={{ marginTop: 28, borderTop: '1px solid var(--line)', paddingTop: 22 }}>
              <div className="sec-eyebrow" style={{ marginBottom: 12 }}>Sign the agreement</div>
              <div className="form-row">
                <div className="field"><label htmlFor="sig_name">Your full name</label>
                  <input id="sig_name" type="text" maxLength={160} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></div>
                <div className="field"><label htmlFor="sig_title">Your job title</label>
                  <input id="sig_title" type="text" maxLength={120} autoComplete="organization-title" placeholder="e.g. Managing Director" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
              </div>
              {name.trim() && <div style={{ fontFamily: '"Brush Script MT", "Segoe Script", cursive', fontSize: 30, color: '#103080', margin: '4px 0 12px' }}>{name.trim()}</div>}
              <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer', fontWeight: 400, fontSize: 14, margin: '6px 0 14px' }}>
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 4 }} />
                <span>I have read and agree to this agreement, and I am authorised to sign it for {v.partnerCompany}. Typing my name is my signature.</span>
              </label>
              {msg && <div role="alert" style={{ fontSize: 14, fontWeight: 600, color: '#b42318', marginBottom: 12 }}>{msg}</div>}
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Signing…' : 'Sign the agreement'}</button>
                <a className="btn btn-ghost" href={pdf}>Download as PDF</a>
              </div>
            </form>)}
        </div>
      </div></section>
    </>
  );
}
