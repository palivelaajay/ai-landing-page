import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Logo placeholder - using an SVG from assets if needed, or text */}
          <div className="w-8 h-8 rounded-md bg-[var(--accent-primary)] flex items-center justify-center font-bold text-white shadow-lg">AI</div>
          <span className="font-mono font-bold text-xl tracking-tight text-[var(--dark-primary)]">NextGen</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--dark-primary)]">
          <a href="#features" className="hover:text-[var(--accent-secondary)] transition-colors">Features</a>
          <a href="#workflow" className="hover:text-[var(--accent-secondary)] transition-colors">Workflow</a>
          <a href="#pricing" className="hover:text-[var(--accent-secondary)] transition-colors">Pricing</a>
          <button className="px-5 py-2.5 rounded-full bg-[var(--dark-primary)] text-white hover:bg-[var(--dark-secondary)] transition-colors shadow-md btn-ripple">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
