'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const products = [
  {
    n: 'THE BAAZI BOSS',
    d: 'Double smash. Double cheese. One very good decision.',
    p: '₹249',
    tag: 'THE CROWD FAVOURITE',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1100&q=90',
    tone: 'blue',
  },
  {
    n: 'CHEESE PLEASE',
    d: 'A proper classic with a serious cheese-pull situation.',
    p: '₹199',
    tag: 'CHEESE MODE: ON',
    img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1100&q=90',
    tone: 'ice',
  },
  {
    n: 'CRISPY CRUNCH',
    d: 'Golden crispy chicken, cool slaw and pepper mayo.',
    p: '₹219',
    tag: 'THE CRUNCH',
    img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=1100&q=90',
    tone: 'navy',
  },
];

export default function StackedProducts() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const scope = root.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.stack-product', scope);

      cards.forEach((card, i) => {
        const nextCard = cards[i + 1];
        const dimOverlay = card.querySelector<HTMLElement>('.stack-dim-overlay');
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            endTrigger: nextCard ?? card,
            end: 'top 25%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        // One timeline owns each card transform: enter cleanly, then recede as
        // the following card takes over the stack.
        timeline.fromTo(
          card,
          { scale: 0.94, y: 60 },
          { scale: 1, y: 0, duration: 0.45, ease: 'none' }
        );

        if (nextCard) {
          timeline.to(card, { scale: 0.92, duration: 0.55, ease: 'none' });
          if (dimOverlay) {
            timeline.to(dimOverlay, { opacity: 0.22, duration: 0.55, ease: 'none' }, 0.45);
          }
        }
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <div className="stacked-products" ref={root}>
      {products.map((p, i) => (
        <article
          className={`stack-product stack-${p.tone}`}
          key={p.n}
          style={{
            top: `${108 + i * 18}px`,
            zIndex: i + 1,
            willChange: 'transform',
          }}
        >
          {/* Smooth GPU-safe dimming layer replacing filter: brightness() */}
          <div
            className="stack-dim-overlay"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#000',
              opacity: 0,
              pointerEvents: 'none',
              borderRadius: 'inherit',
              zIndex: 10,
            }}
          />

          <div className="stack-product-copy">
            <span className="stack-product-tag">{p.tag}</span>
            <span className="stack-product-number">0{i + 1} / 03</span>
            <h3>{p.n}</h3>
            <p>{p.d}</p>
            <strong>{p.p}</strong>
          </div>

          <div className="stack-product-image">
            <Image
              src={p.img}
              alt={p.n}
              fill
              unoptimized
              sizes="(max-width:700px) 90vw, 48vw"
            />
            <span>
              BAAZI
              <br />
              BITE.
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
