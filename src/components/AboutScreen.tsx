/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Mail, Phone, MapPin, CheckCircle, ExternalLink } from 'lucide-react';
import { IMAGES, CUSTOMIZER_COLORS } from '../data';
import React, { useState } from 'react';
import { OrderInquiry } from '../types';

interface AboutScreenProps {
  onAddInquiryToHistory: (inquiry: OrderInquiry) => void;
}

export default function AboutScreen({ onAddInquiryToHistory }: AboutScreenProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all the fields before sending.');
      return;
    }

    if (!formData.email.includes('@')) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    // Capture contact submission as a B2B inquiry to local history
    const newInquiry: OrderInquiry = {
      id: `inq-${Date.now()}`,
      apparelName: 'Custom B2B Contact Request',
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
      quantity: 100, // standard B2B MOQ estimate
      totalEstimate: 45000,
      status: 'Pending Review',
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    onAddInquiryToHistory(newInquiry);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    // Reset success banner after 6 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };

  return (
    <div id="about-screen-root" className="w-full">
      {/* Hero Header Section */}
      <section className="px-4 md:px-12 max-w-7xl mx-auto py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="font-display text-xs uppercase tracking-widest text-brand-teal bg-brand-teal-light/40 px-3.5 py-1.5 rounded-full inline-block font-bold">
              Our Story & Contact
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight text-brand-charcoal leading-tight">
              Local heart, <br />
              <span className="text-brand-saffron">precision craft.</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-charcoal/70 leading-relaxed max-w-lg">
              We bridge the gap between traditional Tamil Nadu textile heritage and modern industrial garment technology to empower creative customizers worldwide.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="aspect-square bg-brand-surface-low rounded-3xl overflow-hidden shadow-lg border border-brand-outline-variant/30"
          >
            <img 
              className="w-full h-full object-cover" 
              src={IMAGES.storyFabric} 
              alt="High-quality woven fabric texture in bright minimalist studio"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Our Tamil Nadu Roots Story Section */}
      <section className="bg-brand-surface-low py-20 md:py-32 overflow-hidden">
        <div className="px-4 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-5 space-y-8">
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-brand-charcoal tracking-tight">
                Our Tamil Nadu Roots
              </h2>
              <div className="space-y-6 text-base md:text-lg text-brand-charcoal/70 leading-relaxed font-sans">
                <p>
                  Founded in the industrial heart of Tirupur, Sack Apparels began with a simple observation: the world’s best cotton was growing right in our backyard, yet the craft of custom premium apparel felt distant, automated, and impersonal.
                </p>
                <p>
                  We set out to change that. By combining the legendary softness of South Indian long-staple cotton with cutting-edge sustainable dyeing techniques, we’ve created a local sanctuary for high-end customization.
                </p>
                <p>
                  Every garment that leaves our facility carries the legacy of local weavers and the absolute precision of modern precision engineering. We don't just print on fabrics; we honor the materials.
                </p>
              </div>
            </div>

            {/* Twin Portrait Images */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-4 pt-6">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-md transform translate-y-8 md:translate-y-12 border border-brand-outline-variant/20">
                <img 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  src={IMAGES.tirupurWorkshop} 
                  alt="Textile workshop in Tirupur, Tamil Nadu"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-md border border-brand-outline-variant/20">
                <img 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  src={IMAGES.screenPrinting} 
                  alt="Saffron silk screen printing on charcoal grey t-shirt"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Contact & Headquarters Section */}
      <section className="py-20 md:py-32 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Form Container */}
          <div className="space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-brand-outline-variant/20 shadow-sm relative">
            <div className="space-y-2">
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-brand-charcoal">
                Get in touch
              </h2>
              <p className="text-sm text-brand-charcoal/60">
                Planning a bulk corporate uniform or a sports club launch? Drop us a line.
              </p>
            </div>

            {isSubmitted && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-brand-teal-light/50 border border-brand-teal text-brand-teal-dark p-4 rounded-xl flex items-start gap-3"
              >
                <CheckCircle className="shrink-0 mt-0.5 text-brand-teal" size={18} />
                <div className="text-sm">
                  <p className="font-bold">Message Sent Successfully!</p>
                  <p className="text-xs text-brand-charcoal/70">
                    We have recorded your inquiry. You can review your submission and status inside your <b>Profile History</b> tab anytime!
                  </p>
                </div>
              </motion.div>
            )}

            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl text-sm font-semibold">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="group relative">
                <label className="font-display text-[11px] font-extrabold uppercase tracking-widest text-brand-charcoal/60 group-focus-within:text-brand-teal transition-colors mb-1 block">
                  Name
                </label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full bg-transparent border-b border-brand-outline-variant/60 focus:border-brand-teal focus:ring-0 px-0 py-3 transition-colors placeholder:text-brand-charcoal/30 font-sans text-base text-brand-charcoal"
                />
              </div>

              <div className="group relative">
                <label className="font-display text-[11px] font-extrabold uppercase tracking-widest text-brand-charcoal/60 group-focus-within:text-brand-teal transition-colors mb-1 block">
                  Email
                </label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@sackapparels.com"
                  className="w-full bg-transparent border-b border-brand-outline-variant/60 focus:border-brand-teal focus:ring-0 px-0 py-3 transition-colors placeholder:text-brand-charcoal/30 font-sans text-base text-brand-charcoal"
                />
              </div>

              <div className="group relative">
                <label className="font-display text-[11px] font-extrabold uppercase tracking-widest text-brand-charcoal/60 group-focus-within:text-brand-teal transition-colors mb-1 block">
                  Message
                </label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your custom apparel or print requirements"
                  className="w-full bg-transparent border-b border-brand-outline-variant/60 focus:border-brand-teal focus:ring-0 px-0 py-3 transition-colors placeholder:text-brand-charcoal/30 font-sans text-base text-brand-charcoal resize-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full md:w-auto bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold text-xs uppercase tracking-widest px-10 py-4.5 rounded-full shadow-lg shadow-brand-teal/20 active:scale-98 transition-all cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Locations & Contact Info column */}
          <div className="space-y-12 flex flex-col justify-between">
            <div className="space-y-6">
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-brand-charcoal">
                Headquarters
              </h2>
              
              <div className="p-8 bg-white border border-brand-outline-variant/30 rounded-3xl shadow-sm space-y-4 hover:border-brand-saffron transition-all">
                <div className="flex items-center gap-2.5">
                  <MapPin className="text-brand-teal" size={20} />
                  <span className="font-display text-xs uppercase font-extrabold tracking-widest text-brand-charcoal">
                    Tirupur, India
                  </span>
                </div>
                <p className="text-brand-charcoal/70 text-base leading-relaxed">
                  Velampalayam, Tirupur,<br />
                  Tamil Nadu 641652<br />
                  India
                </p>
                <a 
                  href="https://maps.google.com/?q=Velampalayam,Tirupur,TamilNadu" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal uppercase border-b border-brand-teal pb-0.5 hover:text-brand-saffron hover:border-brand-saffron transition-all"
                >
                  View on Google Maps <ExternalLink size={12} />
                </a>
              </div>
            </div>

            <div className="p-8 bg-brand-teal-light/40 border border-brand-teal-light text-brand-teal-dark rounded-3xl space-y-6 shadow-sm">
              <h3 className="font-display text-xl font-bold">
                Direct Inquiry Lines
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-teal shadow-xs">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-brand-charcoal/50 uppercase font-bold tracking-wider">Call Our Factory Office</p>
                    <p className="font-display text-base font-extrabold text-brand-charcoal">+91 421 2345 678</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-teal shadow-xs">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-brand-charcoal/50 uppercase font-bold tracking-wider">Email Customer Relations</p>
                    <p className="font-display text-base font-extrabold text-brand-charcoal">hello@sackapparels.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* High-fidelity Tirupur Map Location Section */}
      <section className="px-4 md:px-12 max-w-7xl mx-auto mb-20">
        <div className="w-full h-96 bg-brand-surface-low rounded-3xl overflow-hidden relative group border border-brand-outline-variant/30 shadow-md">
          <div className="absolute inset-0 grayscale contrast-110 opacity-80 group-hover:opacity-95 transition-opacity duration-1000">
            <img 
              className="w-full h-full object-cover scale-102" 
              src={IMAGES.mapPlaceholder} 
              alt="Factory location map in Tirupur, Tamil Nadu"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.1)_100%)] pointer-events-none" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/95 backdrop-blur-md px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-3 border border-brand-outline-variant/20 transform group-hover:scale-102 transition-transform">
              <span className="relative flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-saffron opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-brand-saffron"></span>
              </span>
              <span className="font-display text-xs font-extrabold uppercase tracking-widest text-brand-charcoal">
                Precision Center Tirupur
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
