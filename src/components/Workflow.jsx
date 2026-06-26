import React from 'react';

const Workflow = () => {
  const steps = [
    {
      title: "Data Ingestion",
      description: "Connect your databases, APIs, and raw data streams securely.",
      icon: "link.svg"
    },
    {
      title: "AI Processing",
      description: "Our proprietary models clean, structure, and analyze the data.",
      icon: "cog-8-tooth.svg"
    },
    {
      title: "Actionable Insights",
      description: "Get real-time dashboards and automated decision logic.",
      icon: "chart-pie.svg"
    }
  ];

  return (
    <section id="workflow" className="py-24 bg-[var(--bg-primary)] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-[var(--dark-primary)]">Intelligent Workflow</h2>
          <p className="mt-4 text-lg text-[var(--dark-secondary)]">A seamless pipeline from raw data to business value.</p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Animated Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--bg-primary)] via-[var(--accent-primary)] to-[var(--bg-primary)] opacity-30 transform -translate-y-1/2 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 p-8 rounded-2xl bg-white border border-gray-100 card-hover group">
              {/* Soft glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-[var(--accent-primary)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              
              <div className="w-14 h-14 rounded-full bg-[var(--surface-secondary)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <img src={`/assets/SVGs/${step.icon}`} alt={step.title} className="w-6 h-6 text-[var(--dark-primary)] opacity-80" />
              </div>
              <h3 className="text-xl font-bold font-mono text-[var(--dark-primary)] mb-3">{step.title}</h3>
              <p className="text-[var(--dark-secondary)] leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
