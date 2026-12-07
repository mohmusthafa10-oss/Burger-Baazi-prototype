import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
export default function MenuCard({name,desc,price,image,tag}:{name:string,desc:string,price:string,image:string,tag:string}){return <article className="menu-card"><div className="menu-card-image"><span className="menu-tag">{tag}</span><Image src={image} alt={name} fill unoptimized sizes="(max-width:700px) 90vw, 30vw"/><span className="card-arrow"><ArrowUpRight/></span></div><div className="menu-card-copy"><div><h3>{name}</h3><p>{desc}</p></div><strong>{price}</strong></div></article>}
