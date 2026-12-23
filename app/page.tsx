import Link from 'next/link';
import { ArrowUpRight, MoveUpRight } from 'lucide-react';
import BurgerVisual from '@/components/BurgerVisual';
import Reveal from '@/components/Reveal';
import StackedProducts from '@/components/StackedProducts';

const burgerReviews = [
 {quote:'Best smash burger in town—the Baazi sauce and crispy edges are unreal.',author:'Aarav M.',item:'Double Smash Baazi'},
 {quote:'Brioche bun stays pillowy till the last bite. My go-to craving!',author:'Riya K.',item:'Cheddar Melt'},
 {quote:'Juicy, unapologetic, and always served piping hot.',author:'Kabir S.',item:'Spicy Baazi'},
];

export default function Home(){
 return <>
  <section className="hero">
   <div className="hero-copy">
    <div className="hero-kicker"><span className="pulse-dot"/> FRESH OFF THE GRILL <span>EST. FOR BIG CRAVINGS</span></div>
    <h1><span>FULL TUMMY</span><span>HAPPY <i>YOU</i></span></h1>
    <p>Big, juicy, unapologetic burgers.<br/>Made for the moments worth biting into.</p>
    <Link href="/menu" className="pill-button">EXPLORE THE MENU <MoveUpRight size={16}/></Link>
   </div>
   <div className="hero-art"><span className="hero-art-word">BURGER<br/>BAAZI</span><BurgerVisual/><span className="hero-stamp">BAAZI<br/>TIME!</span></div>
  </section>
  <section className="section-pad picks-section">
   <div className="section-heading"><Reveal><span className="eyebrow">THE LINE-UP</span><h2>MEET YOUR<br/><em>NEW OBSESSION.</em></h2></Reveal><Reveal><p>Not just a burger. Your next<br/>“one more bite” situation.</p><Link href="/menu" className="text-link">SEE THE WHOLE MENU <ArrowUpRight size={16}/></Link></Reveal></div>
   <StackedProducts/>
  </section>
  <section className="ingredient-tease">
   <div className="ingredient-copy"><span className="eyebrow light">REAL CRAVINGS. REAL LOVE.</span><h2>LOVED BY<br/><em>BURGER<br/>FANS.</em></h2><p>Rated 4.9 ★ across 12,000+ juicy bites in Trivandrum.</p><Link href="/menu" className="pill-button pill-white">EXPLORE THE MENU <ArrowUpRight size={16}/></Link></div>
   <div className="burger-reviews" role="region" aria-label="Burger Baazi customer reviews" tabIndex={0}><div className="review-track"><div className="review-set">{burgerReviews.map((review)=><article className="burger-review" key={review.author}><span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span><blockquote>“{review.quote}”</blockquote><p>— {review.author} <span aria-hidden="true">•</span> {review.item}</p></article>)}</div><div className="review-set" aria-hidden="true">{burgerReviews.map((review)=><article className="burger-review" key={`loop-${review.author}`}><span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span><blockquote>“{review.quote}”</blockquote><p>— {review.author} <span aria-hidden="true">•</span> {review.item}</p></article>)}</div></div></div>
  </section>
  <section className="story-strip section-pad"><Reveal><span className="eyebrow">A LITTLE BIT OF BAAZI</span><h2>WE TAKE OUR<br/>BURGERS <em>SERIOUSLY.</em></h2><p>But never ourselves. We're here for the extra cheese, the big laughs and the sauce on your fingers.</p><Link href="/story" className="text-link">GET TO KNOW US <ArrowUpRight size={16}/></Link></Reveal><div className="story-photo"><img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1100&q=85" alt="Warm, lively restaurant dining space"/><span>GOOD TIMES<br/>LIVE HERE.</span></div></section>
  <section className="location-band">
   <div className="location-copy"><span className="eyebrow light">YOUR NEXT HAPPY PLACE</span><h2>CRAVING<br/><em>IN PERSON?</em></h2><p>Find your nearest Burger Baazi<br/>and come hungry.</p><div className="location-details"><span>Burger Baazi, Thiruvananthapuram, Kerala <b>•</b></span><span>Open the map for directions and hours</span></div><a className="pill-button pill-white" href="https://www.google.com/maps/place/Burger+baazi/@8.5475292,76.874813,17z/data=!4m7!3m6!1s0x3b05bf004a3a7fe9:0xefc8cc2986396305!8m2!3d8.5475292!4d76.8773879!10e9!16s%2Fg%2F11zz5ykx7z?entry=ttu&amp;g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noreferrer">FIND US ON MAPS <ArrowUpRight size={16}/></a></div>
   <div className="location-map-wrap">
    <div className="location-map" role="img" aria-label="Map showing Burger Baazi in Thiruvananthapuram, Kerala">
     <iframe className="location-map-frame" title="Google Map showing Burger Baazi in Kulathoor, Thiruvananthapuram" src="https://www.google.com/maps?q=8.5475292%2C76.8773879&amp;z=16&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>
    </div>
   </div>
  </section>

 </>;
}
