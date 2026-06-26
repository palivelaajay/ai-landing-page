import React from 'react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-screen text-center">
      {/* Animated Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent-primary)]/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '0s' }}></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[var(--accent-secondary)]/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-[var(--surface-secondary)]/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-mono text-[var(--dark-primary)] tracking-tight leading-tight animate-fadeUp opacity-0" style={{ animationFillMode: 'forwards' }}>
          Power Your Future <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-secondary)] to-[var(--accent-primary)]">With AI</span>
        </h1>
        
        <p className="mt-8 text-lg md:text-xl text-[var(--dark-secondary)] max-w-2xl mx-auto font-medium opacity-0 animate-fadeUp" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          Automate data processing, enhance decision making, and scale your operations with our premium enterprise-grade artificial intelligence platform.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fadeUp" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-[var(--dark-primary)] text-white font-medium text-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 btn-ripple">
            Start Free Trial
          </button>
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-[var(--dark-primary)] font-medium text-lg border border-gray-200 hover:border-gray-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
            <img src="/assets/SVGs/arrow-trending-up.svg" className="w-5 h-5 opacity-70" alt="icon" />
            View Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
