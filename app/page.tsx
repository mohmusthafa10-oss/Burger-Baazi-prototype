import Link from 'next/link';
import { ArrowDown, ArrowUpRight, MoveUpRight } from 'lucide-react';
import BurgerVisual from '@/components/BurgerVisual';
import Reveal from '@/components/Reveal';
import StackedProducts from '@/components/StackedProducts';


export default function Home(){
 return <>
  <section className="hero">
   <div className="hero-grain"/>
   <div className="hero-kicker"><span className="pulse-dot"/> FRESH OFF THE GRILL <span>EST. FOR BIG CRAVINGS</span></div>
   <div className="hero-title"><h1>FULL<br/><i>TUMMY.</i></h1><h1 className="hero-title-right">HAPPY<br/><i>YOU.</i></h1></div>
   <BurgerVisual/>
   <div className="hero-bottom"><p>Big, juicy, unapologetic burgers.<br/>Made for the moments worth biting into.</p><Link href="/menu" className="pill-button">EXPLORE THE MENU <MoveUpRight size={16}/></Link><span className="scroll-note"><ArrowDown size={15}/> SCROLL TO FEED YOUR CRAVING</span></div>
   <span className="hero-stamp">BAAZI<br/>TIME!</span>
  </section>
  <section className="ticker"><div className="ticker-track">{Array.from({length:4}).map((_,i)=><span key={i}>BIG BITES <b>✳</b> BIG MOODS <b>✳</b> FULL TUMMY <b>✳</b> HAPPY YOU <b>✳</b></span>)}</div></section>
  <section className="section-pad picks-section">
   <div className="section-heading"><Reveal><span className="eyebrow">THE LINE-UP</span><h2>MEET YOUR<br/><em>NEW OBSESSION.</em></h2></Reveal><Reveal><p>Not just a burger. Your next<br/>“one more bite” situation.</p><Link href="/menu" className="text-link">SEE THE WHOLE MENU <ArrowUpRight size={16}/></Link></Reveal></div>
   <StackedProducts/>
  </section>
  <section className="ingredient-tease"><div className="ingredient-copy"><Reveal><span className="eyebrow light">NO SHORTCUTS. JUST GOOD STUFF.</span><h2>STACKED WITH<br/><em>THE GOODNESS.</em></h2><p>Fresh crunch. Saucy layers. Properly grilled patties. Every bite gets the attention it deserves.</p><Link href="/ingredients" className="pill-button pill-white">MEET THE INGREDIENTS <ArrowUpRight size={16}/></Link></Reveal></div><div className="ingredient-art"><div className="ingredient-ring"/><div className="ingredient-word">FRESH<br/>FRESH<br/>FRESH</div><img src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=900&q=85" alt="Freshly made burger with crisp lettuce and melted cheese"/></div></section>
  <section className="story-strip section-pad"><Reveal><span className="eyebrow">A LITTLE BIT OF BAAZI</span><h2>WE TAKE OUR<br/>BURGERS <em>SERIOUSLY.</em></h2><p>But never ourselves. We're here for the extra cheese, the big laughs and the sauce on your fingers.</p><Link href="/story" className="text-link">GET TO KNOW US <ArrowUpRight size={16}/></Link></Reveal><div className="story-photo"><img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1100&q=85" alt="Warm, lively restaurant dining space"/><span>GOOD TIMES<br/>LIVE HERE.</span></div></section>
  <section className="location-band"><div><span className="eyebrow light">YOUR NEXT HAPPY PLACE</span><h2>CRAVING<br/><em>IN PERSON?</em></h2><p>Find your nearest Burger Baazi and come hungry.</p></div><a className="pill-button pill-white" href="https://www.google.com/maps/search/?api=1&query=Burger+Baazi" target="_blank" rel="noreferrer">FIND US ON MAPS <ArrowUpRight size={16}/></a></section>

 </>;
}
