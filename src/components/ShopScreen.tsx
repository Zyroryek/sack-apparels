/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Check, ArrowRight, Trash2, Plus, Minus, Info } from 'lucide-react';
import React, { useState } from 'react';
import { ApparelItem, CartItem, OrderInquiry } from '../types';
import { APPAREL_CATALOG } from '../data';

interface ShopScreenProps {
  cart: CartItem[];
  onAddToCart: (item: CartItem) => void;
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onAddInquiryToHistory: (inquiry: OrderInquiry) => void;
  onNavigateToTab: (tab: 'home' | 'shop' | 'create' | 'profile' | 'about') => void;
}

export default function ShopScreen({ 
  cart, 
  onAddToCart, 
  onRemoveFromCart, 
  onClearCart, 
  onAddInquiryToHistory,
  onNavigateToTab
}: ShopScreenProps) {
  
  // Filtering states
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Modal / Selection states
  const [selectedApparel, setSelectedApparel] = useState<ApparelItem | null>(null);
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string } | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [orderQuantity, setOrderQuantity] = useState<number>(50); // B2B starting MOQ

  // Cart slide-out drawer state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    email: '',
    company: '',
    timeline: 'Standard (3-4 weeks)',
    notes: ''
  });
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Filter products list
  const categories = ['All', 'Sportswear', 'Corporate Wear', 'Team Kits', 'Bulk Orders'];
  const filteredProducts = selectedCategory === 'All'
    ? APPAREL_CATALOG
    : APPAREL_CATALOG.filter(item => item.category === selectedCategory);

  // Handle open apparel details modal
  const handleOpenDetails = (item: ApparelItem) => {
    setSelectedApparel(item);
    setSelectedColor(item.colors[0]);
    setSelectedSize(item.sizes[1] || 'M');
    setOrderQuantity(50); // Reset to standard bulk order MOQ
  };

  const handleCloseDetails = () => {
    setSelectedApparel(null);
    setSelectedColor(null);
    setSelectedSize('');
  };

  // Add selected item to dynamic cart
  const handleAddToBag = () => {
    if (!selectedApparel || !selectedColor) return;

    const cartItem: CartItem = {
      id: `${selectedApparel.id}-${selectedColor.name}-${selectedSize}-${Date.now()}`,
      apparelId: selectedApparel.id,
      name: selectedApparel.name,
      image: selectedApparel.image,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      size: selectedSize,
      quantity: orderQuantity,
      price: selectedApparel.price
    };

    onAddToCart(cartItem);
    handleCloseDetails();
    setIsCartOpen(true); // Automatically open bag to show state change
  };

  // Handle B2B quote checkout
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutForm.name || !checkoutForm.email) return;

    // Create a robust collective Order Inquiry
    const totalQty = cart.reduce((acc, c) => acc + c.quantity, 0);
    const subtotal = cart.reduce((acc, c) => acc + (c.price * c.quantity), 0);
    
    // Add volume discount factor for B2B bulk orders (>200 items gets 15% off, >500 gets 25% off!)
    const discountFactor = totalQty > 500 ? 0.75 : totalQty > 200 ? 0.85 : 1.0;
    const finalTotal = Math.round(subtotal * discountFactor);

    const newBulkInquiry: OrderInquiry = {
      id: `bulk-${Date.now()}`,
      apparelName: cart.map(c => `${c.quantity}x ${c.name} (${c.colorName}, Size ${c.size})`).join(', '),
      name: checkoutForm.name.trim(),
      email: checkoutForm.email.trim(),
      message: `B2B Quote Request. Company: ${checkoutForm.company}. Requested Timeline: ${checkoutForm.timeline}. Custom Requirements: ${checkoutForm.notes}`,
      quantity: totalQty,
      totalEstimate: finalTotal,
      status: 'Quote Sent',
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    onAddInquiryToHistory(newBulkInquiry);
    onClearCart();
    setCheckoutSuccess(true);
    setIsCheckingOut(false);
    setCheckoutForm({ name: '', email: '', company: '', timeline: 'Standard (3-4 weeks)', notes: '' });

    setTimeout(() => {
      setCheckoutSuccess(false);
      setIsCartOpen(false);
    }, 6000);
  };

  const cartSubtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div id="shop-screen-root" className="w-full">
      {/* Search and Filters Header */}
      <section className="px-4 md:px-12 max-w-7xl mx-auto py-8 flex flex-col md:flex-row justify-between items-center gap-6 border-b border-brand-outline-variant/20">
        <div className="space-y-1 text-center md:text-left">
          <h1 className="font-display text-2xl md:text-4xl font-extrabold text-brand-charcoal">
            Tamil Nadu Collections
          </h1>
          <p className="text-sm text-brand-charcoal/60">
            Select an base silhouette to explore or start a bespoke bulk order.
          </p>
        </div>

        {/* Floating Cart Button for Desktop */}
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative bg-brand-teal text-white p-3.5 rounded-full shadow-lg hover:bg-brand-teal-dark active:scale-95 transition-all cursor-pointer flex items-center gap-2 px-5 font-display text-xs uppercase tracking-wider font-bold"
        >
          <ShoppingBag size={18} />
          <span>Shopping Bag</span>
          {cart.length > 0 && (
            <span className="bg-brand-saffron text-brand-saffron-dark font-display font-extrabold rounded-full px-2 py-0.5 text-[10px] min-w-5 h-5 flex items-center justify-center animate-bounce">
              {cart.length}
            </span>
          )}
        </button>
      </section>

      {/* Filter Chips Bar */}
      <section className="px-4 md:px-12 max-w-7xl mx-auto py-6">
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-display text-xs uppercase tracking-wider font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-brand-saffron text-brand-saffron-dark font-extrabold shadow-sm'
                  : 'bg-white text-brand-charcoal/70 border border-brand-outline-variant/40 hover:border-brand-saffron'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="px-4 md:px-12 max-w-7xl mx-auto py-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-brand-outline-variant">
            <p className="text-brand-charcoal/50 font-display text-lg">No collections found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="group bg-white rounded-3xl border border-brand-outline-variant/30 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                {/* Photo frame with hover configuration bar */}
                <div 
                  className="aspect-square bg-brand-surface-low relative overflow-hidden cursor-pointer"
                  onClick={() => handleOpenDetails(item)}
                >
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" 
                    src={item.image} 
                    alt={item.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="bg-white/95 backdrop-blur-sm w-full py-3.5 rounded-xl text-center text-xs font-display font-extrabold text-brand-teal shadow-md uppercase tracking-widest">
                      Configure &amp; Bulk Quote &rarr;
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 bg-brand-teal text-white text-[10px] font-display uppercase tracking-widest px-3 py-1.5 rounded-full font-bold">
                    {item.category}
                  </div>
                </div>

                {/* Details area with specifications */}
                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="font-display text-xl font-bold text-brand-charcoal group-hover:text-brand-saffron transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                      <span className="text-base font-display font-extrabold text-brand-teal shrink-0">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="text-xs text-brand-charcoal/60 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Aesthetic visual components: circle colors chips & sizes */}
                  <div className="flex justify-between items-center pt-2 border-t border-brand-outline-variant/10">
                    <div className="flex gap-1.5">
                      {item.colors.map((c) => (
                        <span 
                          key={c.name}
                          className="w-4 h-4 rounded-full border border-brand-outline-variant/50 block shadow-xs"
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                    <div className="flex gap-1 text-[10px] font-semibold text-brand-charcoal/50">
                      {item.sizes.map((s) => (
                        <span key={s} className="px-1 border border-brand-outline-variant/20 rounded">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Product Detail Customization Modal */}
      <AnimatePresence>
        {selectedApparel && selectedColor && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full border border-brand-outline-variant/20 relative"
            >
              {/* Close button */}
              <button 
                onClick={handleCloseDetails}
                className="absolute top-4 right-4 z-10 bg-brand-surface-low hover:bg-brand-outline-variant/30 text-brand-charcoal p-2 rounded-full cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Visual Representation with Color Frame accent */}
                <div 
                  className="aspect-square bg-brand-surface-low flex items-center justify-center p-8 transition-colors duration-500 relative"
                  style={{ borderBottom: `8px solid ${selectedColor.hex}` }}
                >
                  <img 
                    className="w-full h-full object-cover rounded-2xl" 
                    src={selectedApparel.image} 
                    alt={selectedApparel.name}
                    referrerPolicy="no-referrer"
                  />
                  {/* Background fabric preview accent */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-xs text-[10px] font-display font-extrabold uppercase py-1 px-3 rounded-full border border-brand-outline-variant/10 text-brand-charcoal shadow-xs">
                    Combed Cotton Base
                  </div>
                </div>

                {/* Configuration controls */}
                <div className="p-8 md:p-12 flex flex-col justify-between space-y-6 h-full overflow-y-auto max-h-[85vh]">
                  <div className="space-y-4">
                    <span className="text-xs font-display font-extrabold uppercase tracking-widest text-brand-teal">
                      {selectedApparel.category} / SILHOUETTE
                    </span>
                    <h2 className="font-display text-2xl md:text-3xl font-extrabold text-brand-charcoal">
                      {selectedApparel.name}
                    </h2>
                    <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                      {selectedApparel.description}
                    </p>

                    {/* Color Circle Chips Choice as per guidelines */}
                    <div className="space-y-2">
                      <span className="font-display text-xs font-extrabold uppercase tracking-widest text-brand-charcoal/60 block">
                        Select Fabric Color: <span className="text-brand-teal font-extrabold lowercase font-sans">({selectedColor.name})</span>
                      </span>
                      <div className="flex gap-2">
                        {selectedApparel.colors.map((color) => {
                          const isSelected = selectedColor.name === color.name;
                          return (
                            <button
                              key={color.name}
                              onClick={() => setSelectedColor(color)}
                              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer border ${
                                isSelected 
                                  ? 'border-brand-teal scale-110 shadow-md ring-2 ring-brand-teal-light' 
                                  : 'border-brand-outline-variant/40 hover:scale-105'
                              }`}
                              style={{ backgroundColor: color.hex }}
                              title={color.name}
                            >
                              {isSelected && (
                                <Check 
                                  size={16} 
                                  className={color.hex === '#ffffff' ? 'text-brand-charcoal' : 'text-white'} 
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Size Selection */}
                    <div className="space-y-2">
                      <span className="font-display text-xs font-extrabold uppercase tracking-widest text-brand-charcoal/60 block">
                        Select Fit Size:
                      </span>
                      <div className="flex gap-2">
                        {selectedApparel.sizes.map((size) => {
                          const isSelected = selectedSize === size;
                          return (
                            <button
                              key={size}
                              onClick={() => setSelectedSize(size)}
                              className={`w-10 h-10 rounded-xl font-display text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-brand-saffron text-brand-saffron-dark font-extrabold border border-brand-saffron'
                                  : 'bg-brand-surface-low text-brand-charcoal/80 border border-brand-outline-variant/20 hover:border-brand-saffron'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Quantity selectors with B2B bulk estimate info */}
                    <div className="space-y-3 pt-2">
                      <div className="flex justify-between items-center">
                        <span className="font-display text-xs font-extrabold uppercase tracking-widest text-brand-charcoal/60 block">
                          Bulk Quantity:
                        </span>
                        <span className="text-xs text-brand-teal font-bold bg-brand-teal-light/40 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Info size={12} /> Min MOQ: 10 units
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-brand-outline-variant/40 rounded-xl bg-brand-surface-low">
                          <button
                            onClick={() => setOrderQuantity(q => Math.max(10, q - 10))}
                            className="p-3 hover:text-brand-teal cursor-pointer"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-14 text-center font-display font-extrabold text-sm">
                            {orderQuantity}
                          </span>
                          <button
                            onClick={() => setOrderQuantity(q => q + 10)}
                            className="p-3 hover:text-brand-teal cursor-pointer"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <div>
                          <p className="text-xs text-brand-charcoal/50">Estimated Unit Price</p>
                          <p className="font-display text-lg font-extrabold text-brand-charcoal">
                            ₹{selectedApparel.price} <span className="text-xs text-brand-charcoal/60 font-normal">/pc</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Specifications List */}
                    <div className="space-y-1.5 pt-2">
                      <span className="font-display text-xs font-extrabold uppercase tracking-widest text-brand-charcoal/40 block">
                        SILHOUETTE SPECIFICATIONS:
                      </span>
                      <ul className="text-xs text-brand-charcoal/60 space-y-1 list-disc pl-4 font-sans leading-relaxed">
                        {selectedApparel.specifications.map((spec, sidx) => (
                          <li key={sidx}>{spec}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Calculations and Action Button */}
                  <div className="pt-4 border-t border-brand-outline-variant/20 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="text-center sm:text-left">
                      <p className="text-xs text-brand-charcoal/60">Estimated Design Subtotal</p>
                      <p className="font-display text-2xl font-extrabold text-brand-teal">
                        ₹{(selectedApparel.price * orderQuantity).toLocaleString('en-IN')}
                      </p>
                      <p className="text-[10px] text-brand-charcoal/40 font-semibold">*Exclusive of volume discounts</p>
                    </div>

                    <button
                      onClick={handleAddToBag}
                      className="w-full sm:w-auto bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg shadow-brand-teal/20 transition-all cursor-pointer"
                    >
                      Add to Shopping Bag
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Shopping Bag Drawer Panel */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end">
            {/* Soft background dim closer */}
            <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4 }}
              className="relative w-full max-w-md bg-white h-full shadow-2xl border-l border-brand-outline-variant/30 flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-brand-outline-variant/20 flex justify-between items-center bg-brand-surface-low/50">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="text-brand-teal" size={20} />
                  <h3 className="font-display text-lg font-extrabold text-brand-charcoal">
                    Your Shopping Bag
                  </h3>
                </div>
                <button 
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckingOut(false);
                  }}
                  className="p-1.5 bg-white border border-brand-outline-variant/20 rounded-full hover:bg-brand-surface-low cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Central Area: Cart items or checkout form */}
              <div className="flex-grow overflow-y-auto p-6 space-y-6">
                {checkoutSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 bg-brand-teal-light/50 border border-brand-teal rounded-2xl text-center space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-brand-teal text-white flex items-center justify-center mx-auto shadow-md">
                      <Check size={24} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display text-lg font-bold text-brand-teal-dark">Quote Inquiry Submitted!</h4>
                      <p className="text-xs text-brand-charcoal/70">
                        Our Tirupur factory design team will review your bulk custom requirements and send a customized price quote to your email shortly.
                      </p>
                    </div>
                    <button 
                      onClick={() => onNavigateToTab('profile')}
                      className="text-xs text-brand-teal uppercase font-bold tracking-widest border-b border-brand-teal pb-0.5 inline-block cursor-pointer hover:text-brand-saffron hover:border-brand-saffron"
                    >
                      View Inquiry History &rarr;
                    </button>
                  </motion.div>
                )}

                {/* Checkout form if checkout mode */}
                {isCheckingOut ? (
                  <form onSubmit={handleCheckoutSubmit} className="space-y-5">
                    <h4 className="font-display font-extrabold text-brand-charcoal">
                      Request Custom Bulk Quote
                    </h4>
                    <p className="text-xs text-brand-charcoal/60 leading-relaxed">
                      Please provide your professional contact details so our Tirupur production manager can draft a custom contract proposal with volume pricing discount.
                    </p>

                    <div className="space-y-4 pt-2">
                      <div className="group">
                        <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/60 mb-1 block">Your Name</label>
                        <input 
                          type="text" 
                          required
                          value={checkoutForm.name}
                          onChange={e => setCheckoutForm({...checkoutForm, name: e.target.value})}
                          placeholder="Bharani Microsoft"
                          className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-4 py-2.5 text-sm"
                        />
                      </div>

                      <div className="group">
                        <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/60 mb-1 block">Your Work Email</label>
                        <input 
                          type="email" 
                          required
                          value={checkoutForm.email}
                          onChange={e => setCheckoutForm({...checkoutForm, email: e.target.value})}
                          placeholder="bharanimicrosoft@gmail.com"
                          className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-4 py-2.5 text-sm"
                        />
                      </div>

                      <div className="group">
                        <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/60 mb-1 block">Company / Team Name</label>
                        <input 
                          type="text" 
                          value={checkoutForm.company}
                          onChange={e => setCheckoutForm({...checkoutForm, company: e.target.value})}
                          placeholder="Microsoft Chennai Division"
                          className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-4 py-2.5 text-sm"
                        />
                      </div>

                      <div className="group">
                        <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/60 mb-1 block">Required Timeline</label>
                        <select 
                          value={checkoutForm.timeline}
                          onChange={e => setCheckoutForm({...checkoutForm, timeline: e.target.value})}
                          className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-4 py-2.5 text-sm font-sans"
                        >
                          <option>Standard (3-4 weeks)</option>
                          <option>Expedited Delivery (2 weeks, +10% charge)</option>
                          <option>Super Rush (1 week, subject to factory space)</option>
                        </select>
                      </div>

                      <div className="group">
                        <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/60 mb-1 block">Custom Printing Requests</label>
                        <textarea 
                          rows={3}
                          value={checkoutForm.notes}
                          onChange={e => setCheckoutForm({...checkoutForm, notes: e.target.value})}
                          placeholder="Specify custom embroidery, individual player numbering, chest logo size, or any extra requirements."
                          className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-4 py-2.5 text-xs font-sans resize-none"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                      <button 
                        type="button" 
                        onClick={() => setIsCheckingOut(false)}
                        className="w-1/2 border border-brand-outline-variant/50 text-brand-charcoal font-display font-bold text-xs uppercase px-4 py-3 rounded-xl cursor-pointer"
                      >
                        Back to Bag
                      </button>
                      <button 
                        type="submit"
                        className="w-1/2 bg-brand-saffron text-brand-saffron-dark font-display font-bold text-xs uppercase px-4 py-3 rounded-xl cursor-pointer"
                      >
                        Submit Request
                      </button>
                    </div>
                  </form>
                ) : (
                  // standard items list
                  <div className="space-y-4">
                    {cart.length === 0 ? (
                      <div className="text-center py-20">
                        <ShoppingBag size={48} className="mx-auto text-brand-charcoal/20 mb-4" />
                        <p className="text-brand-charcoal/50 text-sm font-display font-bold">Your shopping bag is empty.</p>
                        <p className="text-brand-charcoal/40 text-xs mt-1">Select customizable items from our collection above to start.</p>
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div 
                          key={item.id}
                          className="flex gap-4 p-3 bg-brand-surface-low/40 rounded-2xl border border-brand-outline-variant/20 relative group/item"
                        >
                          <div className="w-20 h-20 bg-brand-surface-low rounded-xl overflow-hidden shrink-0">
                            <img className="w-full h-full object-cover" src={item.image} alt={item.name} referrerPolicy="no-referrer" />
                          </div>
                          <div className="flex-grow space-y-1">
                            <h5 className="font-display text-sm font-extrabold text-brand-charcoal line-clamp-1">{item.name}</h5>
                            <p className="text-[10px] text-brand-charcoal/50 uppercase font-semibold">
                              Color: {item.colorName} / Size: {item.size}
                            </p>
                            <p className="font-display text-xs font-extrabold text-brand-teal">
                              ₹{item.price} x {item.quantity} units
                            </p>
                            <p className="text-[11px] font-extrabold text-brand-charcoal/80">
                              Subtotal: ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                            </p>
                          </div>
                          <button
                            onClick={() => onRemoveFromCart(item.id)}
                            className="absolute top-2 right-2 text-brand-charcoal/40 hover:text-red-600 transition-colors cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Subtotal & Action Bar */}
              {cart.length > 0 && !isCheckingOut && (
                <div className="p-6 border-t border-brand-outline-variant/20 bg-brand-surface-low/30 space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between font-display text-xs text-brand-charcoal/60 uppercase font-bold">
                      <span>Inquiry Subtotal:</span>
                      <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
                    </div>
                    {/* B2B Multi-item Discount info */}
                    <div className="flex justify-between font-display text-xs text-brand-teal font-extrabold uppercase">
                      <span>Volume Discount:</span>
                      <span>
                        {cart.reduce((acc, c) => acc + c.quantity, 0) > 500 
                          ? '25% Bulk Off applied at draft' 
                          : cart.reduce((acc, c) => acc + c.quantity, 0) > 200 
                            ? '15% Bulk Off applied at draft' 
                            : 'Volume tier discount applied at draft'}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={onClearCart}
                      className="px-4 py-3.5 border border-red-200 text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer text-xs uppercase font-display font-bold flex items-center gap-1.5"
                    >
                      <Trash2 size={14} /> Clear
                    </button>
                    
                    <button
                      onClick={() => setIsCheckingOut(true)}
                      className="flex-grow py-3.5 bg-brand-teal hover:bg-brand-teal-dark text-white rounded-xl font-display font-bold text-xs uppercase tracking-widest text-center shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Request Bulk Quote</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
