import { Target, Eye, Heart, Star, ShieldCheck, GraduationCap, Handshake, Users } from 'lucide-react';

export const mission = "To provide inclusive, quality and holistic education that recognizes each child's abilities, nurtures their talents and builds strong moral values—so no child is left behind.";
export const vision = "To become a leading centre of excellence in basic education, empowering every child to learn, grow and reach their full potential.";
const values = [
  { label: 'Inclusion', Icon: Users },
  { label: 'Excellence', Icon: Star },
  { label: 'Integrity', Icon: ShieldCheck },
  { label: 'Discipline', Icon: GraduationCap },
  { label: 'Respect', Icon: Handshake },
  { label: 'Compassion', Icon: Heart },
];

export function SchoolIdentity() {
  return <div className="grid gap-5 lg:grid-cols-3">
    {[{ title: 'Our Mission', text: mission, Icon: Target }, { title: 'Our Vision', text: vision, Icon: Eye }].map(({title, text, Icon}) =>
      <article key={title} className="identity-card">
        <div className="identity-icon"><Icon size={25} aria-hidden="true" /></div>
        <h3>{title}</h3><p>{text}</p>
      </article>
    )}
    <article className="identity-card">
      <div className="identity-icon"><Heart size={25} aria-hidden="true" /></div>
      <h3>Our Core Values</h3>
      <ul className="mt-4 grid grid-cols-2 gap-2">{values.map(({label, Icon}) =>
        <li key={label} className="flex items-center gap-2 text-sm font-semibold text-[#174b37]"><Icon size={16} aria-hidden="true" />{label}</li>
      )}</ul>
    </article>
  </div>;
}
