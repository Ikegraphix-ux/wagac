'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  {href:'/', label:'Home'}, {href:'/about', label:'About Us'},
  {href:'/academics', label:'Academics'}, {href:'/admissions', label:'Admissions'},
  {href:'/school-life', label:'School Life'}, {href:'/gallery', label:'Gallery'},
  {href:'/contact', label:'Contact'},
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-emerald-950/10 bg-white/95 shadow-sm backdrop-blur" onKeyDown={e => {if(e.key === 'Escape') setOpen(false);}}>
    <div className="container flex min-h-[76px] items-center justify-between gap-3">
      <Link href="/" onClick={()=>setOpen(false)} className="flex items-center gap-3">
        <Image src="/images/wag-angels-crest.jpg" alt="" width={58} height={58} className="h-14 w-14 object-contain" priority />
        <span><strong className="block text-sm font-black text-[#064b35] sm:text-base">WAG Angels Academy</strong><span className="block text-[11px] font-semibold text-[#b51e29]">Leaving No Child Behind</span></span>
      </Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex">
        {links.map(({href,label})=><Link key={href} href={href} className="text-sm font-semibold text-slate-700 hover:text-[#b51e29]">{label}</Link>)}
        <Link href="/admissions#enquiry" className="btn btn-primary">Apply Now</Link>
      </nav>
      <button type="button" aria-label={open?'Close navigation':'Open navigation'} aria-controls="mobile-nav" aria-expanded={open} onClick={()=>setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-lg text-[#07583e] xl:hidden">{open?<X/>:<Menu/>}</button>
    </div>
    {open && <nav id="mobile-nav" aria-label="Mobile navigation" className="container grid gap-1 border-t border-emerald-950/10 bg-white pb-5 xl:hidden">
      {links.map(({href,label})=><Link key={href} href={href} onClick={()=>setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold text-[#174b37] hover:bg-[#eaf5ee]">{label}</Link>)}
      <Link href="/admissions#enquiry" onClick={()=>setOpen(false)} className="btn btn-primary mt-2">Apply Now</Link>
    </nav>}
  </header>;
}
