'use client';
import { useRef, useState } from 'react';

const VIDEOS = [
  { id: 'axora', title: 'AXORA — Promo Reel', sub: 'Digital Engineering Studio', subBn: 'ডিজিটাল ইঞ্জিনিয়ারিং স্টুডিও', poster: 'images/axora-clean.svg', file: 'videos/axora.txt' },
  { id: 'orvia', title: 'ORVIA — Promo Reel', sub: 'Brand Growth Studio', subBn: 'ব্র্যান্ড গ্রোথ স্টুডিও', poster: 'images/img-0ba9b720fa.svg', file: 'videos/orvia.txt' },
  { id: 'signature', title: 'Signature Edition', sub: 'Isahak Ali — Portfolio Promo', subBn: 'ইসহাক আলী — পোর্টফোলিও প্রোমো', poster: 'images/img-f1150c8833.svg', file: 'videos/signature.txt' },
];

export default function DemoVideos() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLVideoElement | null>>({});

  async function play(v: (typeof VIDEOS)[number]) {
    const el = refs.current[v.id];
    if (!el) return;
    if (!el.src) {
      setLoading(v.id);
      try {
        const res = await fetch(v.file);
        el.src = (await res.text()).trim();
      } finally { setLoading(null); }
    }
    Object.values(refs.current).forEach((o) => { if (o && o !== el) o.pause(); });
    setPlaying(v.id);
    el.controls = true;
    await el.play().catch(() => {});
  }

  return (
    <section id="demo-videos" className="demo-videos">
      <div className="wrap">
        <p className="kicker">Demo videos</p>
        <h2 className="demo-videos-title">Watch the work in motion</h2>
        <p className="demo-videos-sub">Real promo reels for my live projects — tap play, they stream right here on your phone. <span className="demo-videos-swipe">Swipe for more →</span></p>
        <div className="demo-videos-grid">
          {VIDEOS.map((v) => (
            <article key={v.id} className="demo-video-card">
              <div className="demo-video-stage">
                <video ref={(el) => { refs.current[v.id] = el; }} poster={v.poster} playsInline preload="none"
                  className="demo-video-el" />
                {playing !== v.id && (
                  <button type="button" onClick={() => play(v)} aria-label={`Play ${v.title}`}
                    style={{ position: 'absolute', inset: 0, width: '100%', background: 'linear-gradient(180deg,transparent 45%,rgba(0,0,0,.65))', border: 0, cursor: 'pointer', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', padding: 20, gap: 10 }}>
                    <span style={{ width: 64, height: 64, borderRadius: '50%', background: '#3ddc97', color: '#06281a', display: 'grid', placeItems: 'center', fontSize: 26, fontWeight: 800 }}>{loading === v.id ? '…' : '▶'}</span>
                    <span style={{ fontWeight: 700 }}>{loading === v.id ? 'Loading…' : 'Play video'}</span>
                  </button>
                )}
              </div>
              <div className="demo-video-meta">
                <h3>{v.title}</h3>
                <p>{v.sub} · {v.subBn}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
