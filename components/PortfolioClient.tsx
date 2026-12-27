'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import PortfolioMarkup from './PortfolioMarkup';
// @ts-ignore - ported behaviour module (plain JS, typed at the boundary)
import { initPortfolio } from '../lib/legacy.js';

const TechEnhancements = dynamic(() => import('./TechEnhancements'), { ssr: false });
const OrbitScene = dynamic(() => import('./OrbitScene'), { ssr: false });
const BlogSection = dynamic(() => import('./BlogSection'), { ssr: false });
const TechShowcase = dynamic(() => import('./TechShowcase'), { ssr: false });
const DemoVideos = dynamic(() => import('./DemoVideos'), { ssr: false });

export default function PortfolioClient() {
  const started = useRef(false);
  const [stage, setStage] = useState<HTMLElement | null>(null);
  const [showOrbit, setShowOrbit] = useState(false);
  const [footer, setFooter] = useState<HTMLElement | null>(null);
  const [showcaseHost, setShowcaseHost] = useState<HTMLElement | null>(null);
  const [videosHost, setVideosHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (window as unknown as { __USE_REACT_R3F__: boolean }).__USE_REACT_R3F__ = true;
    initPortfolio();
    // Demo videos sit right after the hero (before About / Work) so
    // visitors see the work in motion first.
    const about = document.getElementById('about');
    if (about && about.parentElement) {
      const host3 = document.createElement('div');
      host3.id = 'videos-host';
      about.parentElement.insertBefore(host3, about);
      setVideosHost(host3);
    }
    const f = document.querySelector('footer');
    if (f && f.parentElement) {
      const host = document.createElement('div');
      host.id = 'blog-host';
      const host2 = document.createElement('div');
      host2.id = 'showcase-host';
      f.parentElement.insertBefore(host2, f);
      setShowcaseHost(host2);
      f.parentElement.insertBefore(host, f);
      setFooter(host);
    }
    const el = document.getElementById('r3fStage');
    if (el) {
      setStage(el);
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setShowOrbit(true);
            el.classList.add('live');
            io.disconnect();
          }
        },
        { rootMargin: '240px' },
      );
      io.observe(el);
    }
  }, []);

  return (
    <>
      <PortfolioMarkup />
      <TechEnhancements />
      {stage && showOrbit ? createPortal(<OrbitScene />, stage) : null}
      {videosHost ? createPortal(<DemoVideos />, videosHost) : null}
      {showcaseHost ? createPortal(<TechShowcase />, showcaseHost) : null}
      {footer ? createPortal(<BlogSection />, footer) : null}
    </>
  );
}
