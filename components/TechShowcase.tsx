'use client';
import { useEffect, useRef, useState } from 'react';
import { create } from 'zustand';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { z } from 'zod';

/* Zustand store — real global state for the showcase counter */
type CounterState = { count: number; inc: () => void; reset: () => void };
const useCounter = create<CounterState>((set) => ({
  count: 0,
  inc: () => set((s) => ({ count: s.count + 1 })),
  reset: () => set({ count: 0 }),
}));

const emailSchema = z.string().email();

function GithubRepos({ bn }: { bn: boolean }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['github-repos'],
    queryFn: async () => {
      const r = await fetch('https://api.github.com/users/isahakdev/repos?sort=updated&per_page=6');
      if (!r.ok) throw new Error('github');
      return (await r.json()) as { id: number; name: string; html_url: string; language: string | null }[];
    },
    staleTime: 5 * 60 * 1000,
  });
  if (isLoading) return <p className="sub2">{bn ? 'GitHub থেকে লাইভ ডেটা আসছে…' : 'Loading live data from GitHub…'}</p>;
  if (isError || !data) return <p className="sub2">{bn ? 'GitHub ডেটা এখন আসছে না — পরে আবার দেখুন।' : 'GitHub data is unavailable right now — check back soon.'}</p>;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {data.map((repo) => (
        <a key={repo.id} className="btn btn-ghost btn-sm" href={repo.html_url} target="_blank" rel="noopener">
          {repo.name}{repo.language ? ` · ${repo.language}` : ''}
        </a>
      ))}
    </div>
  );
}

function MatterDemo({ bn }: { bn: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    if (!host.current || started.current) return;
    started.current = true;
    let cleanup = () => {};
    (async () => {
      const Matter = (await import('matter-js')).default;
      const el = host.current;
      if (!el) return;
      const width = Math.min(el.clientWidth || 340, 560);
      const height = 240;
      const engine = Matter.Engine.create();
      const render = Matter.Render.create({
        element: el, engine,
        options: { width, height, wireframes: false, background: 'transparent' },
      });
      const colors = ['#3ddc97', '#ffc24d', '#5ec8e8', '#a78bfa', '#fda4c8'];
      const balls = Array.from({ length: 16 }, (_, i) =>
        Matter.Bodies.circle(30 + (i % 8) * (width / 8), 20 + Math.floor(i / 8) * 50, 16 + (i % 3) * 5, {
          restitution: 0.75, render: { fillStyle: colors[i % colors.length] },
        }));
      const ground = Matter.Bodies.rectangle(width / 2, height + 12, width + 80, 28, { isStatic: true, render: { fillStyle: '#123c2c' } });
      const left = Matter.Bodies.rectangle(-12, height / 2, 24, height * 2, { isStatic: true });
      const right = Matter.Bodies.rectangle(width + 12, height / 2, 24, height * 2, { isStatic: true });
      Matter.Composite.add(engine.world, [...balls, ground, left, right]);
      const runner = Matter.Runner.create();
      Matter.Runner.run(runner, engine);
      Matter.Render.run(render);
      const drop = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const ball = Matter.Bodies.circle(e.clientX - rect.left, 24, 15 + Math.random() * 10, {
          restitution: 0.8, render: { fillStyle: colors[Math.floor(Math.random() * colors.length)] },
        });
        Matter.Composite.add(engine.world, ball);
      };
      el.addEventListener('pointerdown', drop);
      cleanup = () => {
        el.removeEventListener('pointerdown', drop);
        Matter.Render.stop(render);
        Matter.Runner.stop(runner);
        Matter.Engine.clear(engine);
        render.canvas.remove();
      };
    })().catch(() => { /* card text remains */ });
    return () => cleanup();
  }, []);
  return (
    <>
      <div ref={host} role="img" aria-label="Matter.js physics demo"
        style={{ minHeight: 240, borderRadius: 16, overflow: 'hidden', cursor: 'pointer', touchAction: 'pan-y',
          background: 'radial-gradient(360px 200px at 80% 0%,rgba(61,220,151,.25),transparent 60%),linear-gradient(160deg,#071224,#0a2a4a)' }} />
      <p className="demo-note">{bn ? 'ক্যানভাসে ট্যাপ করলে নতুন বল পড়বে — আসল Matter.js ফিজিক্স।' : 'Tap the canvas to drop a new ball — real Matter.js physics.'}</p>
    </>
  );
}

function TheatreDemo({ bn }: { bn: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const play = async () => {
    if (!box.current || playing) return;
    setPlaying(true);
    try {
      const core = await import('@theatre/core');
      const project = core.getProject('PortfolioShowcase');
      const sheet = project.sheet('Demo');
      const obj = sheet.object('Card', {
        x: 90, rotate: 10, scale: 1,
      });
      await project.ready;
      const cfg = core.val(obj.props);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1600, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        const x = Math.sin(ease * Math.PI) * (cfg.x || 90);
        const rotate = Math.sin(ease * Math.PI * 2) * (cfg.rotate || 10);
        const scale = 1 + Math.sin(ease * Math.PI) * 0.18 * (cfg.scale || 1);
        if (box.current) box.current.style.transform = `translateX(${x}px) rotate(${rotate}deg) scale(${scale})`;
        if (t < 1) requestAnimationFrame(tick);
        else setPlaying(false);
      };
      requestAnimationFrame(tick);
    } catch {
      setPlaying(false);
    }
  };
  return (
    <>
      <div style={{ minHeight: 150, display: 'grid', placeItems: 'center', borderRadius: 16,
        background: 'radial-gradient(320px 180px at 20% 0%,rgba(167,139,250,.3),transparent 60%),linear-gradient(160deg,#0d1024,#071224)' }}>
        <div ref={box} style={{ padding: '18px 26px', borderRadius: 16, fontWeight: 800, color: '#04271a',
          background: 'linear-gradient(135deg,#3ddc97,#5ec8e8)' }}>Theatre.js</div>
      </div>
      <button type="button" className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={play} disabled={playing}>
        {bn ? 'অ্যানিমেশন চালান' : 'Play animation'}
      </button>
    </>
  );
}

export default function TechShowcase() {
  const [bn, setBn] = useState(false);
  const [client] = useState(() => new QueryClient());
  const { count, inc, reset } = useCounter();
  const [email, setEmail] = useState('');
  const [emailMsg, setEmailMsg] = useState('');
  useEffect(() => {
    const sync = () => setBn(document.documentElement.lang === 'bn');
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    return () => mo.disconnect();
  }, []);
  const checkEmail = () => {
    const ok = emailSchema.safeParse(email).success;
    setEmailMsg(ok
      ? (bn ? 'Zod যাচাই: ইমেইল ঠিক আছে ✓' : 'Zod validation: email looks valid ✓')
      : (bn ? 'Zod যাচাই: সঠিক ইমেইল দিন।' : 'Zod validation: please enter a valid email.'));
  };
  return (
    <section id="tech-showcase">
      <div className="wrap">
        <div className="sec-head reveal in">
          <div>
            <p className="kicker">{bn ? 'লাইভ টেক ডেমো' : 'Live tech demos'}</p>
            <h2>{bn ? 'আরো টেকনোলজি, সত্যিই চলছে' : 'More technology, really running'}</h2>
          </div>
          <p>{bn ? 'প্রতিটা কার্ড এই পেজেই আসল লাইব্রেরি দিয়ে চলছে — ছবি বা ভুয়া দাবি নয়।' : 'Every card runs a real library on this page — no screenshots, no fake claims.'}</p>
        </div>
        <div className="grid">
          <article className="studio-card reveal in">
            <span className="demo-badge">Matter.js</span>
            <h3>{bn ? 'ফিজিক্স ইঞ্জিন' : 'Physics engine'}</h3>
            <MatterDemo bn={bn} />
          </article>
          <article className="studio-card reveal in">
            <span className="demo-badge">Theatre.js</span>
            <h3>{bn ? 'মোশন ডিজাইন' : 'Motion design'}</h3>
            <TheatreDemo bn={bn} />
          </article>
          <article className="studio-card reveal in">
            <span className="demo-badge">TanStack Query</span>
            <h3>{bn ? 'GitHub থেকে লাইভ ডেটা' : 'Live data from GitHub'}</h3>
            <p className="sub2">{bn ? 'আমার সর্বশেষ রিপোজিটরি, সরাসরি GitHub API থেকে।' : 'My latest repositories, straight from the GitHub API.'}</p>
            <QueryClientProvider client={client}><GithubRepos bn={bn} /></QueryClientProvider>
          </article>
          <article className="studio-card reveal in">
            <span className="demo-badge">Zustand + Zod</span>
            <h3>{bn ? 'স্টেট ও যাচাই' : 'State & validation'}</h3>
            <p className="sub2">{bn ? `Zustand কাউন্টার: ${count}` : `Zustand counter: ${count}`}</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={inc}>+1</button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>{bn ? 'রিসেট' : 'Reset'}</button>
            </div>
            <div style={{ display: 'grid', gap: 10, marginTop: 16 }}>
              <input className="w-full rounded-xl border border-emerald-300/25 bg-transparent px-4 py-3 text-base outline-none"
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder={bn ? 'ইমেইল লিখে যাচাই করুন' : 'Type an email to validate'} aria-label="Email to validate" />
              <button type="button" className="btn btn-ghost btn-sm" onClick={checkEmail}>{bn ? 'Zod দিয়ে যাচাই' : 'Validate with Zod'}</button>
              {emailMsg ? <p className="demo-note" role="status">{emailMsg}</p> : null}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
