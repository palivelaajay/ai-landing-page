import React from 'react';

const CTA = () => {
  return (
    <section className="py-32 bg-[var(--bg-primary)] relative overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Dynamic background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[var(--accent-primary)]/10 to-[var(--accent-secondary)]/10 rounded-full filter blur-[100px] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold font-mono text-[var(--dark-primary)] tracking-tight mb-8">
          Ready to automate your future?
        </h2>
        <p className="text-xl text-[var(--dark-secondary)] mb-12 max-w-2xl mx-auto">
          Join thousands of forward-thinking companies building the next generation of data-driven products.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-10 py-5 rounded-full bg-[var(--dark-primary)] text-white font-bold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 btn-ripple">
            Start Building for Free
          </button>
          <p className="text-sm text-[var(--dark-secondary)] sm:ml-4 mt-4 sm:mt-0">
            No credit card required. <br className="hidden sm:block"/> 14-day free trial.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
