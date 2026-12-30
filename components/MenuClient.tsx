'use client';

import { useMemo, useState } from 'react';
import MenuCard from '@/components/MenuCard';
import Reveal from '@/components/Reveal';
import type { MenuItem } from '@/lib/types';

export default function MenuClient({ items }: { items: MenuItem[] }) {
  const [cat, setCat] = useState('All');

  const categories = useMemo(() => {
    const unique = new Set<string>(['Burgers', 'Sides', 'Drinks']);
    for (const item of items) {
      if (item.cat.trim()) unique.add(item.cat.trim());
    }
    return ['All', ...Array.from(unique)];
  }, [items]);

  const filtered = useMemo(
    () => (cat === 'All' ? items : items.filter((x) => x.cat === cat)),
    [cat, items],
  );

  return (
    <section className="section-pad menu-page">
      <div className="menu-toolbar">
        <div>
          <span className="eyebrow">FIND YOUR FAVOURITE</span>
          <h2>
            WHAT&apos;S YOUR <em>CRAVING?</em>
          </h2>
        </div>
        <div className="filter-row">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={cat === c ? 'filter active' : 'filter'}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="menu-empty">No menu items found in this category yet.</p>
      ) : (
        <div className="menu-grid">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08}>
              <MenuCard
                name={p.name}
                desc={p.desc}
                price={p.price}
                image={p.image}
                tag={p.tag}
                ingredients={p.ingredients.length > 0 ? p.ingredients : undefined}
                allergens={p.allergens || undefined}
              />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
