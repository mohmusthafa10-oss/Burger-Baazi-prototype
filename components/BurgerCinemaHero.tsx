'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

interface BurgerCinemaHeroProps {
  onExploreMenu?: () => void;
}

const HERO_BURGER_MAIN = '/images/hero-burger-smash.png';
const HERO_BURGER_MACRO = '/images/hero-burger.png';
const HERO_FRIES_SUPPORT = '/images/hero-melt-bg.jpg';

/* Style write cache so unchanged CSS properties never touch the DOM. */
const styleCache = new WeakMap<HTMLElement, Record<string, string>>();

function put(el: HTMLElement | null, prop: string, value: string) {
  if (!el) return;
  let bucket = styleCache.get(el);
  if (!bucket) {
    bucket = {};
    styleCache.set(el, bucket);
  }
  if (bucket[prop] === value) return;
  bucket[prop] = value;
  el.style.setProperty(prop, value);
}

/* Time-based exponential smoothing for identical feel at 60 Hz & 120 Hz. */
function follow(current: number, target: number, dt: number, tau: number) {
  const next = current + (target - current) * (1 - Math.exp(-dt / tau));
  return Math.abs(target - next) < 2e-5 ? target : next;
}

const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const smooth = (u: number) => u * u * (3 - 2 * u);
const rangeProgress = (p: number, start: number, end: number) =>
  clamp((p - start) / Math.max(0.0001, end - start));

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return reduced;
}

function CreamTransitionEdge() {
  return (
    <svg
      className="bc-drip-edge"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,48 C110,48 168,86 248,86 C328,86 382,28 476,28 C570,28 626,96 718,96 C810,96 864,34 958,34 C1052,34 1110,82 1202,82 C1294,82 1354,44 1440,44 L1440,120 L0,120 Z"
        fill="#F5F3EA"
      />
    </svg>
  );
}

function ReducedMotionHero({ onExploreMenu }: { onExploreMenu: () => void }) {
  const [mainErr, setMainErr] = useState(false);
  const [macroErr, setMacroErr] = useState(false);

  return (
    <section className="bc-static" aria-label="Burger Baazi Signature Double Cheeseburger">
      <div className="bc-static-stage">
        {!mainErr ? (
          <img
            src={HERO_BURGER_MAIN}
            alt="Double smashed beef cheeseburger with melted cheddar, crinkle dill pickles, creamy signature sauce, and toasted sesame brioche bun against deep electric blue studio lighting"
            className="bc-static-bg"
            referrerPolicy="no-referrer"
            onError={() => setMainErr(true)}
          />
        ) : (
          <div className="bc-fallback-bg" aria-hidden="true" />
        )}
        <div className="bc-static-scrim" aria-hidden="true" />

        <div className="bc-static-inner">
          <h1 className="bc-headline bc-static-headline">
            JUICY. CHEESY.
            <br />
            <span className="bc-headline-gold">FULLY LOADED.</span>
          </h1>
          <p className="bc-subline">Big burgers. Bigger cravings.</p>

          <div className="bc-cta-row">
            <button type="button" onClick={onExploreMenu} className="bc-primary-btn">
              <span>Explore the Menu</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="bc-static-cream">
        <div className="bc-static-cream-grid">
          <div>
            <p className="bc-cream-eyebrow">Built for the Melt</p>
            <h2 className="bc-cream-title">
              Double seared patties. Molten cheddar. Crinkle pickles.
            </h2>
            <p className="bc-cream-copy">
              No filler, no shortcuts — just toasted sesame brioche holding together crispy lacy
              beef edges, tangy dill pickles, and signature Baazi sauce.
            </p>
          </div>
          {!macroErr && (
            <div className="bc-static-macro-wrap">
              <img
                src={HERO_BURGER_MACRO}
                alt="Close-up of melted cheddar cheese dripping over double seared beef patties and dill pickles"
                className="bc-static-macro-img"
                referrerPolicy="no-referrer"
                onError={() => setMacroErr(true)}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function BurgerCinemaHero({ onExploreMenu }: BurgerCinemaHeroProps) {
  const router = useRouter();
  const handleExplore = onExploreMenu ?? (() => router.push('/menu'));
  const reducedMotion = usePrefersReducedMotion();

  const runRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const mainImgWrapRef = useRef<HTMLDivElement>(null);
  const macroImgWrapRef = useRef<HTMLDivElement>(null);
  const friesRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const scene3Ref = useRef<HTMLDivElement>(null);
  const scene4Ref = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [mainErr, setMainErr] = useState(false);
  const [macroErr, setMacroErr] = useState(false);
  const [friesErr, setFriesErr] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const run = runRef.current;
    const stage = stageRef.current;
    if (!run || !stage) return;

    let active = false;
    let rafId = 0;
    let lastTime = 0;
    let cur = 0;
    let initialized = false;

    let rectTop = 0;
    let rectHeight = 1;
    let stageW = 1440;
    let stageH = 800;
    let pinTop = 0;

    const read = () => {
      const rect = run.getBoundingClientRect();
      rectTop = rect.top;
      rectHeight = Math.max(1, rect.height);
      stageW = stage.clientWidth || window.innerWidth;
      stageH = stage.clientHeight || window.innerHeight;
      pinTop = parseFloat(getComputedStyle(stage).top) || 0;
    };

    const write = (dt: number) => {
      const span = Math.max(1, rectHeight - stageH);
      const target = clamp((pinTop - rectTop) / span);

      if (!initialized) {
        cur = target;
        initialized = true;
      } else {
        cur = follow(cur, target, dt, 0.11);
      }

      const p = cur;
      const isNarrow = stageW < 768;

      const s1Out = smooth(rangeProgress(p, 0.14, 0.29));
      const s2In = smooth(rangeProgress(p, 0.24, 0.36));
      const s2Out = smooth(rangeProgress(p, 0.44, 0.56));
      const s2Vis = s2In * (1 - s2Out);

      const s3In = smooth(rangeProgress(p, 0.50, 0.62));
      const s3Out = smooth(rangeProgress(p, 0.76, 0.87));
      const s3Vis = s3In * (1 - s3Out);

      const macroMix = smooth(rangeProgress(p, 0.48, 0.64));
      const outro = smooth(rangeProgress(p, 0.78, 0.98));
      const s4In = smooth(rangeProgress(p, 0.81, 0.94));

      const glowScale = 0.92 + 0.26 * Math.sin(clamp(p / 0.8) * Math.PI);
      const glowOp = 0.72 + 0.28 * s2Vis + 0.18 * s3Vis - 0.55 * outro;
      put(glowRef.current, 'transform', `translate(-50%, -50%) scale(${glowScale.toFixed(3)})`);
      put(glowRef.current, 'opacity', clamp(glowOp).toFixed(3));

      const mainScale = (isNarrow ? 1.02 : 1.03) + p * (isNarrow ? 0.14 : 0.21);
      const mainY = (isNarrow ? 0 : 10) - p * (isNarrow ? 22 : 34);
      put(
        mainImgWrapRef.current,
        'transform',
        `translate3d(0, ${mainY.toFixed(1)}px, 0) scale(${mainScale.toFixed(4)})`,
      );
      put(mainImgWrapRef.current, 'opacity', (1 - macroMix * 0.92).toFixed(3));

      const macroScale = 1.15 - s3In * 0.11 + outro * 0.04;
      const macroY = 18 * (1 - s3In) - outro * 20;
      put(macroImgWrapRef.current, 'opacity', macroMix.toFixed(3));
      put(
        macroImgWrapRef.current,
        'transform',
        `translate3d(0, ${macroY.toFixed(1)}px, 0) scale(${macroScale.toFixed(4)})`,
      );

      if (friesRef.current) {
        const friesProgress = smooth(rangeProgress(p, 0.22, 0.42));
        const friesExit = smooth(rangeProgress(p, 0.46, 0.60));
        const friesVis = friesProgress * (1 - friesExit);
        const friesX = (1 - friesProgress) * 90 + friesExit * 60;
        const friesY = (1 - friesProgress) * 70 - friesExit * 48;
        const friesRot = (1 - friesProgress) * 6 - friesExit * 4;
        put(friesRef.current, 'opacity', (isNarrow ? 0 : friesVis).toFixed(3));
        put(
          friesRef.current,
          'transform',
          `translate3d(${friesX.toFixed(1)}px, ${friesY.toFixed(1)}px, 0) rotate(${friesRot.toFixed(2)}deg)`,
        );
        put(friesRef.current, 'visibility', !isNarrow && friesVis > 0.01 ? 'visible' : 'hidden');
      }

      const scrimOp = 0.92 - 0.18 * macroMix;
      put(scrimRef.current, 'opacity', scrimOp.toFixed(3));

      const s1Op = 1 - s1Out;
      put(scene1Ref.current, 'opacity', s1Op.toFixed(3));
      put(
        scene1Ref.current,
        'transform',
        `translate3d(0, ${(-s1Out * 38).toFixed(1)}px, 0) scale(${(1 + s1Out * 0.025).toFixed(4)})`,
      );
      put(
        scene1Ref.current,
        'filter',
        s1Out < 0.02 ? 'none' : `blur(${(s1Out * 6).toFixed(2)}px)`,
      );
      put(scene1Ref.current, 'visibility', s1Op > 0.01 ? 'visible' : 'hidden');
      put(scene1Ref.current, 'pointer-events', s1Op > 0.45 ? 'auto' : 'none');

      put(scene2Ref.current, 'opacity', s2Vis.toFixed(3));
      put(
        scene2Ref.current,
        'transform',
        `translate3d(0, ${((1 - s2In) * 28 - s2Out * 22).toFixed(1)}px, 0)`,
      );
      put(
        scene2Ref.current,
        'filter',
        s2Out < 0.02 ? 'none' : `blur(${(s2Out * 5).toFixed(2)}px)`,
      );
      put(scene2Ref.current, 'visibility', s2Vis > 0.01 ? 'visible' : 'hidden');

      put(scene3Ref.current, 'opacity', s3Vis.toFixed(3));
      put(
        scene3Ref.current,
        'transform',
        `translate3d(0, ${((1 - s3In) * 32 - s3Out * 24).toFixed(1)}px, 0)`,
      );
      put(
        scene3Ref.current,
        'filter',
        s3Out < 0.02 ? 'none' : `blur(${(s3Out * 6).toFixed(2)}px)`,
      );
      put(scene3Ref.current, 'visibility', s3Vis > 0.01 ? 'visible' : 'hidden');

      const sideInset = (isNarrow ? 14 : Math.min(54, Math.max(22, stageW * 0.036))) * outro;
      const topInset = (isNarrow ? 16 : 26) * outro;
      const bottomInset = (isNarrow ? stageH * 0.24 : stageH * 0.20) * outro;
      const radius = (isNarrow ? 22 : 28) * outro;
      put(
        frameRef.current,
        'clip-path',
        outro < 0.002
          ? 'none'
          : `inset(${topInset.toFixed(1)}px ${sideInset.toFixed(1)}px ${bottomInset.toFixed(1)}px ${sideInset.toFixed(1)}px round ${radius.toFixed(1)}px)`,
      );

      put(scene4Ref.current, 'opacity', s4In.toFixed(3));
      put(scene4Ref.current, 'transform', `translate3d(0, ${((1 - s4In) * 26).toFixed(1)}px, 0)`);
      put(scene4Ref.current, 'visibility', s4In > 0.01 ? 'visible' : 'hidden');
      put(scene4Ref.current, 'pointer-events', s4In > 0.4 ? 'auto' : 'none');

      put(progressBarRef.current, 'transform', `scaleX(${p.toFixed(4)})`);

      return Math.abs(target - cur) > 2e-4;
    };

    const tick = (now: number) => {
      rafId = 0;
      const dt = lastTime ? Math.min(0.1, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;
      read();
      const more = write(dt);
      if (more && active) {
        rafId = requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    };

    const wake = () => {
      if (!active || rafId) return;
      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        active = Boolean(entry?.isIntersecting);
        if (active) wake();
      },
      { rootMargin: '30% 0px' },
    );

    io.observe(run);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);

    read();
    write(1 / 60);

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const scrollPastOpening = () => {
    const run = runRef.current;
    if (!run) return;
    const targetTop = window.scrollY + run.getBoundingClientRect().top + window.innerHeight * 0.9;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  if (reducedMotion) {
    return <ReducedMotionHero onExploreMenu={handleExplore} />;
  }

  return (
    <section
      ref={runRef}
      className="bc-run"
      aria-label="Burger Baazi Cinematic Double Cheeseburger Showcase"
    >
      <div ref={stageRef} className="bc-stage">
        <div className="bc-cream-backdrop" aria-hidden="true" />

        <div ref={frameRef} className="bc-frame">
          <div ref={glowRef} className="bc-radial-glow" aria-hidden="true" />

          <div ref={mainImgWrapRef} className="bc-media-layer bc-media-main">
            {!mainErr ? (
              <img
                src={HERO_BURGER_MAIN}
                alt="Double smashed beef cheeseburger with melted cheddar, crinkle dill pickles, creamy signature sauce, and golden sesame brioche bun"
                className="bc-photo bc-photo-main"
                referrerPolicy="no-referrer"
                onError={() => setMainErr(true)}
                loading="eager"
              />
            ) : (
              <div className="bc-fallback-bg" aria-hidden="true" />
            )}
          </div>

          <div ref={macroImgWrapRef} className="bc-media-layer bc-media-macro">
            {!macroErr ? (
              <img
                src={HERO_BURGER_MACRO}
                alt="Extreme close-up of glossy melted cheddar stretching over seared double beef patties and crinkle dill pickles"
                className="bc-photo bc-photo-macro"
                referrerPolicy="no-referrer"
                onError={() => setMacroErr(true)}
              />
            ) : (
              <div className="bc-fallback-bg" aria-hidden="true" />
            )}
          </div>

          <div ref={scrimRef} className="bc-scrim" aria-hidden="true" />

          {!friesErr && (
            <div ref={friesRef} className="bc-fries-card" aria-hidden="true">
              <img
                src={HERO_FRIES_SUPPORT}
                alt="Crispy golden fries topped with warm melted cheddar cheese sauce"
                className="bc-fries-img"
                referrerPolicy="no-referrer"
                onError={() => setFriesErr(true)}
              />
              <span className="bc-fries-caption">Loaded Cheese Fries</span>
            </div>
          )}

          <div ref={scene1Ref} className="bc-overlay bc-scene1">
            <div className="bc-scene1-body">
              <div className="bc-scene1-copy">
                <h1 className="bc-headline">
                  JUICY.
                  <br />
                  CHEESY.
                  <br />
                  <span className="bc-headline-gold">FULLY LOADED.</span>
                </h1>
                <p className="bc-subline">Big burgers. Bigger cravings.</p>
                <div className="bc-cta-row">
                  <button type="button" onClick={handleExplore} className="bc-primary-btn">
                    <span>Explore the Menu</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={scrollPastOpening} className="bc-ghost-btn">
                    <span>Scroll the Melt</span>
                    <ArrowDown size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div ref={scene2Ref} className="bc-overlay bc-scene2">
            <div className="bc-callout-left">
              <p className="bc-step-label">01 / Double Smash Sear</p>
              <h2 className="bc-scene-title">
                Two crispy-edged
                <br />
                beef patties.
              </h2>
              <p className="bc-scene-desc">
                Pressed hard on a screaming hot griddle inside a toasted golden sesame brioche bun.
              </p>
            </div>
          </div>

          <div ref={scene3Ref} className="bc-overlay bc-scene3">
            <div className="bc-callout-center">
              <p className="bc-step-label">02 / Pure Molten Heart</p>
              <h2 className="bc-scene-title bc-scene-title-xl">
                MELTED. GOLDEN.
                <br />
                <span className="bc-headline-gold">UNAPOLOGETIC.</span>
              </h2>
              <p className="bc-layer-line">
                Cheddar Stretch · Crinkle Dill Pickles · Signature Baazi Sauce
              </p>
            </div>
          </div>

          <div className="bc-progress-track" aria-hidden="true">
            <div ref={progressBarRef} className="bc-progress-bar" />
          </div>
        </div>

        <div ref={scene4Ref} className="bc-scene4">
          <div className="bc-scene4-inner">
            <div>
              <p className="bc-cream-eyebrow">Fresh Off the Flame</p>
              <p className="bc-cream-tagline">Craving met. Pick your Baazi below.</p>
            </div>
            <button type="button" onClick={handleExplore} className="bc-cream-btn">
              <span>View Full Menu</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <CreamTransitionEdge />
      </div>
    </section>
  );
}
