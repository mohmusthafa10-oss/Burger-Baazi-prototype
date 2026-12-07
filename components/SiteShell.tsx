'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu as MenuIcon, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
const links = [{href:'/',label:'Home'},{href:'/menu',label:'Menu'},{href:'/ingredients',label:'Ingredients'},{href:'/story',label:'Our story'}];
export default function SiteShell({children}:{children:React.ReactNode}) {
 const [loading,setLoading]=useState(true),[open,setOpen]=useState(false); const path=usePathname();
 useEffect(()=>{ gsap.registerPlugin(ScrollTrigger); const timer=setTimeout(()=>setLoading(false),1250); const lenis=new Lenis({duration:1.15,smoothWheel:true,lerp:0.085}); lenis.on('scroll',ScrollTrigger.update); const tick=(time:number)=>lenis.raf(time*1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0); return ()=>{clearTimeout(timer);gsap.ticker.remove(tick);lenis.destroy()}; },[]);
 useEffect(()=>{ setOpen(false); window.scrollTo({top:0,behavior:'instant'}); },[path]);
 return <>
  <div className={`preloader ${loading?'is-visible':'is-gone'}`} aria-hidden={!loading}><div className="loader-mark"><Image src="/images/burger-baazi-logo.webp" alt="Burger Baazi" width={64} height={64}/></div><div className="loader-track"><span/></div><p>GETTING THE GOOD STUFF READY</p></div>
  <header className="site-header"><Link href="/" className="brand" aria-label="Burger Baazi home"><Image src="/images/burger-baazi-logo.webp" alt="Burger Baazi logo" width={52} height={52}/><span>BURGER<br/>BAAZI</span></Link>
   <nav className="desktop-nav">{links.map(l=><Link key={l.href} href={l.href} className={path===l.href?'active':''}>{l.label}</Link>)}</nav>
   <Link href="/menu" className="header-cta">GET YOUR BAazi <ArrowUpRight size={16}/></Link>
   <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<MenuIcon/>}</button>
  </header>
  {open&&<nav className="mobile-nav">{links.map(l=><Link key={l.href} href={l.href}>{l.label}</Link>)}</nav>}
  <main key={path} className="page-transition">{children}</main>
  <footer className="footer"><div className="footer-top"><div><span className="eyebrow">THE BAazi CLUB</span><h2>GOOD FOOD.<br/><em>GOOD MOOD.</em></h2></div><Link href="/menu" className="round-link">LET'S EAT <ArrowUpRight/></Link></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BURGER BAAZI</span><span>FULL TUMMY. HAPPY YOU.</span><a href="https://www.google.com/maps/search/?api=1&query=Burger+Baazi" target="_blank" rel="noreferrer">FIND YOUR BAazi ↗</a></div></footer>
 </>;
}
