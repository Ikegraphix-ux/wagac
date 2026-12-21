import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { SchoolImage } from '@/components/school-image';
import { SectionHeading } from '@/components/section-heading';
import { programmes } from '@/lib/programmes';

export const metadata: Metadata = { title:'Academics', description:'Explore Nursery, Kindergarten, Primary and Junior High School at WAG Angels Academy.' };

export default function Academics() {
  return <main>
    <PageHero eyebrow="Academics" title="A learning journey for every child" description="Explore our four programmes, from Nursery through Junior High School." />
    <section className="section-space"><div className="container">
      <SectionHeading eyebrow="Our programmes" title="Explore each learning stage" />
      <nav aria-label="Programme sections" className="my-8 flex flex-wrap gap-3">
        {programmes.map(({id,name,icon:Icon})=><a key={id} href={'#'+id} className="programme-link"><Icon size={18} aria-hidden="true"/>{name}</a>)}
      </nav>
      <div className="grid gap-6">
        {programmes.map(({id,name,stage,icon:Icon,image,alt,intro,objectives,environment}, index)=>
          <article key={id} id={id} className="programme-card">
            <SchoolImage src={image} alt={alt} className="min-h-60 rounded-2xl lg:h-full" />
            <div className="p-6 sm:p-9">
              <div className="mb-4 flex items-center gap-3 text-[#07583e]"><span className="identity-icon !mb-0"><Icon size={24} aria-hidden="true"/></span><span className="eyebrow">{stage}</span></div>
              <h2 className="section-title">{name}</h2>
              <p className="mt-3 leading-7 text-slate-600">{intro}</p>
              <dl className="mt-5 grid gap-4 text-sm leading-6 text-slate-600 sm:grid-cols-2">
                <div><dt className="font-bold text-[#064b35]">Learning objectives</dt><dd>{objectives}</dd></div>
                <div><dt className="font-bold text-[#064b35]">Learning environment</dt><dd>{environment}</dd></div>
              </dl>
              <Link className="btn btn-green mt-6" href={'/admissions?programme='+id+'#enquiry'}>Enquire about {name} <ArrowRight size={16}/></Link>
              <span className="sr-only">Programme {index+1} of 4</span>
            </div>
          </article>
        )}
      </div>
      <p className="mt-6 text-sm text-slate-600">For current subject lists, class placement and availability, please <Link href="/contact" className="font-bold text-[#07583e] underline">contact the school</Link>.</p>
    </div></section>
  </main>;
}
