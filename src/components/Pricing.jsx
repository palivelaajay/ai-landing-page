import React, { useEffect, useRef } from 'react';

const pricingMatrix = {
  baseRatesUSD: { starter: 29, pro: 99, enterprise: 299 },
  multipliers: { USD: 1, EUR: 0.92, INR: 83 },
  symbols: { USD: '$', EUR: '€', INR: '₹' },
  annualDiscount: 0.8 // 20% off
};

// Custom event system to broadcast price changes without triggering React re-renders
class PriceController {
  constructor() {
    this.currency = 'USD';
    this.isAnnual = false;
    this.listeners = [];
  }
  
  subscribe(listener) {
    this.listeners.push(listener);
    // Initial call
    listener(this.currency, this.isAnnual);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }
  
  updateCurrency(newCurrency) {
    this.currency = newCurrency;
    this.notify();
  }
  
  updateBilling(annual) {
    this.isAnnual = annual;
    this.notify();
  }
  
  notify() {
    this.listeners.forEach(listener => listener(this.currency, this.isAnnual));
  }
}

const priceCtrl = new PriceController();

// Highly isolated component that only updates the internal DOM node
const PriceNode = ({ tierKey }) => {
  const nodeRef = useRef(null);

  useEffect(() => {
    return priceCtrl.subscribe((currency, isAnnual) => {
      if (!nodeRef.current) return;
      
      const base = pricingMatrix.baseRatesUSD[tierKey];
      const converted = base * pricingMatrix.multipliers[currency];
      const finalPrice = isAnnual ? converted * pricingMatrix.annualDiscount : converted;
      
      const symbol = pricingMatrix.symbols[currency];
      // Animate price change slightly
      nodeRef.current.style.opacity = '0';
      setTimeout(() => {
        if (nodeRef.current) {
          nodeRef.current.innerText = `${symbol}${finalPrice.toFixed(0)}`;
          nodeRef.current.style.opacity = '1';
        }
      }, 150);
    });
  }, [tierKey]);

  return <span ref={nodeRef} className="transition-opacity duration-150 inline-block"></span>;
};

const Pricing = () => {
  const handleCurrencyChange = (e) => {
    priceCtrl.updateCurrency(e.target.value);
  };

  const handleBillingToggle = (isAnnual) => {
    priceCtrl.updateBilling(isAnnual);
    
    // Update toggle UI directly without React state to avoid re-renders
    document.getElementById('monthly-btn').className = `px-4 py-2 rounded-full text-sm font-medium transition-colors ${!isAnnual ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black'}`;
    document.getElementById('annual-btn').className = `px-4 py-2 rounded-full text-sm font-medium transition-colors ${isAnnual ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black'}`;
  };

  const tiers = [
    { key: 'starter', name: 'Starter', description: 'Perfect for small teams and startups.', features: ['100k API Requests', 'Basic Analytics', 'Community Support'] },
    { key: 'pro', name: 'Professional', description: 'For scaling companies with advanced needs.', features: ['1M API Requests', 'Advanced Models', 'Priority Support', 'Custom Integrations'] },
    { key: 'enterprise', name: 'Enterprise', description: 'Custom solutions for global organizations.', features: ['Unlimited Requests', 'Dedicated Infrastructure', '24/7 Phone Support', 'SLA Guarantee'] }
  ];

  return (
    <section id="pricing" className="py-24 bg-[var(--surface-secondary)]/20 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-[var(--dark-primary)]">Simple, transparent pricing</h2>
          <p className="mt-4 text-lg text-[var(--dark-secondary)] mb-8">Scale your AI operations without the cost surprises.</p>
          
          {/* Controls - Native DOM Events to avoid re-renders */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="bg-gray-100 p-1 rounded-full inline-flex">
              <button id="monthly-btn" onClick={() => handleBillingToggle(false)} className="px-4 py-2 rounded-full text-sm font-medium bg-white shadow-sm text-black transition-colors">Monthly</button>
              <button id="annual-btn" onClick={() => handleBillingToggle(true)} className="px-4 py-2 rounded-full text-sm font-medium text-gray-500 hover:text-black transition-colors">Annually <span className="text-[var(--accent-secondary)] ml-1">-20%</span></button>
            </div>
            
            <div className="relative">
              <select onChange={handleCurrencyChange} className="appearance-none bg-white border border-gray-200 text-[var(--dark-primary)] py-2 pl-4 pr-10 rounded-full focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] font-medium text-sm shadow-sm cursor-pointer">
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="INR">INR (₹)</option>
              </select>
              <img src="/assets/SVGs/chevron-down.svg" className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50 pointer-events-none" alt="" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div key={tier.key} className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm card-hover relative flex flex-col">
              {tier.key === 'pro' && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--accent-primary)] text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-md">Most Popular</div>}
              
              <h3 className="text-xl font-bold font-mono text-[var(--dark-primary)]">{tier.name}</h3>
              <p className="text-sm text-[var(--dark-secondary)] mt-2 h-10">{tier.description}</p>
              
              <div className="my-6">
                <span className="text-5xl font-extrabold font-mono text-[var(--dark-primary)]">
                  <PriceNode tierKey={tier.key} />
                </span>
                <span className="text-[var(--dark-secondary)] ml-2">/mo</span>
              </div>
              
              <button className={`w-full py-3 rounded-full font-medium mb-8 transition-colors btn-ripple ${tier.key === 'pro' ? 'bg-[var(--dark-primary)] text-white hover:bg-[var(--dark-secondary)]' : 'bg-[var(--surface-secondary)] text-[var(--dark-primary)] hover:bg-gray-200'}`}>
                Choose {tier.name}
              </button>
              
              <div className="flex-1">
                <p className="text-sm font-semibold uppercase tracking-wider text-[var(--dark-primary)] mb-4">Includes:</p>
                <ul className="space-y-3">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-[var(--dark-secondary)]">
                      <div className="w-5 h-5 rounded-full bg-[var(--surface-secondary)] flex items-center justify-center shrink-0">
                        <img src="/assets/SVGs/arrow-path.svg" alt="" className="w-3 h-3 text-[var(--dark-primary)] opacity-70" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
