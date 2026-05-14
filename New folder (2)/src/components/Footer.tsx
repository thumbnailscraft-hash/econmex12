import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-void border-t border-border pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 border border-white flex items-center justify-center font-display font-bold text-lg">
              EX
            </div>
            <span className="font-display font-bold tracking-tighter text-xl">ECOMNEX</span>
          </Link>
          <p className="text-muted font-sans text-sm leading-relaxed">
            Power Your Ecommerce. Dominate Your Market. London's premier digital agency for growth-focused brands.
          </p>
          <div className="flex gap-4">
            {['TW', 'IG', 'LI', 'BE'].map(s => (
              <a key={s} href="#" className="font-mono text-[10px] text-muted hover:text-white transition-colors">
                {s}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-mono text-[10px] tracking-widest text-white mb-6 uppercase">Services</h4>
          <ul className="space-y-3">
            {['Ecommerce', 'Web Dev', 'Logo', 'Motion Graphics', 'App Design'].map(s => (
              <li key={s}>
                <Link to="/services" className="text-muted hover:text-white text-xs font-mono transition-colors">
                  {s.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[10px] tracking-widest text-white mb-6 uppercase">Packages</h4>
          <ul className="space-y-3">
            {['Logo Design', 'Web Design', 'Ecommerce', 'SEO', 'Marketing'].map(s => (
              <li key={s}>
                <Link to="/packages" className="text-muted hover:text-white text-xs font-mono transition-colors">
                  {s.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[10px] tracking-widest text-white mb-6 uppercase">Quick Links</h4>
          <ul className="space-y-3">
            {['About', 'Packages', 'Contact', 'Terms', 'Privacy'].map(s => (
              <li key={s}>
                <Link to={s.toLowerCase() === 'contact' ? '/contact' : '#'} className="text-muted hover:text-white text-xs font-mono transition-colors">
                  {s.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-muted font-mono text-[10px] tracking-widest uppercase opacity-40">
        <div>© 2026 ECOMNEX · ALL RIGHTS RESERVED</div>
        <div>REG. NO. 13511342</div>
      </div>
    </footer>
  );
};
