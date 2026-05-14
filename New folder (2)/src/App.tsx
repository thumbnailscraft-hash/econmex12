import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { CustomCursor } from './components/Cursor';
import { Loader } from './components/Loader';
import { SmoothScrollWrapper } from './components/SmoothScroll';
import { Particles } from './components/Particles';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Packages } from './pages/Packages';
import { Contact } from './pages/Contact';

function AppContent() {
  const [loading, setLoading] = React.useState(true);
  const location = useLocation();

  return (
    <div className="relative min-h-screen">
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="grain-overlay grain-animation" />
      <CustomCursor />
      <Particles />

      {!loading && (
        <>
          <Navbar />
          <SmoothScrollWrapper>
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="pt-24 min-h-screen">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/packages" element={<Packages />} />
                    <Route path="/contact" element={<Contact />} />
                  </Routes>
                  <Footer />
                </div>
              </motion.div>
            </AnimatePresence>
          </SmoothScrollWrapper>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
