'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

interface BurgerCinemaHeroProps {
  onExploreMenu?: () => void;
}

const HERO_BURGER_MAIN = '/images/hero-burger-smash.png';
const HERO_BURGER_ALT = '/images/hero-burger.png';

const BG_ATMOSPHERE = '/images/hero-bg-atmosphere-bright.jpg';
const BG_SIZZLE = '/images/hero-bg-sizzle.jpg';
const BG_COUNTER = '/images/hero-melt-bg.jpg';
const BG_TABLE = '/images/hero-bg-table-bright.jpg';

const POLAROIDS = {
  boss: {
    label: 'THE BAAZI BOSS',
    src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85',
    alt: 'The Baazi Boss double smash burger',
  },
  cheese: {
    label: 'CHEESE PLEASE',
    src: 'https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=900&q=85',
    alt: 'Cheese Please classic cheeseburger with melted cheese',
  },
  crunch: {
    label: 'CRISPY CRUNCH',
    src: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&q=85',
    alt: 'Crispy Crunch golden chicken burger',
  },
};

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

/* Time-based exponential smoothing for consistent feel across refresh rates. */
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

function ReducedMotionHero({ onExploreMenu }: { onExploreMenu: () => void }) {
  const [mainErr, setMainErr] = useState(false);
  const [altErr, setAltErr] = useState(false);

  return (
    <section className="bc-static" aria-label="Burger Baazi Signature Double Smash Burger">
      <div className="bc-static-stage">
        <img src={BG_ATMOSPHERE} alt="" className="bc-static-bg-img" aria-hidden="true" />
        <div className="bc-static-overlay" aria-hidden="true" />
        <div className="bc-static-grid">
          <div className="bc-static-inner">
            <h1 className="bc-headline">
              JUICY
              <br />
              CHEESY
              <br />
              <span className="bc-headline-accent">FULLY LOADED</span>
            </h1>
            <p className="bc-subline">Big burgers. Bigger cravings.</p>

            <div className="bc-cta-row">
              <button type="button" onClick={onExploreMenu} className="bc-primary-btn">
                <span>Explore the Menu</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="bc-static-media">
            {!mainErr ? (
              <img
                src={HERO_BURGER_MAIN}
                alt="Double smashed cheeseburger with glossy brioche bun, melted cheddar, crinkle dill pickles, and signature Baazi sauce"
                className="bc-static-burger"
                onError={() => setMainErr(true)}
              />
            ) : (
              <div className="bc-fallback-bg" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>

      <div className="bc-static-cream">
        <div className="bc-static-cream-grid">
          <div>
            <h2 className="bc-cream-title">
              Double seared patties.
              <br />
              Molten cheddar.
            </h2>
            <p className="bc-cream-copy">
              No filler, no shortcuts — just a toasted golden brioche bun holding together crispy
              lacy-edged patties, tangy dill pickles, and signature Baazi sauce.
            </p>
          </div>
          {!altErr && (
            <div className="bc-static-alt-wrap">
              <img
                src={HERO_BURGER_ALT}
                alt="Double cheeseburger with crisp lettuce, crinkle pickles, melted cheddar, and toasted sesame bun"
                className="bc-static-alt-img"
                onError={() => setAltErr(true)}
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

  const bg1Ref = useRef<HTMLDivElement>(null);
  const bg2Ref = useRef<HTMLDivElement>(null);
  const bg3Ref = useRef<HTMLDivElement>(null);
  const bg4Ref = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const burgerWrapRef = useRef<HTMLDivElement>(null);
  const burgerImgRef = useRef<HTMLImageElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const centerScrimRef = useRef<HTMLDivElement>(null);

  const polaroidBossRef = useRef<HTMLElement>(null);
  const polaroidCheeseRef = useRef<HTMLElement>(null);
  const polaroidCrunchRef = useRef<HTMLElement>(null);

  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const scene3Ref = useRef<HTMLDivElement>(null);
  const finaleCopyRef = useRef<HTMLDivElement>(null);
  const finaleBandRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [mainErr, setMainErr] = useState(false);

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
        cur = follow(cur, target, dt, 0.095);
      }

      const p = cur;
      const isNarrow = stageW < 860;

      // Crossfade curves for 4-frame "Kitchen to Plate" progression:
      // Frame 1 (0.00 → 0.28): Moody slate atmosphere, warm backlight & smoke
      // Frame 2 (0.20 → 0.54): Sizzling cast-iron grill/griddle & embers ("DOUBLE SEARED")
      // Frame 3 (0.48 → 0.78): Warm diner pass / Polaroid showcase
      // Frame 4 (0.72 → 1.00): Rustic dining table / Plated burger (left) + BAAZI (right)
      const f1To2 = smooth(rangeProgress(p, 0.16, 0.30));
      const f2To3 = smooth(rangeProgress(p, 0.44, 0.58));
      const f3To4 = smooth(rangeProgress(p, 0.68, 0.80));

      put(bg1Ref.current, 'opacity', (1 - f1To2).toFixed(3));
      put(bg1Ref.current, 'transform', `scale(${(1.0 + f1To2 * 0.04).toFixed(4)})`);

      put(bg2Ref.current, 'opacity', (f1To2 * (1 - f2To3)).toFixed(3));
      put(bg2Ref.current, 'transform', `scale(${(1.04 - f1To2 * 0.02 + f2To3 * 0.04).toFixed(4)})`);

      put(bg3Ref.current, 'opacity', (f2To3 * (1 - f3To4)).toFixed(3));
      put(bg3Ref.current, 'transform', `scale(${(1.04 - f2To3 * 0.02 + f3To4 * 0.03).toFixed(4)})`);

      put(bg4Ref.current, 'opacity', f3To4.toFixed(3));
      put(bg4Ref.current, 'transform', `scale(${(1.04 - f3To4 * 0.04).toFixed(4)})`);

      // Text/scene visibility
      const s1Out = smooth(rangeProgress(p, 0.14, 0.26));
      const s2In = smooth(rangeProgress(p, 0.22, 0.34));
      const s2Out = smooth(rangeProgress(p, 0.44, 0.54));
      const s2Vis = s2In * (1 - s2Out);

      const s3In = smooth(rangeProgress(p, 0.50, 0.62));
      const s3Out = smooth(rangeProgress(p, 0.70, 0.79));
      const s3Vis = s3In * (1 - s3Out);

      const finaleIn = smooth(rangeProgress(p, 0.74, 0.90));
      const outro = smooth(rangeProgress(p, 0.78, 0.96));

      // Soft localized left-side gradient fades cleanly out by Frame 4 so the sunlit
      // honey-oak tabletop and plated burger stay completely bright and unobstructed.
      const overlayOp = 1 - f3To4;
      put(overlayRef.current, 'opacity', overlayOp.toFixed(3));

      // Burger horizontal choreography:
      // Frame 1 & 2: right side (+0.21 * stageW)
      // Frame 3:     center (0)
      // Frame 4:     left side (-0.21 * stageW) sitting squarely on the plate!
      const toCenter = smooth(rangeProgress(p, 0.44, 0.60));
      const toLeft = smooth(rangeProgress(p, 0.68, 0.86));

      const rightX = isNarrow ? 0 : stageW * 0.21;
      const leftX = isNarrow ? 0 : -stageW * 0.21;
      const shiftX = isNarrow
        ? 0
        : rightX * (1 - toCenter) + leftX * toLeft;

      // Vertical choreography: settles down gently onto the plate surface in Frame 4
      const baseY = isNarrow ? stageH * 0.19 : stageH * 0.025;
      const shiftY = isNarrow
        ? baseY - s2In * stageH * 0.09 - s3In * stageH * 0.06 - toLeft * stageH * 0.13
        : baseY - s2In * 6 + toLeft * 8 - outro * 22;

      const scale = isNarrow
        ? 0.94 + s2In * 0.08 + s3In * 0.06 - toLeft * 0.16
        : 0.98 + s2In * 0.08 + s3In * 0.04 - toLeft * 0.18;

      const rot = isNarrow ? 0 : -1.0 + s2In * 2.2 - toCenter * 1.2;

      put(
        burgerWrapRef.current,
        'transform',
        `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`,
      );

      // Pause gentle idle float once the burger settles onto the plate
      put(burgerImgRef.current, 'animation-play-state', toLeft > 0.35 ? 'paused' : 'running');

      // Matte cream ceramic plate fades & scales in smoothly directly under the burger
      const plateVis = smooth(rangeProgress(p, 0.72, 0.88));
      put(plateRef.current, 'opacity', plateVis.toFixed(3));
      put(
        plateRef.current,
        'transform',
        `translate3d(-50%, ${(1 - plateVis) * 26}px, 0) scale(${(0.88 + plateVis * 0.12).toFixed(4)})`,
      );

      // Subtle localized cushion strictly behind centered Act III copy
      put(centerScrimRef.current, 'opacity', clamp(s3Vis * 0.34).toFixed(3));

      // Frame 3 Polaroids flanking the central burger
      const pShow = smooth(rangeProgress(p, 0.52, 0.64));
      const pHide = smooth(rangeProgress(p, 0.70, 0.79));
      const pVis = pShow * (1 - pHide);

      put(polaroidBossRef.current, 'opacity', pVis.toFixed(3));
      put(
        polaroidBossRef.current,
        'transform',
        `translate3d(${((1 - pShow) * -42 - pHide * 24).toFixed(1)}px, ${((1 - pShow) * 28 - pHide * 18).toFixed(1)}px, 0) rotate(-6deg) scale(${(0.9 + pShow * 0.1 - pHide * 0.04).toFixed(4)})`,
      );

      put(polaroidCheeseRef.current, 'opacity', (pVis * 0.98).toFixed(3));
      put(
        polaroidCheeseRef.current,
        'transform',
        `translate3d(${((1 - pShow) * -32 - pHide * 18).toFixed(1)}px, ${((1 - pShow) * 44 - pHide * 14).toFixed(1)}px, 0) rotate(4deg) scale(${(0.88 + pShow * 0.12 - pHide * 0.04).toFixed(4)})`,
      );

      put(polaroidCrunchRef.current, 'opacity', pVis.toFixed(3));
      put(
        polaroidCrunchRef.current,
        'transform',
        `translate3d(${((1 - pShow) * 42 + pHide * 24).toFixed(1)}px, ${((1 - pShow) * 32 - pHide * 18).toFixed(1)}px, 0) rotate(6deg) scale(${(0.9 + pShow * 0.1 - pHide * 0.04).toFixed(4)})`,
      );

      // Act I copy
      const s1Op = 1 - s1Out;
      put(scene1Ref.current, 'opacity', s1Op.toFixed(3));
      put(scene1Ref.current, 'transform', `translate3d(0, ${(-s1Out * 34).toFixed(1)}px, 0)`);
      put(scene1Ref.current, 'visibility', s1Op > 0.01 ? 'visible' : 'hidden');
      put(scene1Ref.current, 'pointer-events', s1Op > 0.45 ? 'auto' : 'none');

      // Act II copy
      put(scene2Ref.current, 'opacity', s2Vis.toFixed(3));
      put(
        scene2Ref.current,
        'transform',
        `translate3d(0, ${((1 - s2In) * 30 - s2Out * 24).toFixed(1)}px, 0)`,
      );
      put(scene2Ref.current, 'visibility', s2Vis > 0.01 ? 'visible' : 'hidden');

      // Act III copy
      put(scene3Ref.current, 'opacity', s3Vis.toFixed(3));
      put(
        scene3Ref.current,
        'transform',
        `translate3d(0, ${((1 - s3In) * 30 - s3Out * 20).toFixed(1)}px, 0)`,
      );
      put(scene3Ref.current, 'visibility', s3Vis > 0.01 ? 'visible' : 'hidden');

      // Frame 4 right-side "BAAZI" wordmark (stacked cleanly below plate on tablet/mobile)
      put(finaleCopyRef.current, 'opacity', finaleIn.toFixed(3));
      put(
        finaleCopyRef.current,
        'transform',
        isNarrow
          ? `translate3d(0, ${((1 - finaleIn) * 26).toFixed(1)}px, 0)`
          : `translate3d(${((1 - finaleIn) * 38).toFixed(1)}px, ${(-outro * 18).toFixed(1)}px, 0)`,
      );
      put(finaleCopyRef.current, 'visibility', finaleIn > 0.01 ? 'visible' : 'hidden');

      // Rounded showcase frame pullback into #F7F4EE cream canvas
      const sideInset = (isNarrow ? 12 : Math.min(48, Math.max(20, stageW * 0.032))) * outro;
      const topInset = (isNarrow ? 12 : 20) * outro;
      const bottomInset = (isNarrow ? stageH * 0.21 : stageH * 0.17) * outro;
      const radius = (isNarrow ? 24 : 32) * outro;
      put(
        frameRef.current,
        'clip-path',
        outro < 0.002
          ? 'none'
          : `inset(${topInset.toFixed(1)}px ${sideInset.toFixed(1)}px ${bottomInset.toFixed(1)}px ${sideInset.toFixed(1)}px round ${radius.toFixed(1)}px)`,
      );

      // Finale transition dock beneath the rounded card
      put(finaleBandRef.current, 'opacity', finaleIn.toFixed(3));
      put(
        finaleBandRef.current,
        'transform',
        `translate3d(0, ${((1 - finaleIn) * 20).toFixed(1)}px, 0)`,
      );
      put(finaleBandRef.current, 'visibility', finaleIn > 0.01 ? 'visible' : 'hidden');
      put(finaleBandRef.current, 'pointer-events', finaleIn > 0.4 ? 'auto' : 'none');

      // Hairline bottom progress bar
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

  const scrollToCraft = () => {
    const run = runRef.current;
    if (!run) return;
    const span = Math.max(0, run.offsetHeight - window.innerHeight);
    const targetTop = window.scrollY + run.getBoundingClientRect().top + span * 0.34;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  if (reducedMotion) {
    return <ReducedMotionHero onExploreMenu={handleExplore} />;
  }

  return (
    <section
      ref={runRef}
      className="bc-run"
      aria-label="Burger Baazi Kitchen to Plate Showcase"
    >
      <div ref={stageRef} className="bc-stage">
        <div className="bc-cream-backdrop" aria-hidden="true" />

        <div ref={frameRef} className="bc-frame">
          {/* z-0: 4 crossfading full-bleed "Kitchen to Plate" backdrops */}
          <div ref={bg1Ref} className="bc-bg-layer bc-bg-1" aria-hidden="true">
            <img src={BG_ATMOSPHERE} alt="" className="bc-bg-img" loading="eager" />
          </div>
          <div ref={bg2Ref} className="bc-bg-layer bc-bg-2" aria-hidden="true">
            <img src={BG_SIZZLE} alt="" className="bc-bg-img" loading="eager" />
          </div>
          <div ref={bg3Ref} className="bc-bg-layer bc-bg-3" aria-hidden="true">
            <img src={BG_COUNTER} alt="" className="bc-bg-img" loading="eager" />
          </div>
          <div ref={bg4Ref} className="bc-bg-layer bc-bg-4" aria-hidden="true">
            <img src={BG_TABLE} alt="" className="bc-bg-img" loading="eager" />
          </div>

          {/* z-10: Cohesive dark royal-blue gradient + soft vignette */}
          <div ref={overlayRef} className="bc-bg-overlay" aria-hidden="true" />

          {/* z-15: Frame 3 tilted Polaroid menu dish cards */}
          <div className="bc-polaroid-layer" aria-hidden="true">
            <figure ref={polaroidBossRef} className="bc-polaroid bc-polaroid-boss">
              <div className="bc-polaroid-img-wrap">
                <img src={POLAROIDS.boss.src} alt={POLAROIDS.boss.alt} loading="eager" />
              </div>
              <figcaption>{POLAROIDS.boss.label}</figcaption>
            </figure>

            <figure ref={polaroidCheeseRef} className="bc-polaroid bc-polaroid-cheese">
              <div className="bc-polaroid-img-wrap">
                <img src={POLAROIDS.cheese.src} alt={POLAROIDS.cheese.alt} loading="eager" />
              </div>
              <figcaption>{POLAROIDS.cheese.label}</figcaption>
            </figure>

            <figure ref={polaroidCrunchRef} className="bc-polaroid bc-polaroid-crunch">
              <div className="bc-polaroid-img-wrap">
                <img src={POLAROIDS.crunch.src} alt={POLAROIDS.crunch.alt} loading="eager" />
              </div>
              <figcaption>{POLAROIDS.crunch.label}</figcaption>
            </figure>
          </div>

          {/* z-20: Hero burger cutout + grounded matte ceramic plate (Frame 4) */}
          <div ref={burgerWrapRef} className="bc-media-layer">
            <div className="bc-burger-inner">
              <div ref={plateRef} className="bc-plate" aria-hidden="true">
                <div className="bc-plate-shadow" />
                <div className="bc-plate-rim">
                  <div className="bc-plate-well">
                    <div className="bc-burger-contact-shadow" />
                  </div>
                </div>
              </div>

              {!mainErr ? (
                <img
                  ref={burgerImgRef}
                  src={HERO_BURGER_MAIN}
                  alt="Double smashed cheeseburger with glossy toasted brioche bun, melted cheddar, crinkle dill pickles, crispy lacy-edged patties, and signature Baazi sauce"
                  className="bc-photo"
                  onError={() => setMainErr(true)}
                  loading="eager"
                />
              ) : (
                <div className="bc-fallback-bg" aria-hidden="true" />
              )}
            </div>
          </div>

          {/* Localized cushion strictly behind centered Act III copy */}
          <div ref={centerScrimRef} className="bc-center-scrim" aria-hidden="true" />

          {/* z-22: Frame 1 opening headline & CTAs */}
          <div ref={scene1Ref} className="bc-overlay bc-scene1">
            <div className="bc-scene1-body">
              <h1 className="bc-headline">
                JUICY
                <br />
                CHEESY
                <br />
                <span className="bc-headline-accent">FULLY LOADED</span>
              </h1>
              <p className="bc-subline">Big burgers. Bigger cravings.</p>
              <div className="bc-cta-row">
                <button type="button" onClick={handleExplore} className="bc-primary-btn">
                  <span>Explore the Menu</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <button type="button" onClick={scrollToCraft} className="bc-ghost-btn">
                  <span>Scroll</span>
                  <ArrowDown size={15} className="bc-bounce-icon" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* z-22: Frame 2 craft headline */}
          <div ref={scene2Ref} className="bc-overlay bc-scene2">
            <div className="bc-callout-left">
              <h2 className="bc-scene-title">
                DOUBLE SEARED
                <br />
                <span className="bc-headline-accent">BUILT TO DRIP</span>
              </h2>
              <p className="bc-scene-desc">
                Two crispy-edged beef patties pressed hot, tucked inside a pillowy golden brioche
                bun.
              </p>
            </div>
          </div>

          {/* z-22: Frame 3 centered payoff framed by Polaroid cards */}
          <div ref={scene3Ref} className="bc-overlay bc-scene3">
            <div className="bc-callout-center">
              <h2 className="bc-scene-title bc-scene-title-xl">
                MELTED GOLDEN
                <br />
                <span className="bc-headline-accent">UNAPOLOGETIC</span>
              </h2>
              <p className="bc-layer-line">
                Cheddar Melt · Crinkle Dill Pickles · Signature Baazi Sauce
              </p>
            </div>
          </div>

          {/* z-22: Frame 4 right-side "BAAZI" display wordmark (balances plated burger on left) */}
          <div ref={finaleCopyRef} className="bc-finale-split" aria-hidden="true">
            <div className="bc-finale-right">
              <span className="bc-finale-prefix">BURGER</span>
              <span className="bc-finale-baazi">BAAZI</span>
            </div>
          </div>

          <div className="bc-progress-track" aria-hidden="true">
            <div ref={progressBarRef} className="bc-progress-bar" />
          </div>
        </div>

        {/* Bottom #F7F4EE cream transition dock */}
        <div ref={finaleBandRef} className="bc-finale-band">
          <div className="bc-finale-band-inner">
            <h2 className="bc-finale-title">
              READY FOR THE <em>FIRST BITE?</em>
            </h2>
            <button type="button" onClick={handleExplore} className="bc-cream-btn">
              <span>View Full Menu</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
