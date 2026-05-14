import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { Magnetic } from '../components/Magnetic';
import { ScrambleText } from '../components/Scramble';
import { Odometer } from '../components/Odometer';
import { SectionDivider } from '../components/SectionDivider';
import { SectionReveal, Reveal } from '../components/Reveal';
import { cn } from '../lib/utils';
import { ArrowRight, Star } from 'lucide-react';
import React, { useEffect } from 'react';

const SERVICES = [
  { id: '01', name: 'Ecommerce Development', desc: 'Custom high-converting storefronts built for scale.' },
  { id: '02', name: 'Web Development', desc: 'Modern, high-performance web experiences.' },
  { id: '03', name: 'Logo & Branding', desc: 'Distinctive visual identities that command attention.' },
  { id: '04', name: 'Motion Graphics', desc: 'Cinematic animations that bring brands to life.' },
  { id: '05', name: 'App Design', desc: 'Premium UI/UX for iOS and Android platforms.' },
  { id: '06', name: 'SEO Services', desc: 'Dominating search results with technical precision.' },
  { id: '07', name: 'Digital Marketing', desc: 'Strategic growth systems for market domination.' },
  { id: '08', name: 'Creative Copywriting', desc: 'Words that sell, persuade, and convert.' },
];

const TRUST_BADGES = [
  'Ownership Rights', 'Money Back', 'Fast TAT', 'Dedicated Manager', 'Proven Professionals'
];

export const Home = () => {
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 1000], [0, 360]);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothMouseY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  const logoParallaxX = useTransform(smoothMouseX, [0, window.innerWidth], [-30, 30]);
  const logoParallaxY = useTransform(smoothMouseY, [0, window.innerHeight], [-30, 30]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center px-6 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-block px-3 py-1 glass mb-10"
            >
              <span className="font-mono text-[10px] tracking-[0.3em] text-muted uppercase">LONDON'S PREMIER DIGITAL AGENCY</span>
            </motion.div>
            
            <h1 className="text-[70px] md:text-[110px] leading-[0.85] font-display font-bold uppercase tracking-tighter mb-8">
              <Reveal>POWER YOUR</Reveal>
              <Reveal delay={0.1}><span className="text-outline">ECOMMERCE.</span></Reveal>
              <Reveal delay={0.2}>DOMINATE.</Reveal>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-muted text-lg max-w-md mb-12"
            >
              We build ecommerce empires, digital identities, and growth systems for brands that refuse to be ignored.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex flex-wrap gap-6"
            >
              <Magnetic>
                <button className="px-8 py-4 bg-white text-black font-mono text-xs tracking-widest hover:scale-105 transition-transform duration-300">
                  GET STARTED
                </button>
              </Magnetic>
              <Magnetic>
                <button className="px-8 py-4 border border-white/20 font-mono text-xs tracking-widest hover:bg-white hover:text-black transition-all duration-300 group">
                  VIEW OUR WORK <ArrowRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Magnetic>
            </motion.div>
          </div>

          <div className="hidden lg:flex justify-center items-center relative h-full">
            <div className="relative w-80 h-80 flex items-center justify-center">
              {/* Theme structural borders */}
              <div className="absolute inset-0 border-[0.5px] border-white/10 rotate-45" />
              <div className="absolute inset-4 border-[0.5px] border-white/5 -rotate-12" />
              
              <motion.div
                style={{ rotate, x: logoParallaxX, y: logoParallaxY }}
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full flex items-center justify-center font-display font-bold text-[180px] leading-none select-none relative z-10"
              >
                EX
              </motion.div>
              
              {/* Background shadow logo */}
              <div className="absolute inset-0 flex items-center justify-center text-white/5 font-display font-bold text-[200px] blur-[2px] italic select-none">
                EX
              </div>

              {/* Theme Glow Element */}
              <div className="absolute w-64 h-64 bg-white/5 blur-[80px] rounded-full pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Marquee Ticker */}
        <div className="absolute bottom-10 left-0 w-full overflow-hidden border-y border-white/5 py-4 bg-void/50">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="flex gap-20 whitespace-nowrap"
          >
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-20 items-center font-mono text-[10px] tracking-[0.5em] text-muted">
                <span>ECOMMERCE</span> <span>·</span>
                <span>WEB</span> <span>·</span>
                <span>LOGO</span> <span>·</span>
                <span>SEO</span> <span>·</span>
                <span>MOTION</span> <span>·</span>
                <span>APP</span> <span>·</span>
                <span>MARKETING</span> <span>·</span>
                <span>COPYWRITING</span> <span>·</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust Strip */}
      <SectionReveal>
        <section className="py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-8 opacity-50">
            {TRUST_BADGES.map(badge => (
              <div key={badge} className="font-mono text-[10px] tracking-widest uppercase">
                ✦ {badge}
              </div>
            ))}
          </div>
        </section>
      </SectionReveal>

      {/* Services Grid */}
      <SectionReveal>
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display font-bold text-6xl md:text-8xl mb-20">
              <span className="text-outline">WHAT WE</span><br />
              <ScrambleText text="BUILD" />
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((s, idx) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group glass p-8 hover:-translate-y-2 transition-transform duration-500 cursor-pointer"
                >
                  <div className="font-mono text-xs text-muted mb-8">{s.id}</div>
                  <h3 className="font-display font-bold text-2xl mb-4 group-hover:text-white transition-colors">{s.name}</h3>
                  <p className="text-muted text-sm leading-relaxed mb-8">{s.desc}</p>
                  <div className="pt-4 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>

      <SectionDivider />

      {/* Stats */}
      <SectionReveal>
        <section className="py-32 px-6 bg-surface">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { v: '5000+', l: 'PROJECTS' },
              { v: '10+', l: 'YEARS' },
              { v: '98%', l: 'SATISFACTION' },
              { v: '24/7', l: 'SUPPORT' }
            ].map(stat => (
              <div key={stat.l}>
                <div className="font-display font-bold text-5xl md:text-7xl mb-4">
                  <Odometer value={stat.v} />
                </div>
                <div className="font-mono text-[10px] tracking-widest text-muted">{stat.l}</div>
              </div>
            ))}
          </div>
        </section>
      </SectionReveal>

      <SectionDivider />

      {/* Portfolio Preview */}
      <SectionReveal>
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto mb-20 text-right">
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter">OUR WORK.</h2>
          </div>
          
          <div className="flex gap-8 overflow-x-auto pb-10 hide-scrollbar scroll-smooth">
            {[1,2,3,4,5,6].map(i => (
              <motion.div
                key={i}
                className="min-w-[300px] md:min-w-[600px] aspect-[16/10] bg-surface-2 border border-white/5 group relative overflow-hidden"
                whileHover={{ scale: 0.98 }}
                transition={{ duration: 0.5, ease: 'circOut' }}
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none z-10">
                  <h3 className="text-black font-display font-bold text-3xl">PROJECT {i}</h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-white/5 font-display font-bold text-9xl">
                  0{i}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </SectionReveal>

      {/* Inverted CTA */}
      <SectionReveal>
        <section className="bg-white text-black py-40 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-bold text-5xl md:text-8xl leading-tight mb-12">
              READY TO BUILD SOMETHING REMARKABLE?
            </h2>
            <Magnetic>
              <button className="px-12 py-6 bg-black text-white font-mono text-xs tracking-widest hover:scale-105 transition-transform duration-300">
                START YOUR PROJECT
              </button>
            </Magnetic>
          </div>
        </section>
      </SectionReveal>

      {/* Testimonials */}
      <SectionReveal>
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex gap-8 overflow-x-auto pb-10 hide-scrollbar">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="min-w-[350px] glass p-10 space-y-6">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-white" />)}
                  </div>
                  <p className="text-lg leading-relaxed italic">
                    "EcomNex transformed our business. Their technical precision and design aesthetic are unmatched in the industry."
                  </p>
                  <div className="pt-6 border-t border-white/10">
                    <div className="font-display font-bold">CLIENT NAME</div>
                    <div className="font-mono text-[10px] text-muted">CEO, BRAND {i + 1}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>
    </div>
  );
};
