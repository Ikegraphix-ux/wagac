import type { Metadata } from 'next';
import { MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import { ContactEnquiry } from '@/components/contact-enquiry';
import { PageHero } from '@/components/page-hero';
export const metadata: Metadata = {title:'Contact', description:'Contact WAG Angels Academy about school visits and admissions.'};
export default function Contact(){return <main>
  <PageHero eyebrow="Contact" title="Get in touch" description="Contact the school for admissions, campus visits and general enquiries."/>
  <section className="section-space"><div className="container grid gap-6 lg:grid-cols-2">
    <article className="identity-card"><div className="identity-icon"><Phone aria-hidden="true"/></div><h2 className="text-xl font-extrabold text-[#064b35]">Call the school</h2>
      <a href="tel:+233243462861" className="mt-4 inline-block font-bold text-[#07583e] underline">+233 24 346 2861</a>
      <p className="mt-5 text-slate-600">For admissions enquiries, use the enquiry form to share your details.</p>
      <Link href="/admissions#enquiry" className="btn btn-primary mt-5">Admissions enquiry</Link>
    </article>
    <article className="identity-card"><div className="identity-icon"><MapPin aria-hidden="true"/></div><h2 className="text-xl font-extrabold text-[#064b35]">Our campuses</h2>
      <p><strong>Old Site</strong><br/>Kwadaso-Nsoum, Sofoline, off Complex Road, Kumasi</p>
      <p><strong>New Site</strong><br/>Atwima Takyiman, Kumasi</p>
      <div className="mt-5 flex flex-wrap gap-4"><Link className="font-bold underline" href="/campuses/old-site">Old Site details</Link><Link className="font-bold underline" href="/campuses/new-site">New Site details</Link></div>
    </article>
  </div></section>
  <section className="section-space"><div className="container"><ContactEnquiry /></div></section>
  <section className="bg-[#f0f7f1] py-10"><div className="container"><h2 className="text-xl font-bold text-[#064b35]">General enquiries</h2>
    <p className="mt-2 text-slate-600">Call the school for general questions. A public email address can be added when the school confirms it.</p>
  </div></section>
</main>}
