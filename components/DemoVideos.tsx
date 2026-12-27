'use client';
import { useEffect, useRef, useState } from 'react';

const VIDEOS = [
  { id: 'signature-female', title: 'Signature Edition — Female Voice', sub: 'Isahak Ali — Portfolio Promo', subBn: 'ইসহাক আলী — পোর্টফোলিও প্রোমো', poster: 'images/img-f1150c8833.svg', file: 'videos/signature-female.txt' },
  { id: 'signature-male', title: 'Signature Edition — Male Voice', sub: 'Isahak Ali — Portfolio Promo', subBn: 'ইসহাক আলী — পোর্টফোলিও প্রোমো', poster: 'images/img-f1150c8833.svg', file: 'videos/signature-male.txt' },
  { id: 'axora', title: 'AXORA — Promo Reel', sub: 'Digital Engineering Studio', subBn: 'ডিজিটাল ইঞ্জিনিয়ারিং স্টুডিও', poster: 'images/axora-clean.svg', file: 'videos/axora.txt' },
  { id: 'orvia', title: 'ORVIA — Promo Reel', sub: 'Brand Growth Studio', subBn: 'ব্র্যান্ড গ্রোথ স্টুডিও', poster: 'images/img-0ba9b720fa.svg', file: 'videos/orvia.txt' },
];

const cache = new Map<string, Promise<string>>();
function loadVideo(file: string): Promise<string> {
  let p = cache.get(file);
  if (!p) {
    p = fetch(file, { cache: 'force-cache' }).then(async (res) => {
      const text = (await res.text()).trim();
      // Convert the data URI to a Blob URL: playback starts from memory
      // instead of re-decoding a multi-megabyte data URI.
      const blob = await (await fetch(text)).blob();
      return URL.createObjectURL(blob);
    });
    p.catch(() => cache.delete(file));
    cache.set(file, p);
  }
  return p;
}

export default function DemoVideos() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLVideoElement | null>>({});

  // Idle-prefetch the two Signature videos on good connections so tap-to-play
  // is instant on phone and PC. Skipped on save-data / slow networks.
  useEffect(() => {
    const conn = (navigator as any).connection;
    if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) return;
    const idle = (window as any).requestIdleCallback
      ? (cb: () => void) => (window as any).requestIdleCallback(cb, { timeout: 4000 })
      : (cb: () => void) => setTimeout(cb, 2500);
    const t = idle(() => {
      loadVideo(VIDEOS[0].file).catch(() => {});
      loadVideo(VIDEOS[1].file).catch(() => {});
    });
    return () => { if ((window as any).cancelIdleCallback) (window as any).cancelIdleCallback(t); };
  }, []);

  async function play(v: (typeof VIDEOS)[number]) {
    const el = refs.current[v.id];
    if (!el) return;
    if (!el.src) {
      setLoading(v.id);
      try { el.src = await loadVideo(v.file); } finally { setLoading(null); }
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
                    onPointerEnter={() => loadVideo(v.file).catch(() => {})}
                    onTouchStart={() => loadVideo(v.file).catch(() => {})}
                    onFocus={() => loadVideo(v.file).catch(() => {})}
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
