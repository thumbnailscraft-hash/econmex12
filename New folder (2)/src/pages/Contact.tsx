import { motion } from 'motion/react';
import { Magnetic } from '../components/Magnetic';
import { ScrambleText } from '../components/Scramble';

export const Contact = () => {
  return (
    <div className="px-6 pb-20">
      <section className="py-20 max-w-7xl mx-auto">
        <h1 className="font-display font-bold text-6xl md:text-9xl tracking-tighter leading-none mb-32">
          <span className="text-outline">LET'S BUILD</span><br />
          <ScrambleText text="SOMETHING GREAT." />
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          {/* Form */}
          <div className="space-y-12">
            {[
              { label: 'NAME', type: 'text' },
              { label: 'EMAIL', type: 'email' },
              { label: 'PHONE', type: 'tel' },
              { label: 'SERVICE', type: 'select', options: ['Ecommerce', 'Web Dev', 'Logo', 'SEO', 'Branding'] },
              { label: 'PROJECT BRIEF', type: 'textarea' },
            ].map(f => (
              <div key={f.label} className="relative group">
                <label className="font-mono text-[10px] tracking-widest text-muted block mb-4 group-focus-within:text-white transition-colors">
                  {f.label}
                </label>
                {f.type === 'select' ? (
                  <select className="w-full bg-transparent border-b border-white/10 py-4 font-display text-xl focus:outline-none focus:border-white transition-colors appearance-none">
                    {f.options?.map(o => <option key={o} value={o} className="bg-void">{o}</option>)}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-4 font-display text-xl focus:outline-none focus:border-white transition-colors resize-none" />
                ) : (
                  <input type={f.type} className="w-full bg-transparent border-b border-white/10 py-4 font-display text-xl focus:outline-none focus:border-white transition-colors" />
                )
                  }
              </div>
            ))}
            
            <Magnetic>
              <button className="w-full py-6 bg-white text-black font-display font-bold text-xl tracking-tighter hover:scale-[1.02] transition-transform">
                SEND MESSAGE
              </button>
            </Magnetic>
          </div>

          {/* Info Side */}
          <div className="space-y-12">
            <div className="glass p-12 space-y-12">
              <div>
                <div className="font-mono text-[10px] tracking-widest text-muted mb-4 uppercase">Address</div>
                <div className="font-display font-bold text-2xl">
                  124 City Road, EC1V 2NX<br />
                  London, United Kingdom
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-widest text-muted mb-4 uppercase">Email</div>
                <div className="font-display font-bold text-2xl">hello@ecomnex.com</div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-widest text-muted mb-4 uppercase">Phone</div>
                <div className="font-display font-bold text-2xl">+44 20 3840 5671</div>
              </div>
            </div>

            {/* Dark Map Mock */}
            <div className="w-full h-80 bg-surface-2 border border-white/10 relative overflow-hidden group">
               <div className="absolute inset-0 opacity-50 grayscale invert brightness-50 contrast-150 transition-all duration-1000 group-hover:scale-110">
                 {/* This would be an iframe normally, but here we mock it with style */}
                 <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" />
               </div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-12 h-12 bg-white text-black flex items-center justify-center font-display font-bold">EX</div>
               </div>
            </div>

            <div className="flex gap-8">
              {['Instagram', 'LinkedIn', 'Twitter', 'Behance'].map(s => (
                <a key={s} href="#" className="font-mono text-[10px] tracking-widest text-muted hover:text-white transition-colors uppercase">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
