/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Palette, Type, Shield, Sparkles, Check, RefreshCw, Layers, CheckCircle2, X } from 'lucide-react';
import React, { useState } from 'react';
import { CustomDesign, OrderInquiry } from '../types';
import { CUSTOMIZER_COLORS, DESIGN_MOTIFS, BRAND_FONTS } from '../data';

interface CreateScreenProps {
  onSaveDesign: (design: CustomDesign) => void;
  onAddInquiryToHistory: (inquiry: OrderInquiry) => void;
}

export default function CreateScreen({ onSaveDesign, onAddInquiryToHistory }: CreateScreenProps) {
  
  // Customizer State
  const [apparelType, setApparelType] = useState<string>('Premium Custom Crewneck');
  const [selectedColor, setSelectedColor] = useState(CUSTOMIZER_COLORS[0]); // Saffron
  const [customText, setCustomText] = useState<string>('VANAKKAM');
  const [selectedFont, setSelectedFont] = useState(BRAND_FONTS[0]);
  const [textPosition, setTextPosition] = useState<'chest' | 'back' | 'sleeve'>('chest');
  const [textColor, setTextColor] = useState<string>('#ffffff');
  const [selectedMotif, setSelectedMotif] = useState(DESIGN_MOTIFS[0]); // Kolam
  const [bulkQuantity, setBulkQuantity] = useState<number>(100);
  
  // Interactive UI helpers
  const [isFrontView, setIsFrontView] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  
  // Quote submission state
  const [showQuoteModal, setShowQuoteModal] = useState<boolean>(false);
  const [b2bForm, setB2bForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [quoteSuccess, setQuoteSuccess] = useState<boolean>(false);

  // Map silhouette text to base prices
  const getBasePrice = () => {
    if (apparelType.includes('Polo')) return 650;
    if (apparelType.includes('Jersey')) return 550;
    return 320;
  };

  const currentPricePerItem = getBasePrice();
  const subtotalEstimate = currentPricePerItem * bulkQuantity;
  // B2B multi-item volume discounts: >200 items gets 15%, >500 gets 25% off
  const discountRate = bulkQuantity > 500 ? 0.25 : bulkQuantity > 200 ? 0.15 : 0;
  const discountAmount = Math.round(subtotalEstimate * discountRate);
  const finalEstimate = subtotalEstimate - discountAmount;

  // Render SVG Motifs dynamically inside mockup
  const renderMotifSVG = (color: string) => {
    switch (selectedMotif.id) {
      case 'kolam':
        return (
          <svg className="w-24 h-24 md:w-32 md:h-32 opacity-90 transition-all duration-300" viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="1.8">
            {/* Traditional Tamil Kolam geometric outline pattern */}
            <path d="M50 10 L90 50 L50 90 L10 50 Z" />
            <path d="M50 20 L80 50 L50 80 L20 50 Z" />
            <circle cx="50" cy="50" r="5" fill={color} />
            <circle cx="35" cy="50" r="3" fill={color} />
            <circle cx="65" cy="50" r="3" fill={color} />
            <circle cx="50" cy="35" r="3" fill={color} />
            <circle cx="50" cy="65" r="3" fill={color} />
            <path d="M50 10 C60 20 60 30 50 40 C40 30 40 20 50 10 Z" />
            <path d="M50 90 C60 80 60 70 50 60 C40 70 40 80 50 90 Z" />
            <path d="M10 50 C20 40 30 40 40 50 C30 60 20 60 10 50 Z" />
            <path d="M90 50 C80 40 70 40 60 50 C70 60 80 60 90 50 Z" />
          </svg>
        );
      case 'athletic-stripes':
        return (
          <svg className="w-20 h-20 opacity-90 transition-all duration-300" viewBox="0 0 100 100" fill={color}>
            <rect x="25" y="10" width="10" height="80" rx="2" transform="rotate(-15 30 50)" />
            <rect x="45" y="10" width="10" height="80" rx="2" transform="rotate(-15 50 50)" />
            <rect x="65" y="10" width="10" height="80" rx="2" transform="rotate(-15 70 50)" />
          </svg>
        );
      case 'corporate-crest':
        return (
          <svg className="w-20 h-20 opacity-90 transition-all duration-300" viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="2.5">
            <path d="M20 20 C20 20, 50 10, 50 10 C50 10, 80 20, 80 20 C80 40, 80 70, 50 90 C20 70, 20 40, 20 20 Z" />
            <path d="M35 35 L65 35 M35 50 L65 50 M50 25 L50 75" />
          </svg>
        );
      case 'modernist-circle':
        return (
          <svg className="w-20 h-20 opacity-90 transition-all duration-300" viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="2">
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="20" strokeDasharray="4 4" />
            <circle cx="50" cy="50" r="10" />
          </svg>
        );
      default:
        return null;
    }
  };

  // Save current customized design configuration
  const handleSaveDesignClick = () => {
    setIsSaving(true);
    
    const design: CustomDesign = {
      id: `des-${Date.now()}`,
      apparelType,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      text: customText.trim(),
      font: selectedFont.name,
      textPosition,
      textColor,
      motif: selectedMotif.name,
      quantity: bulkQuantity,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setTimeout(() => {
      onSaveDesign(design);
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    }, 800);
  };

  // Trigger inquiry dispatch from the custom designer
  const handleB2bInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!b2bForm.name || !b2bForm.email) return;

    const currentDesign: CustomDesign = {
      id: `des-${Date.now()}`,
      apparelType,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      text: customText.trim(),
      font: selectedFont.name,
      textPosition,
      textColor,
      motif: selectedMotif.name,
      quantity: bulkQuantity,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    };

    const newInquiry: OrderInquiry = {
      id: `inq-${Date.now()}`,
      design: currentDesign,
      apparelName: `Custom ${apparelType} B2B Draft`,
      name: b2bForm.name.trim(),
      email: b2bForm.email.trim(),
      message: b2bForm.message.trim() || `B2B custom mockup order inquiry. Est Quote: ₹${finalEstimate.toLocaleString('en-IN')}`,
      quantity: bulkQuantity,
      totalEstimate: finalEstimate,
      status: 'Quote Sent',
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    onAddInquiryToHistory(newInquiry);
    setQuoteSuccess(true);
    setB2bForm({ name: '', email: '', message: '' });

    setTimeout(() => {
      setQuoteSuccess(false);
      setShowQuoteModal(false);
    }, 5000);
  };

  return (
    <div id="create-screen-root" className="w-full px-4 md:px-12 max-w-7xl mx-auto py-8">
      
      {/* Intro Header */}
      <div className="space-y-1 mb-8 text-center md:text-left">
        <h1 className="font-display text-2xl md:text-4xl font-extrabold text-brand-charcoal">
          Tirupur Customization Lab
        </h1>
        <p className="text-sm text-brand-charcoal/60">
          Configure fabric weights, traditional motifs, custom embroideries, and estimate automated volume quotes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: T-Shirt Mockup Studio Canvas */}
        <div className="lg:col-span-5 bg-white border border-brand-outline-variant/30 rounded-3xl p-6 shadow-sm flex flex-col items-center justify-between min-h-[600px] sticky top-24">
          
          {/* Controls */}
          <div className="w-full flex justify-between items-center pb-4 border-b border-brand-outline-variant/15">
            <span className="text-xs font-display font-extrabold uppercase tracking-widest text-brand-teal flex items-center gap-1.5">
              <Sparkles size={14} className="text-brand-saffron" /> Bespoke 3D Mockup
            </span>
            <button 
              onClick={() => setIsFrontView(!isFrontView)}
              className="flex items-center gap-1.5 text-[10px] uppercase font-display font-bold text-brand-charcoal/60 hover:text-brand-teal cursor-pointer"
            >
              <RefreshCw size={12} /> {isFrontView ? 'View Back' : 'View Front'}
            </button>
          </div>

          {/* Interactive visual layout of customizable apparel */}
          <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center my-8">
            
            {/* Backplate silhouette container */}
            <svg 
              className="w-full h-full drop-shadow-2xl transition-colors duration-500" 
              viewBox="0 0 100 100" 
              fill={selectedColor.hex}
            >
              {apparelType.includes('Polo') ? (
                // Polo Shirt Silhouette SVG representation
                <g>
                  {/* Shoulders & Arms */}
                  <path d="M30 15 L50 5 L70 15 L85 30 L75 40 L68 35 L68 90 L32 90 L32 35 L25 40 L15 30 Z" />
                  {/* Collar Overlay */}
                  <path d="M42 5 L50 18 L58 5" fill="none" stroke="#222" strokeWidth="2" />
                  {/* Buttons Placket overlay */}
                  <path d="M48 18 L48 35 L52 35 L52 18 Z" fill="rgba(0,0,0,0.15)" />
                  <circle cx="50" cy="22" r="1" fill="#fff" />
                  <circle cx="50" cy="28" r="1" fill="#fff" />
                </g>
              ) : (
                // Standard Crewneck Silhouette SVG representation
                <path d="M30 12 L50 8 L70 12 L85 28 L73 38 L68 32 L68 90 L32 90 L32 32 L27 38 L15 28 Z" />
              )}
            </svg>

            {/* Dynamic Custom elements layout based on front/back toggle */}
            {isFrontView ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-12 text-center">
                
                {/* Sleeve positioning indicator */}
                {textPosition === 'sleeve' && (
                  <div className="absolute left-6 top-[40%] bg-white/95 text-[9px] font-bold font-display uppercase py-1 px-2 rounded-md shadow-xs text-brand-charcoal border border-brand-outline-variant/20">
                    Sleeve: {customText || 'Text'}
                  </div>
                )}

                {/* Main Chest Motif layout */}
                {textPosition === 'chest' && (
                  <div className="space-y-3 transform -translate-y-4 flex flex-col items-center">
                    
                    {/* SVG Motif Rendering */}
                    <div className="drop-shadow-sm flex items-center justify-center">
                      {renderMotifSVG(textColor)}
                    </div>

                    {/* Custom Text input rendering in real-time */}
                    {customText && (
                      <p 
                        style={{ fontFamily: selectedFont.id, color: textColor }}
                        className="text-lg md:text-xl font-extrabold uppercase tracking-widest drop-shadow-sm truncate max-w-[180px]"
                      >
                        {customText}
                      </p>
                    )}
                  </div>
                )}
                
              </div>
            ) : (
              // Back View layout
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-12 text-center">
                {textPosition === 'back' ? (
                  <div className="space-y-4 transform -translate-y-6 flex flex-col items-center">
                    <p 
                      style={{ fontFamily: selectedFont.id, color: textColor }}
                      className="text-base font-extrabold uppercase tracking-widest"
                    >
                      {customText || 'VANAKKAM'}
                    </p>
                    <div className="opacity-50">
                      {renderMotifSVG(textColor)}
                    </div>
                  </div>
                ) : (
                  <span className="text-[10px] font-display font-semibold uppercase text-white/55">
                    Blank Back Canvas
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Canvas Bottom Specs bar */}
          <div className="w-full bg-brand-surface-low rounded-2xl p-4 flex justify-between items-center text-xs font-semibold text-brand-charcoal/60">
            <div>
              <p className="text-[10px] uppercase font-bold text-brand-charcoal/40">Fabric Blend</p>
              <p className="text-brand-charcoal font-bold">100% Cotton Organic</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-brand-charcoal/40">Factory Point</p>
              <p className="text-brand-teal font-bold">Tirupur Facility</p>
            </div>
          </div>

        </div>

        {/* Right Column: Dynamic Configuration Panel */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Section 1: Apparel base choice */}
          <div className="bg-white border border-brand-outline-variant/30 rounded-3xl p-6 md:p-8 shadow-sm space-y-4">
            <div className="flex gap-2 items-center text-brand-teal">
              <Layers size={18} />
              <h3 className="font-display font-extrabold text-lg text-brand-charcoal">1. Select Base Silhouette</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                'Premium Custom Crewneck',
                'Elite Corporate Polo',
                'Championship Sports Jersey',
                'Vibrant Event Crewneck'
              ].map((style) => (
                <button
                  key={style}
                  onClick={() => setApparelType(style)}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between h-24 transition-all cursor-pointer ${
                    apparelType === style
                      ? 'border-brand-saffron bg-brand-saffron/5 shadow-xs'
                      : 'border-brand-outline-variant/35 bg-transparent hover:border-brand-saffron'
                  }`}
                >
                  <span className="text-xs font-display font-bold text-brand-charcoal leading-snug">
                    {style}
                  </span>
                  <span className="text-[10px] text-brand-teal font-extrabold font-sans">
                    ₹{style.includes('Polo') ? '650' : style.includes('Jersey') ? '550' : '320'}/pc
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Apparel color choice */}
          <div className="bg-white border border-brand-outline-variant/30 rounded-3xl p-6 md:p-8 shadow-sm space-y-4">
            <div className="flex gap-2 items-center text-brand-teal">
              <Palette size={18} />
              <h3 className="font-display font-extrabold text-lg text-brand-charcoal">2. Select Fabric Dye</h3>
            </div>
            
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
              {CUSTOMIZER_COLORS.map((color) => {
                const isSelected = selectedColor.name === color.name;
                return (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`aspect-square rounded-full border flex items-center justify-center transition-all cursor-pointer relative ${
                      isSelected 
                        ? 'border-brand-teal scale-110 shadow-md ring-2 ring-brand-teal-light' 
                        : 'border-brand-outline-variant/30 hover:scale-105'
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

          {/* Section 3: Art & Motifs choice */}
          <div className="bg-white border border-brand-outline-variant/30 rounded-3xl p-6 md:p-8 shadow-sm space-y-4">
            <div className="flex gap-2 items-center text-brand-teal">
              <Shield size={18} />
              <h3 className="font-display font-extrabold text-lg text-brand-charcoal">3. Add Traditional Motif</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DESIGN_MOTIFS.map((motif) => {
                const isSelected = selectedMotif.id === motif.id;
                return (
                  <button
                    key={motif.id}
                    onClick={() => setSelectedMotif(motif)}
                    className={`p-4 rounded-xl border text-left space-y-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-brand-saffron bg-brand-saffron/5'
                        : 'border-brand-outline-variant/35 bg-transparent hover:border-brand-saffron'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-display text-sm font-bold text-brand-charcoal">
                        {motif.name}
                      </span>
                      {isSelected && <span className="w-2 h-2 rounded-full bg-brand-saffron block" />}
                    </div>
                    <p className="text-xs text-brand-charcoal/60 leading-relaxed font-sans">
                      {motif.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 4: Lettering & Custom embroidery */}
          <div className="bg-white border border-brand-outline-variant/30 rounded-3xl p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex gap-2 items-center text-brand-teal">
              <Type size={18} />
              <h3 className="font-display font-extrabold text-lg text-brand-charcoal">4. Add Custom Lettering</h3>
            </div>

            <div className="space-y-4">
              {/* Text Input */}
              <div className="group">
                <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/50 mb-1 block">Custom Lettering Text</label>
                <input 
                  type="text" 
                  maxLength={24}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Enter print text, e.g. VANAKKAM"
                  className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-4 py-3 text-sm font-display font-bold uppercase tracking-wider text-brand-charcoal"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Font choice */}
                <div>
                  <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/50 mb-1.5 block">Select Font Style</label>
                  <select
                    value={selectedFont.id}
                    onChange={(e) => {
                      const font = BRAND_FONTS.find(f => f.id === e.target.value);
                      if (font) setSelectedFont(font);
                    }}
                    className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-3 py-2 text-xs font-sans text-brand-charcoal"
                  >
                    {BRAND_FONTS.map(f => (
                      <option key={f.id} value={f.id}>{f.name}</option>
                    ))}
                  </select>
                </div>

                {/* Print location */}
                <div>
                  <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/50 mb-1.5 block">Print Placement</label>
                  <select
                    value={textPosition}
                    onChange={(e) => setTextPosition(e.target.value as any)}
                    className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-3 py-2 text-xs font-sans text-brand-charcoal"
                  >
                    <option value="chest">Chest Center Print</option>
                    <option value="back">Large Back print</option>
                    <option value="sleeve">Outer Sleeve Accent</option>
                  </select>
                </div>

                {/* Ink Color */}
                <div>
                  <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/50 mb-1.5 block">Ink Dye Color</label>
                  <div className="flex gap-1.5 pt-1">
                    {['#ffffff', '#ff9933', '#1c1b1b', '#096969', '#004d65'].map((colorHex) => {
                      const isActive = textColor === colorHex;
                      return (
                        <button
                          key={colorHex}
                          onClick={() => setTextColor(colorHex)}
                          className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                            isActive ? 'ring-2 ring-brand-teal scale-110' : 'border-brand-outline-variant/50 hover:scale-105'
                          }`}
                          style={{ backgroundColor: colorHex }}
                          title={colorHex}
                        >
                          {isActive && <Check size={10} className={colorHex === '#ffffff' ? 'text-brand-charcoal' : 'text-white'} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 5: Bulk pricing estimator & action bars */}
          <div className="bg-brand-surface-low rounded-3xl p-6 md:p-8 border border-brand-outline-variant/30 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <span className="font-display text-xs font-extrabold uppercase tracking-widest text-brand-charcoal/60 block">Configure Batch Size</span>
                <p className="text-xs text-brand-charcoal/50 leading-tight">MOQ 10 pcs starting batch size.</p>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setBulkQuantity(q => Math.max(10, q - 10))}
                  className="w-10 h-10 rounded-xl bg-white text-brand-charcoal flex items-center justify-center border border-brand-outline-variant/30 font-bold cursor-pointer"
                >
                  -
                </button>
                <input 
                  type="number"
                  min={10}
                  step={10}
                  value={bulkQuantity}
                  onChange={(e) => setBulkQuantity(Math.max(10, parseInt(e.target.value) || 10))}
                  className="w-20 bg-white border border-brand-outline-variant/30 rounded-xl py-2 text-center font-display font-extrabold text-sm"
                />
                <button 
                  onClick={() => setBulkQuantity(q => q + 10)}
                  className="w-10 h-10 rounded-xl bg-white text-brand-charcoal flex items-center justify-center border border-brand-outline-variant/30 font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Price breakdown block */}
            <div className="bg-white rounded-2xl p-4 border border-brand-outline-variant/20 space-y-2">
              <div className="flex justify-between text-xs text-brand-charcoal/60">
                <span>Apparel Base (₹{currentPricePerItem}/pc):</span>
                <span>₹{(currentPricePerItem * bulkQuantity).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs text-brand-teal font-extrabold">
                <span>Volume Discount Applied ({Math.round(discountRate*100)}% off):</span>
                <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="border-t border-brand-outline-variant/10 pt-2 flex justify-between font-display text-base font-extrabold text-brand-charcoal">
                <span>Dynamic Est. Contract Total:</span>
                <span className="text-brand-teal">₹{finalEstimate.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {saveSuccess && (
              <div className="bg-brand-teal-light/50 border border-brand-teal text-brand-teal-dark px-4 py-3 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-2">
                <CheckCircle2 size={16} /> Mockup design saved successfully to your Profile custom locker!
              </div>
            )}

            {/* Bottom Actions Row */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleSaveDesignClick}
                disabled={isSaving}
                className="w-full sm:w-1/2 bg-white border border-brand-teal text-brand-teal hover:bg-brand-teal-light/20 font-display font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSaving ? 'Saving...' : 'Save design to locker'}
              </button>
              <button
                onClick={() => setShowQuoteModal(true)}
                className="w-full sm:w-1/2 bg-brand-teal hover:bg-brand-teal-dark text-white font-display font-bold text-xs uppercase tracking-widest py-4 rounded-xl shadow-lg shadow-brand-teal/25 transition-all text-center cursor-pointer"
              >
                Submit Design Quote &rarr;
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Quote Submission Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 max-w-md w-full border border-brand-outline-variant/20 shadow-2xl space-y-6 relative"
          >
            <button 
              onClick={() => setShowQuoteModal(false)}
              className="absolute top-4 right-4 bg-brand-surface-low hover:bg-brand-outline-variant/30 text-brand-charcoal p-1.5 rounded-full cursor-pointer"
            >
              <X size={16} />
            </button>

            <div className="space-y-2">
              <h3 className="font-display font-extrabold text-xl text-brand-charcoal">
                Submit Design Inquiry
              </h3>
              <p className="text-xs text-brand-charcoal/60 leading-relaxed">
                Connect your custom mockup <b>({apparelType} - {selectedColor.name})</b> straight to our factory scheduling queue for a formal B2B contract quote.
              </p>
            </div>

            {quoteSuccess ? (
              <div className="p-6 bg-brand-teal-light/50 border border-brand-teal text-brand-teal-dark rounded-2xl text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-brand-teal text-white flex items-center justify-center mx-auto shadow-sm">
                  <Check size={20} />
                </div>
                <h4 className="font-display font-bold">Inquiry Sent Successfully!</h4>
                <p className="text-[11px] text-brand-charcoal/70 leading-normal">
                  Our Tirupur manager has logged this custom design along with your contact preferences. View tracking status inside your <b>Profile History</b>!
                </p>
              </div>
            ) : (
              <form onSubmit={handleB2bInquirySubmit} className="space-y-4">
                <div className="group">
                  <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/50 mb-1 block">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={b2bForm.name}
                    onChange={(e) => setB2bForm({ ...b2bForm, name: e.target.value })}
                    placeholder="Bharani Microsoft"
                    className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>

                <div className="group">
                  <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/50 mb-1 block">Contact Email</label>
                  <input 
                    type="email" 
                    required
                    value={b2bForm.email}
                    onChange={(e) => setB2bForm({ ...b2bForm, email: e.target.value })}
                    placeholder="bharanimicrosoft@gmail.com"
                    className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>

                <div className="group">
                  <label className="font-display text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal/50 mb-1 block">Custom Manufacturing Notes</label>
                  <textarea 
                    rows={3}
                    value={b2bForm.message}
                    onChange={(e) => setB2bForm({ ...b2bForm, message: e.target.value })}
                    placeholder="Specify sizing ratios, customized tags, neck trims, or packing requirements."
                    className="w-full bg-brand-surface-low border border-brand-outline-variant/40 focus:border-brand-teal focus:ring-0 rounded-xl px-4 py-2.5 text-xs font-sans resize-none"
                  />
                </div>

                <div className="pt-2 flex gap-3 text-xs font-display font-bold uppercase">
                  <button
                    type="button"
                    onClick={() => setShowQuoteModal(false)}
                    className="w-1/2 py-3 border border-brand-outline-variant/40 text-brand-charcoal text-center rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-3 bg-brand-saffron text-brand-saffron-dark text-center rounded-xl cursor-pointer"
                  >
                    Submit Draft
                  </button>
                </div>
              </form>
            )}

          </motion.div>
        </div>
      )}

    </div>
  );
}
