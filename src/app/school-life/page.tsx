import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Activity, Music, CalendarDays, Users } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { SchoolImage } from '@/components/school-image';
export const metadata: Metadata = {title:'School Life', description:'Explore classroom life, activities and community at WAG Angels Academy.'};
const areas=[
  {title:'Classroom learning', icon:BookOpen, text:'Learners build understanding through lessons, practice and questions.'},
  {title:'Extracurricular activities', icon:Users, text:'Activities offer opportunities to collaborate and discover interests.'},
  {title:'Sports and movement', icon:Activity, text:'Movement and games encourage teamwork and healthy habits.'},
  {title:'Cultural activities', icon:Music, text:'Music, dance and cultural experiences connect learning with community.'},
  {title:'School events', icon:CalendarDays, text:'Celebrations and outings bring learners, staff and families together.'},
  {title:'Student development', icon:Users, text:'Care and encouragement help children develop confidence and responsibility.'},
];
export default function SchoolLife(){return <main>
  <PageHero eyebrow="School Life" title="Learning beyond the classroom" description="Explore the experiences that make up life at WAG Angels Academy."/>
  <section className="section-space"><div className="container grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {areas.map(({title,icon:Icon,text})=><article key={title} className="identity-card"><div className="identity-icon"><Icon size={25} aria-hidden="true"/></div><h2 className="text-xl font-extrabold text-[#064b35]">{title}</h2><p className="mt-3 leading-7 text-slate-600">{text}</p></article>)}
  </div></section>
  <section className="section-space bg-[#f0f7f1]"><div className="container grid items-center gap-8 lg:grid-cols-2">
    <SchoolImage src="/images/dance.jpg" alt="Students performing at a school event" className="h-72 rounded-2xl"/>
    <div><p className="eyebrow">School photographs</p><h2 className="section-title mt-3">See the school community</h2><p className="mt-3 text-slate-600">Browse photos from school events, outings and campus life.</p><Link href="/gallery" className="btn btn-green mt-5">Visit the gallery</Link></div>
  </div></section>
</main>}
