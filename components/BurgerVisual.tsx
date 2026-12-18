'use client';
import Image from 'next/image';
export default function BurgerVisual(){return <div className="burger-visual"><Image src="/images/hero-burger.png" alt="A juicy double cheeseburger with sesame bun, fresh lettuce and melted cheese" fill priority sizes="(max-width: 800px) 90vw, 54vw" className="hero-burger"/></div>}
