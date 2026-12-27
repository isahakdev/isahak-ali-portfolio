'use client';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';

const STACK = [
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP',
  'Lenis', 'Swiper', 'Three.js', 'React Three Fiber', 'Python', 'MongoDB',
  'Figma', 'Canva', 'GitHub', 'Netlify', 'AI Agents',
];

/**
 * Real library integrations, all lazy / phone-safe:
 * - Framer Motion: scroll progress spring (below)
 * - Swiper: technology carousel (below, Tailwind-styled)
 * - Lenis + GSAP ScrollTrigger: loaded dynamically in the effect,
 *   desktop fine-pointer only so phone scrolling stays native and fast.
 */
export default function TechEnhancements() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    const fine = window.matchMedia('(pointer:fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    let raf = 0;
    let lenis: InstanceType<typeof import('lenis').default> | null = null;
    (async () => {
      const [{ default: Lenis }, gsapMod, stMod] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      const gsap = gsapMod.gsap;
      gsap.registerPlugin(stMod.ScrollTrigger);
      lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      lenis.on('scroll', stMod.ScrollTrigger.update);
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
          const id = a.getAttribute('href');
          if (id && id.length > 1 && document.querySelector(id)) {
            e.preventDefault();
            lenis?.scrollTo(id, { offset: -84 });
          }
        });
      });
      gsap.utils.toArray<HTMLElement>('.sec-head h2').forEach((h) => {
        gsap.from(h, {
          y: 26, opacity: 0, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: h, start: 'top 88%' },
        });
      });
    })().catch(() => { /* native scroll remains */ });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          scaleX, transformOrigin: '0% 50%', position: 'fixed', top: 0, left: 0,
          right: 0, height: 3, zIndex: 999, pointerEvents: 'none',
          background: 'linear-gradient(90deg,#3ddc97,#5ec8e8)',
        }}
      />
      <section aria-label="Technology stack carousel" className="mx-auto w-full max-w-6xl px-5 pb-4">
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView="auto"
          spaceBetween={10}
          freeMode
          autoplay={{ delay: 1800, disableOnInteraction: false }}
          className="py-2"
        >
          {STACK.map((name) => (
            <SwiperSlide key={name} style={{ width: 'auto' }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 px-4 py-2 text-sm font-bold whitespace-nowrap">
                <i className="inline-block h-2 w-2 rounded-full bg-accent" />
                {name}
              </span>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
}
