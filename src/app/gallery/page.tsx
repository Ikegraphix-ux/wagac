import type { Metadata } from 'next';
import { PageHero } from '@/components/page-hero';
import { PhotoGallery } from '@/components/photo-gallery';
export const metadata: Metadata = {title:'Gallery', description:'Explore photographs from WAG Angels Academy school life and events.'};
export default function Gallery() {
  return <main><PageHero eyebrow="Gallery" title="Moments at WAG Angels" description="A photographic look at our school community."/>
    <section className="section-space"><div className="container"><PhotoGallery/></div></section>
  </main>;
}
