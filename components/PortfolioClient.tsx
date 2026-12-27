'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import PortfolioMarkup from './PortfolioMarkup';
// @ts-ignore - ported behaviour module (plain JS, typed at the boundary)
import { initPortfolio } from '../lib/legacy.js';

const TechEnhancements = dynamic(() => import('./TechEnhancements'), { ssr: false });
const OrbitScene = dynamic(() => import('./OrbitScene'), { ssr: false });

export default function PortfolioClient() {
  const started = useRef(false);
  const [stage, setStage] = useState<HTMLElement | null>(null);
  const [showOrbit, setShowOrbit] = useState(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (window as unknown as { __USE_REACT_R3F__: boolean }).__USE_REACT_R3F__ = true;
    initPortfolio();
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
    </>
  );
}
