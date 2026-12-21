import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HeroSlideshow } from './hero-slideshow';

export function PageHero({eyebrow, title, description}: {eyebrow: string; title: string; description: string}) {
  return <section className="relative isolate overflow-hidden bg-[#064b35] py-16 text-white sm:py-24">
    <HeroSlideshow images={[
      {src:'/images/newsite.jpg', alt:'WAG Angels Academy campus'},
      {src:'/images/64.jpg', alt:'Pupils together outdoors'},
      {src:'/images/dance.jpg', alt:'Students performing at a school event'},
    ]} />
    <div aria-hidden="true" className="hero-gradient-motion absolute inset-0" />
    <div className="container relative z-10">
      <p className="eyebrow !text-[#d5efac]">{eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-2xl leading-7 text-white/90">{description}</p>
      <nav aria-label="Breadcrumb" className="mt-5 text-sm text-white/85"><Link href="/" className="underline">Home</Link> / {eyebrow}</nav>
    </div>
  </section>;
}
