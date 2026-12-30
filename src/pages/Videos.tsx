import { Link } from 'react-router-dom';
import vp from '../data/videoPages.json';
import { CHANNEL_URL } from '../data/videos';

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function Videos() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow"><span className="dot" />Videos</span>
          <h1 className="page-h">XionERP videos: see the system working</h1>
          <p className="page-sub">Short videos on real screens: manufacturing, garment and print factories, trading, POS, petty cash, bank reconciliation, WhatsApp orders and the CEO dashboard.</p>
        </div>
      </section>
      <section className="vw">
        <div className="wrap vw-wrap">
          <div className="vw-grid vw-grid--all">
            {vp.videos.map((m) => (
              <Link className="vw-card" key={m.id} to={`/videos/${m.slug}`}>
                <img src={`https://i.ytimg.com/vi/${m.id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} />
                <b>{m.title}</b><em>{m.blurb}</em><span>{mmss(m.seconds)}</span>
              </Link>
            ))}
          </div>
          <p className="vg-more"><a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">Subscribe on YouTube</a></p>
        </div>
      </section>
    </>
  );
}
