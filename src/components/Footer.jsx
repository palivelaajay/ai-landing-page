import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-md bg-[var(--accent-primary)] flex items-center justify-center font-bold text-white shadow-sm">AI</div>
              <span className="font-mono font-bold text-xl tracking-tight text-[var(--dark-primary)]">NextGen</span>
            </div>
            <p className="text-[var(--dark-secondary)] text-sm leading-relaxed">
              Premium AI solutions for modern teams. Built with precision and speed.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold font-mono text-[var(--dark-primary)] mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-[var(--dark-secondary)]">
              <li><a href="#" className="hover:text-[var(--accent-secondary)] transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-[var(--accent-secondary)] transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-[var(--accent-secondary)] transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-[var(--accent-secondary)] transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold font-mono text-[var(--dark-primary)] mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-[var(--dark-secondary)]">
              <li><a href="#" className="hover:text-[var(--accent-secondary)] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[var(--accent-secondary)] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[var(--accent-secondary)] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[var(--accent-secondary)] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold font-mono text-[var(--dark-primary)] mb-6">Subscribe</h4>
            <p className="text-sm text-[var(--dark-secondary)] mb-4">Get the latest news and articles to your inbox every month.</p>
            <div className="flex">
              <input type="email" placeholder="Your email" className="bg-[var(--bg-primary)] text-[var(--dark-primary)] px-4 py-2 rounded-l-md w-full focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)] text-sm" />
              <button className="bg-[var(--dark-primary)] text-white px-4 py-2 rounded-r-md text-sm font-medium hover:bg-[var(--dark-secondary)] transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">© 2026 NextGen AI Platform. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-[var(--dark-primary)] transition-colors">
              <img src="/assets/SVGs/link.svg" className="w-5 h-5 opacity-60 hover:opacity-100" alt="social" />
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--dark-primary)] transition-colors">
              <img src="/assets/SVGs/arrow-path.svg" className="w-5 h-5 opacity-60 hover:opacity-100" alt="social" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
