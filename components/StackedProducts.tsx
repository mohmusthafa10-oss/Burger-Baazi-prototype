'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
const products=[
 {n:'THE BAAZI BOSS',d:'Double smash. Double cheese. One very good decision.',p:'₹249',tag:'THE CROWD FAVOURITE',img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1100&q=90',tone:'blue'},
 {n:'CHEESE PLEASE',d:'A proper classic with a serious cheese-pull situation.',p:'₹199',tag:'CHEESE MODE: ON',img:'https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=1100&q=90',tone:'ice'},
 {n:'CRISPY CRUNCH',d:'Golden crispy chicken, cool slaw and pepper mayo.',p:'₹219',tag:'THE CRUNCH',img:'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=1100&q=90',tone:'navy'}
];
export default function StackedProducts(){const root=useRef<HTMLDivElement>(null);useEffect(()=>{gsap.registerPlugin(ScrollTrigger);if(!root.current)return;const ctx=gsap.context(()=>{const cards=gsap.utils.toArray<HTMLElement>('.stack-product');cards.forEach((card,i)=>{gsap.fromTo(card,{scale:.9,y:80,opacity:.45},{scale:1,y:0,opacity:1,ease:'none',scrollTrigger:{trigger:card,start:'top 88%',end:'top 24%',scrub:true}});if(i<cards.length-1)gsap.to(card,{scale:.91,filter:'brightness(.82)',ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 78%',end:'top 22%',scrub:true}})});},root);return()=>ctx.revert()},[]);return <div className="stacked-products" ref={root}>{products.map((p,i)=><article className={`stack-product stack-${p.tone}`} key={p.n} style={{top:`${108+i*18}px`}}><div className="stack-product-copy"><span className="stack-product-tag">{p.tag}</span><span className="stack-product-number">0{i+1} / 03</span><h3>{p.n}</h3><p>{p.d}</p><strong>{p.p}</strong></div><div className="stack-product-image"><Image src={p.img} alt={p.n} fill unoptimized sizes="(max-width:700px) 90vw, 48vw"/><span>BAAZI<br/>BITE.</span></div></article>)}</div>}
