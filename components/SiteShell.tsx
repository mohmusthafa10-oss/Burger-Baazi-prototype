'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Clock3, MapPin, Menu as MenuIcon, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
const links = [{href:'/',label:'Home'},{href:'/menu',label:'Menu'},{href:'/story',label:'Our Story'}];
const burgerBaaziMapsUrl = 'https://www.google.com/maps/place/Burger+baazi/@8.5475292,76.874813,17z/data=!4m7!3m6!1s0x3b05bf004a3a7fe9:0xefc8cc2986396305!8m2!3d8.5475292!4d76.8773879!10e9!16s%2Fg%2F11zz5ykx7z?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D';
export default function SiteShell({children}:{children:React.ReactNode}) {
 const [open,setOpen]=useState(false); const [hidden,setHidden]=useState(false); const [scrolled,setScrolled]=useState(false); const path=usePathname();
 useEffect(()=>{ gsap.registerPlugin(ScrollTrigger); const lenis=new Lenis({duration:1.15,smoothWheel:true,lerp:0.085}); let lastY=0; lenis.on('scroll',(e: { scroll: number })=>{ ScrollTrigger.update(); const y=e.scroll; setScrolled(y>48); if(y>100 && y>lastY+4){ setHidden(true); } else if(y<lastY-4 || y<=100){ setHidden(false); } lastY=y; }); const tick=(time:number)=>lenis.raf(time*1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0); return ()=>{gsap.ticker.remove(tick);lenis.destroy()}; },[]);
 useEffect(()=>{ setOpen(false); window.scrollTo({top:0,behavior:'instant'}); },[path]);
 return <>
  {!path.startsWith('/admin') && <>
   <header className={`site-header bb-pill-header${hidden ? ' is-hidden' : ''}${scrolled ? ' is-scrolled' : ''}`}><Link href="/" className="brand" aria-label="Burger Baazi home"><Image src="/images/burger-baazi-logo.png" alt="Burger Baazi logo" width={40} height={40}/></Link>
    <nav className="desktop-nav">{links.map(l=><Link key={l.href} href={l.href} className={path===l.href?'active':''}>{l.label}</Link>)}</nav>
    <Link href="/menu" className="header-cta">GET YOUR BAAZI <ArrowUpRight size={16}/></Link>
    <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<MenuIcon/>}</button>
   </header>
   {open&&<nav className="mobile-nav">{links.map(l=><Link key={l.href} href={l.href}>{l.label}</Link>)}</nav>}
  </>}
  <main key={path} className={path.startsWith('/admin') ? undefined : 'page-transition'}>{children}</main>
  {!path.startsWith('/admin') && <footer className="footer">
   <div className="footer-head">
    <div className="footer-headline"><span className="eyebrow">THE BAAZI CLUB</span><h2>GOOD FOOD<br/>GOOD <em>MOOD</em></h2></div>
    <Image className="footer-mark" src="/images/burger-baazi-logo.png" alt="Burger Baazi" width={190} height={150}/>
   </div>
   <div className="footer-lower">
    <div className="footer-info">
     <p className="footer-hours">See current opening hours on Google Maps</p>
     <div className="footer-actions"><Link href="/menu" className="footer-button footer-button-primary">EXPLORE THE MENU <ArrowUpRight size={17}/></Link><a href={burgerBaaziMapsUrl} target="_blank" rel="noreferrer" className="footer-button footer-button-outline">FIND US ON MAPS <ArrowUpRight size={17}/></a></div>
     <nav className="footer-links" aria-label="Footer navigation"><Link href="/menu">Menu</Link><Link href="/story">Our story</Link></nav>
     <div className="footer-bottom"><span>© {new Date().getFullYear()} BURGER BAAZI</span><b>•</b><span>FULL TUMMY · HAPPY YOU</span></div>
    </div>
    <a className="footer-contact-card" href={burgerBaaziMapsUrl} target="_blank" rel="noreferrer" aria-label="Open Burger Baazi location and hours on Google Maps">
     <span className="footer-contact-row"><MapPin size={21}/><span>Burger Baazi<br/>Kulathoor, Thiruvananthapuram</span></span>
     <span className="footer-contact-row"><Clock3 size={21}/><span>View current hours</span></span>
     <span className="footer-contact-row"><ArrowUpRight size={21}/><span>Open in Google Maps</span></span>
    </a>
   </div>
  </footer>}
 </>;
}
