import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "This platform completely revolutionized how we process big data. The predictive models are incredibly accurate.",
      author: "Sarah Jenkins",
      role: "CTO, TechFlow",
      image: "A051.png" // using placeholder images
    },
    {
      quote: "We replaced three different tools with NextGen AI. It’s faster, cleaner, and the ROI was visible in exactly two weeks.",
      author: "Michael Chang",
      role: "Head of Data, Acme Corp",
      image: "A23051.png"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-[var(--dark-primary)] text-white">
      {/* Decorative blobs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[var(--accent-primary)]/20 rounded-full mix-blend-screen filter blur-3xl opacity-50"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[var(--accent-secondary)]/20 rounded-full mix-blend-screen filter blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-mono">Don't just take our word for it</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((item, index) => (
            <div key={index} className="glass-dark rounded-3xl p-10 card-hover flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src="/assets/SVGs/arrow-trending-up.svg" className="w-5 h-5 filter invert opacity-80" alt="star" /> // using available SVGs as placeholders for stars
                  ))}
                </div>
                <p className="text-xl md:text-2xl leading-relaxed font-medium">"{item.quote}"</p>
              </div>
              
              <div className="mt-10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center text-xl font-bold font-mono">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold font-mono">{item.author}</h4>
                  <p className="text-sm opacity-70">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
