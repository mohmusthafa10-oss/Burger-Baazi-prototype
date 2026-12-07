'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function Reveal({children,className='',delay=0}:{children:React.ReactNode,className?:string,delay?:number}) { const ref=useRef<HTMLDivElement>(null); useEffect(()=>{gsap.registerPlugin(ScrollTrigger); if(!ref.current)return; const ctx=gsap.context(()=>{gsap.fromTo(ref.current,{y:48,scale:.94,opacity:0},{y:0,scale:1,opacity:1,duration:.9,delay,ease:'power3.out',scrollTrigger:{trigger:ref.current,start:'top 88%',once:true}})},ref);return()=>ctx.revert()},[delay]);return <div ref={ref} className={className}>{children}</div> }
