'use client';
import { useRef, useState } from 'react';

const VIDEOS = [
  { id: 'axora', title: 'AXORA — Promo Reel', sub: 'Digital Engineering Studio', subBn: 'ডিজিটাল ইঞ্জিনিয়ারিং স্টুডিও', poster: 'images/img-3f513e8126.svg', file: 'videos/axora.txt' },
  { id: 'orvia', title: 'ORVIA — Promo Reel', sub: 'Brand Growth Studio', subBn: 'ব্র্যান্ড গ্রোথ স্টুডিও', poster: 'images/img-0ba9b720fa.svg', file: 'videos/orvia.txt' },
  { id: 'signature', title: 'Signature Edition', sub: 'Isahak Ali — Portfolio Promo', subBn: 'ইসহাক আলী — পোর্টফোলিও প্রোমো', poster: 'images/img-08697732a9.svg', file: 'videos/signature.txt' },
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
    <section id="demo-videos" style={{ padding: '72px 0' }}>
      <div className="wrap">
        <p className="kicker">Demo videos</p>
        <h2 style={{ fontSize: 'clamp(28px,5vw,44px)', margin: '8px 0 10px' }}>Watch the work in motion</h2>
        <p style={{ opacity: 0.8, maxWidth: 640 }}>Real promo reels for my live projects — tap play, they stream right here on your phone.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 18, marginTop: 28 }}>
          {VIDEOS.map((v) => (
            <article key={v.id} style={{ borderRadius: 20, overflow: 'hidden', background: 'rgba(127,127,127,.08)', border: '1px solid rgba(127,127,127,.18)' }}>
              <div style={{ position: 'relative', aspectRatio: '9/16', maxHeight: 520, background: '#0b0f14' }}>
                <video ref={(el) => { refs.current[v.id] = el; }} poster={v.poster} playsInline preload="none"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                {playing !== v.id && (
                  <button type="button" onClick={() => play(v)} aria-label={`Play ${v.title}`}
                    style={{ position: 'absolute', inset: 0, width: '100%', background: 'linear-gradient(180deg,transparent 45%,rgba(0,0,0,.65))', border: 0, cursor: 'pointer', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', padding: 20, gap: 10 }}>
                    <span style={{ width: 64, height: 64, borderRadius: '50%', background: '#3ddc97', color: '#06281a', display: 'grid', placeItems: 'center', fontSize: 26, fontWeight: 800 }}>{loading === v.id ? '…' : '▶'}</span>
                    <span style={{ fontWeight: 700 }}>{loading === v.id ? 'Loading…' : 'Play video'}</span>
                  </button>
                )}
              </div>
              <div style={{ padding: '14px 16px 18px' }}>
                <h3 style={{ margin: '0 0 4px', fontSize: 18 }}>{v.title}</h3>
                <p style={{ margin: 0, opacity: 0.75, fontSize: 14 }}>{v.sub} · {v.subBn}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
