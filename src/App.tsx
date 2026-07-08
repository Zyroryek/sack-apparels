/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, ShoppingBag, X, Globe, Mail, ChevronRight } from 'lucide-react';
import { ActiveTab, CartItem, CustomDesign, OrderInquiry, ApparelItem } from './types';
import HomeScreen from './components/HomeScreen';
import ShopScreen from './components/ShopScreen';
import CreateScreen from './components/CreateScreen';
import AboutScreen from './components/AboutScreen';
import ProfileScreen from './components/ProfileScreen';

export default function App() {
  
  // Tab Routing State
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Durable Storage Bindings
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('sack_apparels_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [savedDesigns, setSavedDesigns] = useState<CustomDesign[]>(() => {
    const saved = localStorage.getItem('sack_apparels_saved_designs');
    return saved ? JSON.parse(saved) : [];
  });

  // Dynamic order inquiry history initialized with one demo draft so it looks fully functional instantly
  const [inquiryHistory, setInquiryHistory] = useState<OrderInquiry[]>(() => {
    const saved = localStorage.getItem('sack_apparels_inquiries');
    if (saved) return JSON.parse(saved);
    
    // Initial welcome contract mockup
    const welcomeInquiry: OrderInquiry = {
      id: 'bulk-welcome-demo',
      apparelName: '50x Pro-Fit Sportswear (Tamil Saffron, Size L)',
      name: 'Bharani Microsoft',
      email: 'bharanimicrosoft@gmail.com',
      message: 'Demo inquiry initialized upon first-time launch. Fits the SACK APPARELS brand vibe.',
      quantity: 50,
      totalEstimate: 22500,
      status: 'Quote Sent',
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    return [welcomeInquiry];
  });

  // Keep localStorage synced
  useEffect(() => {
    localStorage.setItem('sack_apparels_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sack_apparels_saved_designs', JSON.stringify(savedDesigns));
  }, [savedDesigns]);

  useEffect(() => {
    localStorage.setItem('sack_apparels_inquiries', JSON.stringify(inquiryHistory));
  }, [inquiryHistory]);

  // Sync scroll to top on tab transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Cart Handlers
  const handleAddToCart = (item: CartItem) => {
    setCart((prev) => [...prev, item]);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Saved Designs Handlers
  const handleSaveDesign = (design: CustomDesign) => {
    setSavedDesigns((prev) => [design, ...prev]);
  };

  const handleDeleteDesign = (id: string) => {
    setSavedDesigns((prev) => prev.filter((d) => d.id !== id));
  };

  // B2B Inquiry Handlers
  const handleAddInquiry = (inquiry: OrderInquiry) => {
    setInquiryHistory((prev) => [inquiry, ...prev]);
  };

  const handleDeleteInquiry = (id: string) => {
    setInquiryHistory((prev) => prev.filter((inq) => inq.id !== id));
  };

  // Direct jump to customizer with loaded apparel template from home/shop tabs
  const handleSelectApparelForCustomization = (item: ApparelItem) => {
    setActiveTab('create');
  };

  const handleLoadDesignIntoStudio = (design: CustomDesign) => {
    // Navigate straight to Customizer loaded template
    setActiveTab('create');
  };

  return (
    <div id="main-app-shell" className="min-h-screen bg-brand-bg flex flex-col justify-between selection:bg-brand-saffron/30">
      
      {/* Universal TopAppBar Navigation Header */}
      <header className="fixed top-0 w-full z-40 bg-white border-b border-brand-outline-variant/30 shadow-xs">
        <nav className="flex justify-between items-center h-16 px-4 md:px-12 max-w-7xl mx-auto">
          
          <div className="flex items-center gap-4">
            <button 
              id="mobile-drawer-trigger"
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden text-brand-teal p-1.5 hover:bg-brand-surface-low rounded-lg cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              <Menu size={20} />
            </button>

            <span 
              onClick={() => setActiveTab('home')}
              className="text-xl md:text-2xl font-display font-extrabold tracking-tighter text-brand-teal-dark cursor-pointer flex items-center gap-1.5"
            >
              SACK APPARELS
            </span>
          </div>

          {/* Desktop Navigation Links matching exact design requirements */}
          <div className="hidden md:flex gap-8 items-center font-display text-xs font-semibold uppercase tracking-widest">
            <button 
              onClick={() => setActiveTab('home')}
              className={`hover:text-brand-saffron transition-colors pb-1 cursor-pointer ${
                activeTab === 'home' ? 'text-brand-teal font-extrabold border-b-2 border-brand-teal' : 'text-brand-charcoal/70'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => setActiveTab('shop')}
              className={`hover:text-brand-saffron transition-colors pb-1 cursor-pointer ${
                activeTab === 'shop' ? 'text-brand-teal font-extrabold border-b-2 border-brand-teal' : 'text-brand-charcoal/70'
              }`}
            >
              Shop Catalog
            </button>
            <button 
              onClick={() => setActiveTab('create')}
              className={`hover:text-brand-saffron transition-colors pb-1 cursor-pointer ${
                activeTab === 'create' ? 'text-brand-teal font-extrabold border-b-2 border-brand-teal' : 'text-brand-charcoal/70'
              }`}
            >
              Create Studio
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className={`hover:text-brand-saffron transition-colors pb-1 cursor-pointer ${
                activeTab === 'profile' ? 'text-brand-teal font-extrabold border-b-2 border-brand-teal' : 'text-brand-charcoal/70'
              }`}
            >
              My Locker
            </button>
            <button 
              onClick={() => setActiveTab('about')}
              className={`hover:text-brand-saffron transition-colors pb-1 cursor-pointer ${
                activeTab === 'about' ? 'text-brand-teal font-extrabold border-b-2 border-brand-teal' : 'text-brand-charcoal/70'
              }`}
            >
              About &amp; Contact
            </button>
          </div>

          {/* Cart Icon trigger and count badge */}
          <div className="flex items-center">
            <button 
              id="topbar-shopping-bag-trigger"
              onClick={() => {
                setActiveTab('shop'); // Direct checkout access to shop's drawer
              }}
              className="relative p-2 text-brand-teal hover:bg-brand-surface-low rounded-full transition-colors cursor-pointer"
              title="Open Shopping Bag drawer"
            >
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-saffron text-brand-saffron-dark font-display font-extrabold rounded-full px-1.5 py-0.5 text-[9px] min-w-4 h-4 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>

        </nav>
      </header>

      {/* Main Dynamic View Area */}
      <main className="pt-16 flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === 'home' && (
              <HomeScreen 
                onNavigate={setActiveTab}
                onSelectApparelForCustomization={handleSelectApparelForCustomization}
              />
            )}
            {activeTab === 'shop' && (
              <ShopScreen 
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                onClearCart={handleClearCart}
                onAddInquiryToHistory={handleAddInquiry}
                onNavigateToTab={setActiveTab}
              />
            )}
            {activeTab === 'create' && (
              <CreateScreen 
                onSaveDesign={handleSaveDesign}
                onAddInquiryToHistory={handleAddInquiry}
              />
            )}
            {activeTab === 'profile' && (
              <ProfileScreen 
                savedDesigns={savedDesigns}
                inquiryHistory={inquiryHistory}
                onDeleteDesign={handleDeleteDesign}
                onLoadDesignIntoStudio={handleLoadDesignIntoStudio}
                onDeleteInquiry={handleDeleteInquiry}
              />
            )}
            {activeTab === 'about' && (
              <AboutScreen 
                onAddInquiryToHistory={handleAddInquiry}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Universal Footer Component */}
      <footer className="w-full pt-16 pb-24 md:pb-12 border-t border-brand-outline-variant/20 bg-brand-surface-low mt-24">
        <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-12 max-w-7xl mx-auto gap-8">
          
          <div className="flex flex-col items-center md:items-start gap-3">
            <span 
              onClick={() => setActiveTab('home')}
              className="text-lg md:text-xl font-display font-bold text-brand-teal-dark cursor-pointer tracking-tighter"
            >
              SACK APPARELS
            </span>
            <p className="font-sans text-xs text-brand-charcoal/50 text-center md:text-left max-w-xs">
              © 2026 SACK APPARELS TN. Tamil Nadu's premier custom apparel partner. Crafted with precision in Tirupur.
            </p>
          </div>

          {/* Quick legal/story navigation links */}
          <div className="flex flex-wrap justify-center gap-6 font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/60">
            <button onClick={() => setActiveTab('about')} className="hover:text-brand-teal transition-colors">Privacy Policy</button>
            <button onClick={() => setActiveTab('about')} className="hover:text-brand-teal transition-colors">Terms of Service</button>
            <button onClick={() => setActiveTab('about')} className="hover:text-brand-teal transition-colors">Sustainability Code</button>
            <button onClick={() => setActiveTab('about')} className="hover:text-brand-teal transition-colors">Bulk Inquiries</button>
          </div>

          {/* Social icons */}
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full border border-brand-outline-variant/30 flex items-center justify-center text-brand-charcoal/60 hover:border-brand-teal hover:text-brand-teal cursor-pointer transition-colors" title="Explore Global Profile">
              <Globe size={16} />
            </div>
            <div className="w-9 h-9 rounded-full border border-brand-outline-variant/30 flex items-center justify-center text-brand-charcoal/60 hover:border-brand-teal hover:text-brand-teal cursor-pointer transition-colors" title="Contact Email Desk">
              <Mail size={16} />
            </div>
          </div>

        </div>
      </footer>

      {/* Slide-out Mobile Side Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden bg-black/60 backdrop-blur-xs flex">
            {/* Soft closer */}
            <div className="absolute inset-0" onClick={() => setIsMobileMenuOpen(false)} />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative w-72 bg-white h-full shadow-2xl p-6 flex flex-col justify-between z-10 border-r border-brand-outline-variant/20"
            >
              <div className="space-y-8">
                <div className="flex justify-between items-center pb-4 border-b border-brand-outline-variant/15">
                  <span className="font-display font-extrabold text-brand-teal">SACK APPARELS</span>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 hover:bg-brand-surface-low rounded-full cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="flex flex-col gap-5 font-display text-xs font-bold uppercase tracking-widest text-brand-charcoal/80">
                  {[
                    { id: 'home', label: 'Home Page' },
                    { id: 'shop', label: 'Shop Catalog' },
                    { id: 'create', label: 'Create Studio' },
                    { id: 'profile', label: 'My Saved Locker' },
                    { id: 'about', label: 'About & Story' }
                  ].map((tabItem) => (
                    <button
                      key={tabItem.id}
                      onClick={() => {
                        setActiveTab(tabItem.id as ActiveTab);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex justify-between items-center py-2.5 px-3 rounded-xl text-left cursor-pointer transition-all ${
                        activeTab === tabItem.id 
                          ? 'bg-brand-saffron/10 text-brand-teal-dark font-extrabold' 
                          : 'hover:bg-brand-surface-low'
                      }`}
                    >
                      <span>{tabItem.label}</span>
                      <ChevronRight size={14} className="opacity-55" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-brand-surface-low rounded-2xl text-[10px] text-brand-charcoal/50 leading-relaxed font-sans">
                <p className="font-bold text-brand-charcoal/70 uppercase tracking-wider mb-1">Production Center</p>
                <p>Tirupur, Tamil Nadu, India</p>
                <p className="mt-1">Inquiries: +91 421 2345 678</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation Bar (Mobile Only - styled exactly like guidelines and screenshots) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-40 flex justify-around items-center h-16 bg-white border-t border-brand-outline-variant/30 shadow-lg">
        
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center cursor-pointer transition-colors ${
            activeTab === 'home' ? 'text-brand-teal font-extrabold' : 'text-brand-charcoal/50'
          }`}
        >
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="font-display text-[9px] uppercase tracking-widest">Home</span>
        </button>

        <button 
          onClick={() => setActiveTab('shop')}
          className={`flex flex-col items-center justify-center cursor-pointer transition-colors ${
            activeTab === 'shop' ? 'text-brand-teal font-extrabold' : 'text-brand-charcoal/50'
          }`}
        >
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          <span className="font-display text-[9px] uppercase tracking-widest">Shop</span>
        </button>

        <button 
          onClick={() => setActiveTab('create')}
          className={`flex flex-col items-center justify-center cursor-pointer transition-colors ${
            activeTab === 'create' ? 'text-brand-teal font-extrabold' : 'text-brand-charcoal/50'
          }`}
        >
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-display text-[9px] uppercase tracking-widest">Create</span>
        </button>

        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center justify-center cursor-pointer transition-colors ${
            activeTab === 'profile' ? 'text-brand-teal font-extrabold' : 'text-brand-charcoal/50'
          }`}
        >
          <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="font-display text-[9px] uppercase tracking-widest">Profile</span>
        </button>

      </nav>

    </div>
  );
}
