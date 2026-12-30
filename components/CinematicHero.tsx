'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MoveUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function CinematicHero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const burgerWrapRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const subRef = useRef<HTMLDivElement | null>(null);
  const bgGlowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      // Coordinated entrance animation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.bb-hero-kicker', { y: 20, opacity: 0, duration: 0.6 })
        .from(
          '.bb-hero-line',
          {
            y: 55,
            opacity: 0,
            stagger: 0.12,
            duration: 0.85,
          },
          '-=0.35'
        )
        .from(
          burgerWrapRef.current,
          {
            scale: 0.82,
            y: 40,
            opacity: 0,
            duration: 1.0,
            ease: 'back.out(1.2)',
          },
          '-=0.65'
        )
        .from(
          '.bb-hero-sub, .bb-hero-cta, .bb-hero-badge',
          {
            y: 24,
            opacity: 0,
            stagger: 0.1,
            duration: 0.7,
          },
          '-=0.55'
        );

      // Continuous subtle float & rotation on the burger
      gsap.to('.bb-burger-float', {
        y: -14,
        rotation: 2.2,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll-driven camera zoom, parallax & transition into cream section
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.1,
        },
      });

      scrollTl
        .to(
          burgerWrapRef.current,
          {
            scale: 1.18,
            y: -60,
            rotation: -3,
            ease: 'none',
          },
          0
        )
        .to(
          headlineRef.current,
          {
            y: -90,
            opacity: 0.35,
            ease: 'none',
          },
          0
        )
        .to(
          bgGlowRef.current,
          {
            scale: 1.35,
            opacity: 0.9,
            ease: 'none',
          },
          0
        );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bb-hero" aria-label="Burger Baazi Blue Edition Hero">
      {/* Atmospheric dark navy restaurant backdrop */}
      <div className="bb-hero-backdrop" aria-hidden="true">
        <div className="bb-hero-grid" />
        <div ref={bgGlowRef} className="bb-hero-spotlight" />
        <div className="bb-hero-vignette" />
      </div>

      {/* Top kicker */}
      <div className="bb-hero-kicker">
        <span className="bb-pulse-dot" />
        <span>BURGER BAAZI • BLUE EDITION</span>
        <span className="bb-kicker-right">TRIVANDRUM&apos;S FINEST SMASH</span>
      </div>

      {/* Main composition */}
      <div className="bb-hero-stage">
        <div className="bb-hero-text">
          <h1 ref={headlineRef} className="bb-hero-headline">
            <span className="bb-hero-line bb-line-cream">JUICY. CHEESY.</span>
            <span className="bb-hero-line bb-line-royal">
              FULLY <em>LOADED.</em>
            </span>
          </h1>

          <div ref={subRef} className="bb-hero-bottom-copy">
            <p className="bb-hero-sub">BIG BURGERS. BIGGER CRAVINGS.</p>
            <div className="bb-hero-actions">
              <Link href="/menu" className="bb-hero-cta">
                EXPLORE THE MENU <MoveUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>

        {/* Central dramatic burger */}
        <div ref={burgerWrapRef} className="bb-hero-burger-wrap">
          <div className="bb-burger-halo" aria-hidden="true" />
          <div className="bb-burger-float">
            <Image
              src="/images/hero-burger-smash.png"
              alt="Double-patty smash burger with golden sesame bun, melted cheddar cheese, pickles and signature burger sauce"
              fill
              priority
              sizes="(max-width: 850px) 92vw, 48vw"
              className="bb-burger-img"
            />
          </div>
        </div>
      </div>

      {/* Smooth wave/curve transition into the cream-coloured section below */}
      <div className="bb-hero-transition" aria-hidden="true">
        <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
          <path
            d="M0,40 C320,115 1120,0 1440,68 L1440,110 L0,110 Z"
            fill="#F5F3EA"
          />
        </svg>
      </div>
    </section>
  );
}
