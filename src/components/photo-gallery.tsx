'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export const photos = [
  {src:'/images/64.jpg', label:'Pupils outdoors', category:'School life'},
  {src:'/images/exc.jpg', label:'School outing', category:'Events'},
  {src:'/images/dance.jpg', label:'School performance', category:'Culture'},
  {src:'/images/GRADUATION PIC.jpeg', label:'School celebration', category:'Events'},
  {src:'/images/newsite.jpg', label:'New Site campus', category:'Campus'},
];
const categories = ['All', 'School life', 'Events', 'Culture', 'Campus'];

export function PhotoGallery() {
  const [category,setCategory] = useState('All');
  const [selected,setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = photos.filter(p=>category==='All'||p.category===category);
  function open(index:number) {setSelected(index); dialog.current?.showModal();}
  function move(step:number) {setSelected(i=>(i+step+visible.length)%visible.length);}
  return <>
    <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter photographs">
      {categories.map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)} className={'programme-link '+(category===c?'selected':'')}>{c}</button>)}
    </div>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map((p,i)=><button type="button" key={p.src} onClick={()=>open(i)} className="overflow-hidden rounded-2xl border border-emerald-900/10 bg-white text-left shadow-sm">
        <span className="relative block h-56"><Image src={p.src} alt="" fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover"/></span>
        <span className="block p-4"><span className="eyebrow">{p.category}</span><span className="mt-1 block font-bold text-[#064b35]">{p.label}</span></span>
      </button>)}
    </div>
    <dialog ref={dialog} className="gallery-dialog" aria-label="School photograph" onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close();}} onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1); if(e.key==='ArrowRight')move(1);}}>
      <button type="button" aria-label="Close photograph" className="gallery-close" onClick={()=>dialog.current?.close()}><X/></button>
      {visible[selected] && <><div className="relative h-[60vh] w-full"><Image src={visible[selected].src} alt={visible[selected].label} fill sizes="85vw" className="object-contain"/></div>
      <div className="flex items-center justify-between gap-3 p-4 text-white">
        <button type="button" aria-label="Previous photograph" onClick={()=>move(-1)}><ChevronLeft/></button>
        <p>{visible[selected].label} · {selected+1} / {visible.length}</p>
        <button type="button" aria-label="Next photograph" onClick={()=>move(1)}><ChevronRight/></button>
      </div></>}
    </dialog>
  </>;
}
