import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CHANNEL_URL, type Video } from '../data/videos';
import vp from '../data/videoPages.json';

/* Click-to-play YouTube embed. Nothing from YouTube loads until the visitor
   presses play, so the page stays fast. Uses the privacy-enhanced domain. */
function Player({ v }: { v: Video }) {
  const [on, setOn] = useState(false);
  const page = vp.videos.find((x) => x.id === v.id);
  return (
    <figure className="vg-card">
      <div className="vg-frame">
        {on ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" className="vg-play" onClick={() => setOn(true)} aria-label={`Play video: ${v.title}`}>
            <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} />
            <span className="vg-btn" aria-hidden="true" />
          </button>
        )}
      </div>
      <figcaption><b>{v.title}</b><span>{v.blurb}</span>{page ? <Link className="vg-page" to={`/videos/${page.slug}`}>Read the summary</Link> : null}</figcaption>
    </figure>
  );
}

export default function VideoGallery({ videos, eyebrow, heading, sub, id }: { videos: Video[]; eyebrow: string; heading: string; sub?: string; id?: string }) {
  if (!videos.length) return null;
  const ld = videos.map((v) => ({
    '@context': 'https://schema.org', '@type': 'VideoObject', name: v.title, description: v.blurb,
    thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, uploadDate: `${v.uploaded}T00:00:00+05:30`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
  }));
  return (
    <section className="vg" id={id}>
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-eyebrow">{eyebrow}</div>
          <h2 className="sec-h">{heading}</h2>
          {sub ? <p className="sec-sub">{sub}</p> : null}
        </div>
        <div className="vg-row" role="list">{videos.map((v) => <div role="listitem" key={v.id}><Player v={v} /></div>)}</div>
        <p className="vg-more"><Link to="/videos">All videos with summaries</Link> · <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">Watch more and subscribe on YouTube</a></p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}
