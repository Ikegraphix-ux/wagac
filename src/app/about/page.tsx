import type { Metadata } from 'next';
import { PageHero } from '@/components/page-hero';
import { SchoolIdentity } from '@/components/school-identity';
import { SchoolImage } from '@/components/school-image';
import { SectionHeading } from '@/components/section-heading';

export const metadata: Metadata = {title:'About Us', description:'Meet WAG Angels Academy and discover our educational philosophy, mission, vision and core values.'};

export default function About() {
  return <main>
    <PageHero eyebrow="About Us" title="About WAG Angels Academy" description="Leaving No Child Behind guides our commitment to inclusive, holistic education." />
    <section className="section-space"><div className="container grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
      <SchoolImage src="/images/HAED.jpeg" alt="Rev. Mrs Angela Adu Gyamfi, Principal and Proprietress" className="h-[360px] rounded-2xl" />
      <div><SectionHeading eyebrow="School leadership" title="Welcome from our Principal" />
        <p className="mt-5 leading-8 text-slate-600">At WAG Angels Academy, our educational philosophy places each child at the centre of learning. We aim to nurture individual talents, build character and help learners grow in confidence.</p>
        <p className="mt-4 leading-8 text-slate-600">We value the partnership between families and teachers as children progress from Nursery to Junior High School.</p>
        <p className="mt-6 font-bold text-[#07583e]">Rev. Mrs Angela Adu Gyamfi</p><p className="text-sm text-slate-600">Principal / Proprietress</p>
        <p className="mt-3 text-xs text-slate-500">Welcome text for school approval.</p>
      </div>
    </div></section>
    <section className="section-space bg-[#f3f8f3]"><div className="container">
      <SectionHeading eyebrow="Our identity" title="What guides our school" center />
      <div className="mt-10"><SchoolIdentity /></div>
    </div></section>
    <section className="section-space"><div className="container grid items-center gap-10 lg:grid-cols-2">
      <div><SectionHeading eyebrow="Our community" title="Two campuses, one commitment" />
      <p className="mt-4 leading-8 text-slate-600">The Old Site in Sofoline serves early years learners, while the New Site at Atwima Takyiman serves Basic 1 through Basic 9. Contact the school for verified history and campus information.</p></div>
      <SchoolImage src="/images/newsite.jpg" alt="WAG Angels Academy New Site campus" className="h-72 rounded-2xl" />
    </div></section>
  </main>;
}
