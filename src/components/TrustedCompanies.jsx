import React from 'react';

const TrustedCompanies = () => {
  // Using some placeholder names for the marquee
  const companies = ['Vercel', 'Linear', 'Acme Corp', 'GlobalTech', 'Stripe', 'Framer', 'Apple', 'NextGen AI'];

  return (
    <section className="py-12 border-y border-gray-200/60 bg-white/50 backdrop-blur-sm overflow-hidden flex flex-col items-center">
      <p className="text-sm font-semibold text-[var(--dark-secondary)] uppercase tracking-wider mb-8">Trusted by innovative teams worldwide</p>
      
      <div className="relative w-full flex overflow-hidden">
        {/* Gradient fades for the edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10"></div>
        
        {/* Marquee Track */}
        <div className="flex animate-marquee whitespace-nowrap">
          {/* Double the list to create infinite loop effect */}
          {[...companies, ...companies, ...companies].map((company, index) => (
            <div key={index} className="flex items-center justify-center mx-12 text-2xl font-mono font-bold text-gray-400 opacity-60 hover:opacity-100 hover:text-[var(--dark-primary)] transition-all duration-300 cursor-default">
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedCompanies;
