import { getAllMenuItems } from '@/lib/db';
import MenuClient from '@/components/MenuClient';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export default function MenuPage() {
  const items = getAllMenuItems();

  return (
    <>
      <section className="page-hero menu-hero">
        <div className="menu-hero-copy">
          <span className="eyebrow">THE GOOD STUFF STARTS HERE</span>
          <h1>
            THE MENU
            <br />
            <em>THE MOOD</em>
          </h1>
          <p>Big flavour · No boring bites · Find your Baazi</p>
        </div>
        <div className="menu-hero-art" aria-hidden="true">
          <div className="menu-hero-ring">
            <img src="/images/burger-baazi-mark-white.png" alt="" width={290} height={290} />
          </div>
          <span className="page-hero-burst">
            PICK
            <br />
            YOUR
            <br />
            HAPPY!
          </span>
        </div>
      </section>
      <MenuClient items={items} />
    </>
  );
}
