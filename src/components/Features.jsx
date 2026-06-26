import React, { useState, useEffect } from 'react';

const features = [
  {
    title: "Predictive Analytics",
    description: "Forecast trends with 99% accuracy using historical data patterns.",
    icon: "arrow-trending-up.svg",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1"
  },
  {
    title: "Automated Reporting",
    description: "Generate comprehensive reports instantly.",
    icon: "chart-pie.svg",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1"
  },
  {
    title: "Seamless Integration",
    description: "Connects with 100+ tools out of the box.",
    icon: "link-solid.svg",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-2"
  },
  {
    title: "Advanced Search",
    description: "Semantic search across all your enterprise data.",
    icon: "search.svg",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1"
  }
];

const Features = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-[var(--dark-primary)]">Enterprise Features</h2>
          <p className="mt-4 text-lg text-[var(--dark-secondary)] max-w-2xl">Everything you need to automate your data infrastructure at scale.</p>
        </div>

        {isMobile ? (
          /* Mobile Accordion View */
          <div className="flex flex-col gap-4">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={`border rounded-xl overflow-hidden transition-all duration-300 ${activeIndex === index ? 'border-[var(--accent-primary)] shadow-md' : 'border-gray-200'}`}
              >
                <button 
                  className="w-full flex items-center justify-between p-5 bg-white text-left"
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${activeIndex === index ? 'bg-[var(--accent-primary)]' : 'bg-[var(--surface-secondary)]'}`}>
                      <img src={`/assets/SVGs/${feature.icon}`} alt="" className="w-5 h-5 opacity-80" />
                    </div>
                    <span className="font-bold font-mono text-lg text-[var(--dark-primary)]">{feature.title}</span>
                  </div>
                  <img src="/assets/SVGs/chevron-down.svg" alt="toggle" className={`w-5 h-5 transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`} />
                </button>
                <div 
                  className={`px-5 transition-all duration-300 ease-in-out overflow-hidden ${activeIndex === index ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-[var(--dark-secondary)] pl-14">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Desktop Bento Grid View */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[200px]">
            {features.map((feature, index) => (
              <div 
                key={index}
                onMouseEnter={() => setActiveIndex(index)}
                className={`relative overflow-hidden rounded-3xl p-8 transition-all duration-300 card-hover cursor-pointer border ${feature.colSpan} ${feature.rowSpan} ${activeIndex === index ? 'border-[var(--accent-primary)] shadow-lg bg-[var(--surface-secondary)]/30' : 'border-gray-200 bg-white'}`}
              >
                <div className={`w-12 h-12 rounded-full mb-6 flex items-center justify-center transition-colors ${activeIndex === index ? 'bg-[var(--accent-primary)]' : 'bg-[var(--surface-secondary)]'}`}>
                  <img src={`/assets/SVGs/${feature.icon}`} alt="" className="w-6 h-6 opacity-80" />
                </div>
                <h3 className="text-2xl font-bold font-mono text-[var(--dark-primary)] mb-2">{feature.title}</h3>
                <p className={`text-[var(--dark-secondary)] transition-opacity duration-300 ${activeIndex === index ? 'opacity-100' : 'opacity-70'}`}>{feature.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Features;
