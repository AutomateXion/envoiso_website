import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * The second step of a partner application, reached from the emailed link
 * (#q=<48 hex>). The questions come from the server, so a question or a
 * requirement is changed in Platform without touching this page. Answers can
 * be saved and finished later; sending checks every required answer.
 */
const API = 'https://cloud.xionerp.com/api/v1/public/partner-questionnaire';
const MAX_FILE = 5_000_000;

type Q = { code: string; section: string; label: string; help: string | null; answerType: string; required: boolean; need: string };
type F = { fileId: string; questionCode: string; fileName: string; size: number };
type View = { companyName: string; contactName: string; partnerType: string; country: string; open: boolean; decided: boolean;
  submittedAt: string | null; answers: Record<string, string>; files: F[]; questions: Q[] };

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

const readFile = (file: File) => new Promise<string>((res, rej) => {
  const fr = new FileReader(); fr.onload = () => res(String(fr.result)); fr.onerror = () => rej(new Error('Could not read that file.')); fr.readAsDataURL(file);
});

export default function PartnerDetails() {
  const token = useMemo(() => (/[#&]q=([0-9a-f]{48})/.exec(window.location.hash) || [])[1] || '', []);
  const [view, setView] = useState<View | null>(null);
  const [state, setState] = useState<'loading' | 'form' | 'done' | 'bad' | 'error'>('loading');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<F[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [busy, setBusy] = useState('');

  useEffect(() => {
    document.title = 'Complete your XionERP partner application';
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow'; document.head.appendChild(m);
    return () => { m.remove(); };
  }, []);

  useEffect(() => {
    if (!token) { setState('bad'); return; }
    call(token).then((v: View) => { setView(v); setAnswers(v.answers || {}); setFiles(v.files || []); setState('form'); })
      .catch((e) => setState(e.status === 404 ? 'bad' : 'error'));
  }, [token]);

  const set = (code: string, v: string) => setAnswers((a) => ({ ...a, [code]: v }));

  const upload = async (q: Q, file: File | undefined) => {
    if (!file) return;
    setMsg(null);
    if (!/^(application\/pdf|image\/png|image\/jpeg)$/.test(file.type)) { setMsg({ ok: false, t: 'Choose a PDF, PNG or JPEG file.' }); return; }
    if (file.size > MAX_FILE) { setMsg({ ok: false, t: 'That file is too large. Keep it under 5 MB.' }); return; }
    setBusy(q.code);
    try {
      const f: F = await call(`${token}/files`, { method: 'POST', body: { questionCode: q.code, fileName: file.name, dataUrl: await readFile(file) } });
      setFiles((x) => [...x, f]);
    } catch (e: any) { setMsg({ ok: false, t: e.message }); }
    finally { setBusy(''); }
  };

  const remove = async (f: F) => {
    setBusy(f.fileId);
    try { await call(`${token}/files/${f.fileId}`, { method: 'DELETE' }); setFiles((x) => x.filter((y) => y.fileId !== f.fileId)); }
    catch (e: any) { setMsg({ ok: false, t: e.message }); }
    finally { setBusy(''); }
  };

  const save = async (submit: boolean) => {
    setMsg(null); setBusy(submit ? 'submit' : 'save');
    try {
      await call(token, { method: 'PUT', body: { answers, submit } });
      if (submit) { setState('done'); window.scrollTo(0, 0); }
      else setMsg({ ok: true, t: 'Saved. You can close this page and finish later from the same link.' });
    } catch (e: any) { setMsg({ ok: false, t: e.message }); }
    finally { setBusy(''); }
  };

  const shell = (title: string, body: React.ReactNode) => (
    <section className="sol-sec"><div className="wrap" style={{ maxWidth: 560 }}>
      <span className="eb-pill eyebrow"><span className="dot" />XionERP partners</span>
      <h1 className="page-h" style={{ fontSize: 'clamp(28px, 5vw, 40px)', margin: '16px 0 10px', maxWidth: 'none', textAlign: 'left' }}>{title}</h1>
      <div style={{ color: 'var(--muted)', lineHeight: 1.6 }}>{body}</div>
    </div></section>
  );

  if (state === 'loading') return shell('One moment…', null);
  if (state === 'bad') return shell('This link is not valid', <p>Use the link in the email we sent you. If you have not applied yet, <Link to="/partners">apply here</Link>.</p>);
  if (state === 'error') return shell('We could not open your application', <p>Please try again in a few minutes.</p>);
  if (state === 'done' || (view && !view.open)) {
    return shell(view?.decided ? 'Your application has been decided' : 'Thank you, your application is complete',
      <p>{view?.decided ? 'We have emailed you our answer.' : `We have everything we need for ${view?.companyName}. We will review it and reply within a few business days. If anything changes, open this link again, correct it and send it again.`}</p>);
  }
  const v = view!;
  const sections = [...new Set(v.questions.map((q) => q.section))];
  const inp: React.CSSProperties = { width: '100%' };

  return (
    <>
      <section className="page-hero"><div className="wrap" style={{ maxWidth: 820 }}>
        <span className="eb-pill eyebrow"><span className="dot" />Step 2 of 2 · {v.partnerType === 'DISTRIBUTOR' ? 'Distributor' : 'Reseller'} application</span>
        <h1 className="page-h">{v.companyName}</h1>
        <p className="page-sub">Hello {v.contactName.split(/\s+/)[0]}. A few questions about your company, and a copy of your trade licence or
          business registration. It takes about ten minutes. You can save and come back to this link.</p>
        {v.submittedAt && <p style={{ fontSize: 14, color: 'var(--muted)' }}>You sent this on {new Date(v.submittedAt).toLocaleDateString()}. Change anything and send it again.</p>}
      </div></section>

      <section className="sol-sec"><div className="wrap" style={{ maxWidth: 820 }}>
        <div className="form-card">
          <form onSubmit={(e) => { e.preventDefault(); save(true); }} noValidate>
            {sections.map((s) => (
              <div key={s} style={{ marginBottom: 26 }}>
                <div className="sec-eyebrow" style={{ marginBottom: 10 }}>{s}</div>
                {v.questions.filter((q) => q.section === s).map((q) => (
                  <div className="form-row" key={q.code}><div className="field full">
                    <label htmlFor={`q_${q.code}`}>{q.label}{q.required ? '' : ' (optional)'}</label>
                    {q.help && <div style={{ fontSize: 13, color: 'var(--muted)', margin: '2px 0 6px' }}>{q.help}</div>}
                    {q.answerType === 'NUMBER' && <input id={`q_${q.code}`} style={inp} type="number" min={0} inputMode="numeric" value={answers[q.code] || ''} onChange={(e) => set(q.code, e.target.value)} />}
                    {q.answerType === 'TEXT' && <input id={`q_${q.code}`} style={inp} type="text" maxLength={300} value={answers[q.code] || ''} onChange={(e) => set(q.code, e.target.value)} />}
                    {q.answerType === 'LONG_TEXT' && <textarea id={`q_${q.code}`} style={inp} rows={3} maxLength={2000} value={answers[q.code] || ''} onChange={(e) => set(q.code, e.target.value)} />}
                    {q.answerType === 'DATE' && <input id={`q_${q.code}`} style={inp} type="date" value={answers[q.code] || ''} onChange={(e) => set(q.code, e.target.value)} />}
                    {q.answerType === 'YES_NO' && (
                      <div style={{ display: 'flex', gap: 20, marginTop: 6 }}>
                        {['YES', 'NO'].map((o) => (
                          <label key={o} style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer', fontWeight: 400 }}>
                            <input type="radio" name={`q_${q.code}`} checked={answers[q.code] === o} onChange={() => set(q.code, o)} />{o === 'YES' ? 'Yes' : 'No'}
                          </label>))}
                      </div>)}
                    {q.answerType === 'FILE' && (
                      <div style={{ display: 'grid', gap: 6, marginTop: 4 }}>
                        {files.filter((f) => f.questionCode === q.code).map((f) => (
                          <div key={f.fileId} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14 }}>
                            <span>📎 {f.fileName}</span><span style={{ color: 'var(--muted)', fontSize: 12 }}>{Math.max(1, Math.round(f.size / 1024))} KB</span>
                            <button type="button" className="btn btn-ghost" style={{ padding: '2px 10px', fontSize: 13 }} disabled={!!busy} onClick={() => remove(f)}>Remove</button>
                          </div>))}
                        <label className="btn btn-ghost" style={{ cursor: 'pointer', justifySelf: 'start' }}>
                          {busy === q.code ? 'Uploading…' : files.some((f) => f.questionCode === q.code) ? 'Add another file' : 'Choose file'}
                          <input type="file" accept="application/pdf,image/png,image/jpeg" style={{ display: 'none' }} disabled={!!busy}
                            onChange={(e) => { upload(q, e.target.files?.[0]); e.target.value = ''; }} />
                        </label>
                      </div>)}
                  </div></div>
                ))}
              </div>
            ))}
            {msg && <div role="alert" style={{ fontSize: 14, fontWeight: 600, color: msg.ok ? '#1E7D4F' : '#b42318', marginBottom: 12 }}>{msg.t}</div>}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" type="submit" disabled={!!busy}>{busy === 'submit' ? 'Sending…' : 'Send my application'}</button>
              <button className="btn btn-ghost" type="button" disabled={!!busy} onClick={() => save(false)}>{busy === 'save' ? 'Saving…' : 'Save and finish later'}</button>
            </div>
          </form>
        </div>
      </div></section>
    </>
  );
}
