import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Magnetic } from '../components/Magnetic';

const SERVICES_DATA = [
  { 
    id: 'ecommerce', 
    name: 'Ecommerce', 
    desc: 'Custom high-converting storefronts built for scale. We specialize in headless commerce and custom PHP solutions.',
    pills: ['Shopify', 'WooCommerce', 'Custom PHP', 'Headless'] 
  },
  { 
    id: 'web-dev', 
    name: 'Web Dev', 
    desc: 'Modern, high-performance web experiences. Responsive landing pages and corporate architectures.',
    pills: ['WordPress', 'Responsive', 'Landing Pages', 'Corporate'] 
  },
  { 
    id: 'logo', 
    name: 'Logo', 
    desc: 'Distinctive visual identities that command attention in crowded markets.',
    pills: ['Iconic', 'Typographic', '3D Animated', 'Symbolic'] 
  },
  { 
    id: 'motion', 
    name: 'Motion', 
    desc: 'Cinematic animations that bring brands to life across all digital touchpoints.',
    pills: ['Explainer Video', '2D Anim', '3D Anim', 'Logo Anim'] 
  },
  { 
    id: 'app', 
    name: 'App', 
    desc: 'Premium UI/UX for iOS and Android platforms with zero-friction user journeys.',
    pills: ['iOS', 'Android', 'Cross-Platform', 'UI/UX'] 
  },
  { 
    id: 'seo', 
    name: 'SEO', 
    desc: 'Dominating search results with technical precision and data-driven link building.',
    pills: ['On-Page', 'Technical', 'Local SEO', 'Link Building'] 
  },
  { 
    id: 'marketing', 
    name: 'Marketing', 
    desc: 'Strategic growth systems for market domination. PPC, email funnels, and analytics.',
    pills: ['PPC', 'Email Funnel', 'Strategy', 'Analytics'] 
  },
  { 
    id: 'copywriting', 
    name: 'Copywriting', 
    desc: 'Words that sell, persuade, and convert across your entire digital ecosystem.',
    pills: ['Website Copy', 'Blog', 'Ad Copy', 'Email Sequences'] 
  },
];

export const Services = () => {
  const [activeTab, setActiveTab] = useState('ecommerce');
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const scrollTo = (id: string) => {
    setActiveTab(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="px-6 pb-40">
      <section className="py-20 max-w-7xl mx-auto">
        <h1 className="font-display font-bold text-6xl md:text-9xl tracking-tighter leading-none mb-20">
          <span className="text-outline">EVERYTHING</span><br />
          YOUR BRAND NEEDS
        </h1>

        <div className="sticky top-28 z-30 bg-void/50 backdrop-blur-xl border border-white/10 p-2 mb-32 flex overflow-x-auto hide-scrollbar">
          {SERVICES_DATA.map(s => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`px-6 py-3 font-mono text-[10px] tracking-widest whitespace-nowrap transition-all ${
                activeTab === s.id ? 'bg-white text-black' : 'text-muted hover:text-white'
              }`}
            >
              {s.name.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="space-y-60">
          {SERVICES_DATA.map((s, idx) => (
            <div
              key={s.id}
              ref={el => sectionRefs.current[s.id] = el}
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-20 items-center`}
            >
              <div className="flex-1 space-y-10">
                <h2 className="font-display font-bold text-5xl md:text-7xl leading-none">
                  {s.name.toUpperCase()}
                </h2>
                <p className="text-muted text-xl leading-relaxed max-w-lg">
                  {s.desc}
                </p>
                <div className="flex flex-wrap gap-3">
                  {s.pills.map(p => (
                    <span key={p} className="px-4 py-2 bg-surface-2 border border-white/10 font-mono text-[10px] tracking-widest uppercase">
                      {p}
                    </span>
                  ))}
                </div>
                <Magnetic>
                  <button className="px-8 py-4 bg-white text-black font-mono text-[10px] tracking-widest hover:scale-105 transition-transform">
                    GET A QUOTE →
                  </button>
                </Magnetic>
              </div>
              <div className="flex-1 w-full aspect-video glass overflow-hidden flex items-center justify-center group">
                 <div className="font-display font-bold text-white/5 text-[150px] group-hover:scale-110 transition-transform duration-1000">
                   0{idx + 1}
                 </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
