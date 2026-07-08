/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, MapPin, Leaf, BadgeCheck, ZoomIn, ArrowRight } from 'lucide-react';
import { ActiveTab, ApparelItem } from '../types';
import { APPAREL_CATALOG, IMAGES } from '../data';
import { useState } from 'react';

interface HomeScreenProps {
  onNavigate: (tab: ActiveTab) => void;
  onSelectApparelForCustomization: (item: ApparelItem) => void;
}

export default function HomeScreen({ onNavigate, onSelectApparelForCustomization }: HomeScreenProps) {
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Simple carousel interaction for the 4 catalog categories
  const handlePrev = () => {
    setCarouselIndex((prev) => (prev === 0 ? APPAREL_CATALOG.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCarouselIndex((prev) => (prev === APPAREL_CATALOG.length - 1 ? 0 : prev + 1));
  };

  return (
    <div id="home-screen-root" className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center px-4 md:px-12 max-w-7xl mx-auto py-12 md:py-24">
        {/* Soft decorative radial gradient to mimic design file */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_70%_30%,rgba(255,153,51,0.08)_0%,transparent_60%)]" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full relative z-10 items-center">
          <motion.div 
            className="md:col-span-7 flex flex-col justify-center space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <span className="font-display text-xs md:text-sm uppercase text-brand-teal tracking-widest bg-brand-teal-light/30 px-4 py-1.5 rounded-full inline-block font-semibold">
                Tamil Nadu's Pride
              </span>
              <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight text-brand-charcoal leading-tight">
                Tamil Nadu's Premium <br />
                <span className="text-brand-saffron">Custom Apparel</span>
              </h1>
              <p className="text-lg md:text-xl text-brand-charcoal/70 leading-relaxed max-w-xl">
                Industrial precision meets vibrant local pulse. Delivering high-performance sportswear and professional corporate solutions across Tamil Nadu.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="hero-start-designing-btn"
                onClick={() => onNavigate('create')}
                className="bg-brand-saffron hover:bg-brand-saffron/90 text-brand-saffron-dark font-display font-bold text-sm uppercase px-8 py-4 rounded-xl shadow-lg shadow-brand-saffron/25 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center cursor-pointer"
              >
                Start Designing
              </button>
              <button
                id="hero-view-collections-btn"
                onClick={() => onNavigate('shop')}
                className="border border-brand-teal text-brand-teal hover:bg-brand-teal/5 font-display font-bold text-sm uppercase px-8 py-4 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center cursor-pointer"
              >
                View Collections
              </button>
            </div>
          </motion.div>

          <motion.div 
            className="md:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Soft decorative background layers */}
            <div className="absolute inset-0 bg-brand-surface-low rounded-3xl -rotate-3 scale-95 opacity-50 shadow-md" />
            <div className="absolute inset-0 bg-brand-teal-light/20 rounded-3xl rotate-2 scale-98 opacity-50" />
            
            <div className="relative aspect-[4/5] bg-white rounded-3xl overflow-hidden shadow-2xl border border-brand-outline-variant/30 group">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src={IMAGES.heroMockup} 
                alt="Premium white blank t-shirt displayed on a minimalist wooden mannequin"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg">
                <p className="font-display text-xs text-brand-saffron uppercase font-bold tracking-wider">Featured Series</p>
                <p className="font-display text-xl font-bold text-brand-charcoal">Pro-Fit Sportswear Series</p>
                <div 
                  className="flex items-center gap-1.5 text-xs text-brand-teal font-semibold mt-2 cursor-pointer group-hover:underline"
                  onClick={() => {
                    const item = APPAREL_CATALOG.find(i => i.id === 'sportswear');
                    if (item) onSelectApparelForCustomization(item);
                  }}
                >
                  Configure sportswear style <ArrowRight size={14} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Business Solutions Section */}
      <section className="py-24 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-teal bg-brand-teal-light/40 px-3 py-1 rounded-md">
              B2B & Teams
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-brand-charcoal tracking-tight">
              Business Solutions
            </h2>
            <p className="text-lg text-brand-charcoal/60 leading-relaxed">
              From the tournament field to the corporate boardroom, we provide specialized custom apparel designed for endurance and brand unity.
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={handlePrev}
              className="p-3 border border-brand-outline-variant rounded-full text-brand-charcoal/70 hover:border-brand-saffron hover:bg-brand-saffron/10 transition-colors cursor-pointer"
              aria-label="Previous service"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNext}
              className="p-3 border border-brand-outline-variant rounded-full text-brand-charcoal/70 hover:border-brand-saffron hover:bg-brand-saffron/10 transition-colors cursor-pointer"
              aria-label="Next service"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Dynamic Interactive Cards with Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {APPAREL_CATALOG.map((item, index) => {
            const isHighlighted = index === carouselIndex;
            return (
              <motion.div
                key={item.id}
                onClick={() => onSelectApparelForCustomization(item)}
                className={`group bg-white border rounded-3xl p-3 transition-all duration-500 cursor-pointer hover:shadow-xl hover:-translate-y-1.5 ${
                  isHighlighted 
                    ? 'border-brand-saffron shadow-lg shadow-brand-saffron/10 bg-brand-surface-low/30' 
                    : 'border-brand-outline-variant/40'
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="aspect-square rounded-2xl overflow-hidden bg-brand-surface-low mb-6 relative">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={item.image} 
                    alt={item.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm py-1.5 px-3 rounded-full text-xs font-semibold text-brand-teal shadow-sm border border-brand-outline-variant/20">
                    Est. ₹{item.price}/pc
                  </div>
                </div>
                <div className="px-3 pb-4 space-y-2">
                  <h3 className="font-display text-xl font-bold text-brand-charcoal group-hover:text-brand-saffron transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-brand-charcoal/60 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="pt-2 flex justify-between items-center">
                    <span className="font-display text-xs uppercase text-brand-teal font-bold tracking-wider">
                      {item.category}
                    </span>
                    <span className="text-xs text-brand-saffron font-bold group-hover:underline flex items-center gap-0.5">
                      Customize Style &rarr;
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-brand-surface-low py-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Grid of high fidelity local production images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-brand-outline-variant/20">
                <img 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  src={IMAGES.artisanHands} 
                  alt="Artisan hands in Tamil Nadu workshop"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden shadow-md border border-brand-outline-variant/20 bg-white">
                <img 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  src={IMAGES.ecoInks} 
                  alt="Eco-friendly water-based inks"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-md border border-brand-outline-variant/20 bg-white">
                <img 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  src={IMAGES.closeUpPrint} 
                  alt="High resolution textile print"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-brand-outline-variant/20">
                <img 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  src={IMAGES.cottonField} 
                  alt="Tamil Nadu cotton crop field"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Description list matching exact copywriting */}
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="font-display text-xs uppercase text-brand-saffron tracking-widest font-bold block">
                Our Commitment
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-tight">
                Precision Meets <br />Conscience
              </h2>
              <p className="text-lg text-brand-charcoal/70 leading-relaxed max-w-xl">
                We believe in apparel printing that respects both the wearer and the land. Every single garment is a testament to our roots in Tamil Nadu and our drive for industrial perfection.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full bg-brand-teal-light flex items-center justify-center shrink-0 text-brand-teal shadow-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-lg font-bold text-brand-charcoal">
                    100% Local Production
                  </h4>
                  <p className="text-brand-charcoal/70 text-sm leading-relaxed">
                    From spinning the premium cotton yarn to the final soft-hand print, our entire supply chain is based within the borders of Tamil Nadu, actively supporting local weaver families and modern printing technicians.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full bg-brand-teal-light flex items-center justify-center shrink-0 text-brand-teal shadow-sm">
                  <Leaf className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-lg font-bold text-brand-charcoal">
                    Eco-Friendly Inks
                  </h4>
                  <p className="text-brand-charcoal/70 text-sm leading-relaxed">
                    We exclusively use certified water-based Oeko-Tex printing inks. They are safe for sensitive skin, highly durable through heavy washes, and completely gentle on our local water-shed systems.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full bg-brand-teal-light flex items-center justify-center shrink-0 text-brand-teal shadow-sm">
                  <BadgeCheck className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-lg font-bold text-brand-charcoal">
                    Precision Quality Control
                  </h4>
                  <p className="text-brand-charcoal/70 text-sm leading-relaxed">
                    No shortcuts. Every single finished custom shirt undergoes a rigorous 5-point inspection before it leaves our Tirupur facility, guaranteeing flawless seams, printing accuracy, and fabric density.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Fabric Previewer Section with Interactive Zoom Effect */}
      <section className="py-24 px-4 md:px-12 max-w-7xl mx-auto text-center space-y-12">
        <div className="space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal-light/40 px-3 py-1 rounded-md">
            Textile Quality
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-charcoal tracking-tight">
            The SACK APPARELS Difference
          </h2>
          <p className="text-sm text-brand-charcoal/60">
            Hover or tap on our cotton matrix to feel the micro-weave density of our raw materials.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden border border-brand-outline-variant/30 bg-white group h-96 shadow-xl">
          <img 
            className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-130 group-active:scale-140" 
            src={IMAGES.fabricTexture} 
            alt="Extreme macro high-resolution cotton fabric previewer"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/15 flex items-center justify-center transition-all duration-300 group-hover:bg-black/5">
            <div className="bg-white/95 backdrop-blur-md px-6 py-3.5 rounded-full border border-white/50 shadow-lg flex items-center gap-2 transform group-hover:scale-105 transition-transform">
              <ZoomIn className="text-brand-saffron animate-pulse" size={18} />
              <span className="font-display text-xs text-brand-saffron font-extrabold tracking-widest uppercase">
                100% Combed Cotton Pique
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-brand-teal text-white relative overflow-hidden">
        {/* Abstract decorative graphic */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-brand-teal-dark/30 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-brand-saffron/10 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center px-4 space-y-8 relative z-10">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Ready to bring your brand to life?
          </h2>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-xl mx-auto">
            Bulk orders for corporate teams, promotional events, athletic leagues, or university camps—we make customized premium apparel design effortless.
          </p>
          <div className="pt-4">
            <button
              id="cta-start-project-btn"
              onClick={() => onNavigate('create')}
              className="bg-white hover:bg-brand-teal-light text-brand-teal font-display font-bold text-sm uppercase px-12 py-5 rounded-xl shadow-xl hover:shadow-brand-saffron/10 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
