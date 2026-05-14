import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Magnetic } from '../components/Magnetic';

const PACKAGES_DATA = {
  LOGO: [
    { name: 'Basic', price: '£35', features: ['Concept Design', '2 Revisions', 'High Res Files'] },
    { name: 'Startup', price: '£65', features: ['3 Concepts', 'Unlimited Revisions', 'Vector Files', 'Brand Guide'] },
    { name: 'Professional', price: '£99.99', features: ['5 Concepts', 'Full Copyright', 'Stationery Design', 'Social Kit'] },
    { name: 'Business', price: '£149.99', features: ['Premium Concepts', 'Animation Included', 'Full Brand Strategy'] }
  ],
  WEB: [
    { name: 'Startup', price: '£299', features: ['3 Pages', 'Responsive Design', 'Basic SEO', 'Contact Form'] },
    { name: 'Professional', price: '£544', features: ['8 Pages', 'Custom UI/UX', 'SEO Optimized', 'Speed Pro'] },
    { name: 'Identity', price: '£924', features: ['Unlimited Pages', 'Motion Graphics', 'Market Strategy'] },
    { name: 'Elite', price: '£1,324', features: ['Full Custom Architecture', 'Advanced Animation', 'Premium Support'] },
    { name: 'Business', price: '£1,824', features: ['Enterprise Grade', 'Infinite Scalability', 'Dedicated Dev'] }
  ],
  ECOMMERCE: [
    { name: 'Starter Store', price: '£499', features: ['Shopify/WC Setup', '20 Products', 'Payment Gateway'] },
    { name: 'Growth Store', price: '£999', features: ['Inventory Sync', 'Custom Theme', 'Marketing Tools'] },
    { name: 'Enterprise Store', price: '£2499', features: ['Headless Architecture', 'Global Scale', 'Bespoke CRM'] },
    { name: 'Custom Portal', price: '£4999', features: ['Full Marketplace', 'API Integration', 'Custom Security'] }
  ],
  SEO: [
    { name: 'Starter', price: '£199/mo', features: ['Keyword Research', 'On-Page SEO', 'Monthly Report'] },
    { name: 'Growth', price: '£399/mo', features: ['Backlink Strategy', 'Technical Audit', 'Competitor Analysis'] },
    { name: 'Domination', price: '£899/mo', features: ['Market Dominance', 'Aggressive Strategy', '24/7 Monitoring'] }
  ],
  MARKETING: [
    { name: 'Starter', price: '£249/mo', features: ['Social Strategy', 'Content Plan', 'Basic Ads'] },
    { name: 'Professional', price: '£599/mo', features: ['PPC Management', 'Email Funnels', 'CRO Tools'] },
    { name: 'Agency', price: '£1299/mo', features: ['Full Growth Office', 'Creative Direction", "Ad Production'] }
  ]
};

export const Packages = () => {
  const [activeTab, setActiveTab] = useState<keyof typeof PACKAGES_DATA>('LOGO');

  return (
    <div className="px-6 pb-40">
      <section className="py-20 max-w-7xl mx-auto">
        <h1 className="font-display font-bold text-6xl md:text-9xl tracking-tighter leading-none mb-20">
          TRANSPARENT PRICING.<br />
          <span className="text-outline">ZERO SURPRISES.</span>
        </h1>

        {/* Tabs */}
        <div className="bg-surface-2 border border-white/10 p-2 mb-20 flex overflow-x-auto hide-scrollbar">
          {Object.keys(PACKAGES_DATA).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex-1 px-8 py-4 font-mono text-xs tracking-widest transition-all ${
                activeTab === tab ? 'bg-white text-black' : 'text-muted hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="wait">
            {PACKAGES_DATA[activeTab].map((pkg, idx) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-10 flex flex-col group hover:-translate-y-2 transition-transform duration-500"
              >
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 w-fit mb-8">
                  <span className="font-mono text-[10px] tracking-widest">{pkg.name.toUpperCase()}</span>
                </div>
                <div className="font-display font-bold text-5xl mb-10">{pkg.price}</div>
                <ul className="space-y-4 mb-auto pb-10">
                  {pkg.features.map(f => (
                    <li key={f} className="text-muted text-sm flex gap-2">
                       <span className="text-white">✦</span> {f}
                    </li>
                  ))}
                </ul>
                <Magnetic>
                  <button className="w-full py-4 bg-white text-black font-mono text-[10px] tracking-widest hover:scale-105 transition-transform">
                    START PROJECT
                  </button>
                </Magnetic>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-20 flex flex-col md:flex-row justify-center gap-12 font-mono text-[10px] tracking-[0.3em] uppercase opacity-40">
           <div>PHONE: +44 20 7946 0000</div>
           <div>LIVE CHAT: AVAILABLE 24/7</div>
        </div>
      </section>
    </div>
  );
};
