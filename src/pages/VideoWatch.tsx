import { Link, useParams } from 'react-router-dom';
import { Check } from '../components/Icons';
import { APP_SIGNUP_URL } from '../components/Nav';
import { trackClick } from '../lib/analytics';
import vp from '../data/videoPages.json';
import seo from '../data/seo.json';
import { VIDEOS, CHANNEL_URL } from '../data/videos';

const iso = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/* A watch page: the video is the main content, embedded directly, so Google can index it as a video. */
export default function VideoWatch() {
  const { slug } = useParams();
  const v = vp.videos.find((x) => x.slug === slug);
  if (!v) return (<section className="page-hero"><div className="wrap"><h1 className="page-h">Video not found</h1><p className="page-sub"><Link to="/videos">See all XionERP videos</Link></p></div></section>);
  const meta = VIDEOS.find((x) => x.id === v.id);
  const url = `${seo.origin}/videos/${v.slug}/`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'VideoObject', name: v.title, description: v.paragraphs.join(' '),
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`], uploadDate: `${meta?.uploaded ?? '2026-12-01'}T00:00:00+05:30`, duration: iso(v.seconds),
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, contentUrl: `https://www.youtube.com/watch?v=${v.id}`, url,
    publisher: { '@type': 'Organization', name: 'XionERP', url: seo.origin },
  };
  const crumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'XionERP', item: seo.origin + '/' },
      { '@type': 'ListItem', position: 2, name: 'Videos', item: seo.origin + '/videos/' },
      { '@type': 'ListItem', position: 3, name: v.title, item: url },
    ],
  };
  const more = vp.videos.filter((x) => x.id !== v.id).slice(0, 6);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumb) }} />
      <section className="vw">
        <div className="wrap vw-wrap">
          <p className="vw-crumb"><Link to="/">XionERP</Link> / <Link to="/videos">Videos</Link></p>
          <h1 className="page-h vw-h">{v.title}</h1>
          <p className="vw-meta">{mmss(v.seconds)} · XionERP video</p>
          <div className="vw-frame">
            <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0`} title={v.title} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
          </div>
          <div className="vw-body">
            <div>
              {v.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <h2>In this video</h2>
              <ul className="vw-list">{v.points.map((i) => (<li key={i}><span><Check /></span><span>{i}</span></li>))}</ul>
              <p>All screens are from the real XionERP system, shown with sample company data. <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a> or <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">subscribe to the XionERP channel</a>.</p>
            </div>
            <aside className="vw-side">
              <h3>Try it on your own data</h3>
              <p>Every plan includes every module. Start a 30-day free trial with no credit card.</p>
              <a className="btn btn-primary" href={APP_SIGNUP_URL} onClick={() => trackClick('video_start_trial', v.slug)}>Start free trial</a>
              <Link className="btn btn-ghost" to="/contact">Book a demo</Link>
              <p className="vw-rel">Read more: <Link to={v.link.href}>{v.link.label}</Link></p>
            </aside>
          </div>
          <h2 className="vw-more-h">More XionERP videos</h2>
          <div className="vw-grid">
            {more.map((m) => (
              <Link className="vw-card" key={m.id} to={`/videos/${m.slug}`}>
                <img src={`https://i.ytimg.com/vi/${m.id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} />
                <b>{m.title}</b><span>{mmss(m.seconds)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
