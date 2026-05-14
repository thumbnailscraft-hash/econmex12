import { motion } from 'motion/react';
import { Magnetic } from '../components/Magnetic';
import { Odometer } from '../components/Odometer';
import { SectionDivider } from '../components/SectionDivider';

export const About = () => {
  return (
    <div className="px-6">
      <section className="py-40 max-w-7xl mx-auto">
        <h1 className="font-display font-bold text-6xl md:text-9xl leading-none tracking-tighter mb-20">
          WE DON'T FOLLOW<br />
          <span className="text-outline">TRENDS.</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { t: 'Who We Are', d: 'A collective of designers, engineers, and strategists obsessed with the intersection of art and commerce.' },
            { t: 'What We Do', d: 'We manufacture digital desire through cinematic experiences and ultra-high performance systems.' },
            { t: 'Our Strength', d: 'Zero-compromise quality and a commitment to market domination for every partner we choose.' }
          ].map(col => (
            <div key={col.t} className="space-y-6">
              <h3 className="font-display font-bold text-3xl">{col.t}</h3>
              <p className="text-muted leading-relaxed">
                {col.d}
              </p>
              <button className="font-mono text-[10px] tracking-widest text-white hover:pl-4 transition-all duration-300">
                LEARN MORE →
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {[
            { v: '5000+', l: 'PROJECTS' },
            { v: '10+', l: 'YEARS' },
            { v: '98%', l: 'SATISFACTION' },
            { v: '24/7', l: 'SUPPORT' }
          ].map(stat => (
            <div key={stat.l}>
              <div className="font-display font-bold text-5xl md:text-7xl mb-2">
                <Odometer value={stat.v} />
              </div>
              <div className="font-mono text-[10px] tracking-widest text-muted">{stat.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white text-black py-40 px-6">
        <div className="max-w-4xl mx-auto text-center italic">
          <blockquote className="font-display text-3xl md:text-5xl leading-tight">
            "The best digital products don't just work — they make people feel something."
          </blockquote>
        </div>
      </section>

      <section className="py-40 max-w-7xl mx-auto text-center">
        <h2 className="font-display font-bold text-5xl md:text-7xl mb-20">OUR STRATEGY.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {['STRATEGY', 'DESIGN', 'RESULTS'].map((s, i) => (
            <div key={s} className="glass p-12 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white text-black flex items-center justify-center font-display font-bold text-xl">
                0{i + 1}
              </div>
              <h3 className="font-display font-bold text-3xl mb-4">{s}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
