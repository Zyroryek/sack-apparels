/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { User, Archive, ClipboardList, Trash2, ArrowUpRight, HelpCircle, CheckCircle } from 'lucide-react';
import { CustomDesign, OrderInquiry } from '../types';

interface ProfileScreenProps {
  savedDesigns: CustomDesign[];
  inquiryHistory: OrderInquiry[];
  onDeleteDesign: (id: string) => void;
  onLoadDesignIntoStudio: (design: CustomDesign) => void;
  onDeleteInquiry: (id: string) => void;
}

export default function ProfileScreen({
  savedDesigns,
  inquiryHistory,
  onDeleteDesign,
  onLoadDesignIntoStudio,
  onDeleteInquiry
}: ProfileScreenProps) {
  
  // Custom helper to render dynamic greeting based on current local hours
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good Morning';
    if (hours < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div id="profile-screen-root" className="w-full px-4 md:px-12 max-w-7xl mx-auto py-8 space-y-12">
      
      {/* Profile Overview Card */}
      <section className="bg-brand-teal text-white rounded-3xl p-6 md:p-10 shadow-lg border border-brand-teal-dark relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        {/* Soft geometric styling */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-brand-teal-dark/30 blur-2xl pointer-events-none" />
        
        <div className="flex items-center gap-5 relative z-10">
          <div className="w-16 h-16 rounded-full bg-white text-brand-teal flex items-center justify-center font-display text-2xl font-extrabold shadow-md shrink-0">
            BM
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-display uppercase tracking-widest text-brand-teal-light font-bold">
              {getGreeting()}, Welcome Back
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">
              Bharani Microsoft
            </h2>
            <p className="text-xs text-white/85">
              Acct ID: sack-tn-4258546a | Email: bharanimicrosoft@gmail.com
            </p>
          </div>
        </div>

        <div className="flex gap-3 relative z-10 text-xs font-display font-bold uppercase tracking-wider">
          <div className="bg-brand-teal-dark/40 border border-brand-teal-light/20 px-4 py-2.5 rounded-xl">
            <p className="text-[10px] text-brand-teal-light uppercase font-bold">Saved Mockups</p>
            <p className="text-lg font-extrabold">{savedDesigns.length} Locker Items</p>
          </div>
          <div className="bg-brand-teal-dark/40 border border-brand-teal-light/20 px-4 py-2.5 rounded-xl">
            <p className="text-[10px] text-brand-teal-light uppercase font-bold">B2B Inquiries</p>
            <p className="text-lg font-extrabold">{inquiryHistory.length} Total Drafts</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Locker saved designs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex gap-2.5 items-center text-brand-charcoal">
            <Archive className="text-brand-teal" size={20} />
            <h3 className="font-display text-xl font-bold tracking-tight">My Saved Locker</h3>
          </div>

          {savedDesigns.length === 0 ? (
            <div className="bg-white border border-brand-outline-variant/30 rounded-3xl p-10 text-center space-y-3">
              <Archive size={40} className="mx-auto text-brand-charcoal/20" />
              <p className="text-brand-charcoal/60 text-sm font-semibold">Your Design Locker is empty.</p>
              <p className="text-brand-charcoal/40 text-xs leading-normal">
                Use the customizer in the <b>Create Studio</b> tab to create bespoke designs and lock them to your profile.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {savedDesigns.map((design) => (
                <div 
                  key={design.id}
                  className="bg-white border border-brand-outline-variant/25 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all flex justify-between items-center gap-4 relative group"
                >
                  <div className="flex items-center gap-4">
                    {/* Tiny visual badge frame of design color */}
                    <div 
                      className="w-12 h-12 rounded-xl border border-brand-outline-variant/20 flex items-center justify-center shadow-xs text-[10px] font-bold"
                      style={{ backgroundColor: design.colorHex }}
                    >
                      <span className={design.colorHex === '#ffffff' ? 'text-brand-charcoal' : 'text-white'}>
                        Sack
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-display text-sm font-bold text-brand-charcoal leading-snug line-clamp-1">
                        {design.apparelType}
                      </h4>
                      <p className="text-[10px] text-brand-charcoal/50 uppercase font-semibold">
                        Motif: {design.motif} / Lettering: {design.text || 'None'}
                      </p>
                      <p className="text-[10px] text-brand-teal font-extrabold">
                        Draft Qty: {design.quantity} pcs
                      </p>
                    </div>
                  </div>

                  {/* Actions Drawer */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onLoadDesignIntoStudio(design)}
                      className="p-2 bg-brand-surface-low hover:bg-brand-teal-light text-brand-teal rounded-lg transition-colors cursor-pointer"
                      title="Reload into Studio"
                    >
                      <ArrowUpRight size={16} />
                    </button>
                    <button
                      onClick={() => onDeleteDesign(design.id)}
                      className="p-2 bg-brand-surface-low hover:bg-red-50 text-brand-charcoal/40 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                      title="Delete Mockup"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column: Submitted B2B inquiries & statuses */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex gap-2.5 items-center text-brand-charcoal">
            <ClipboardList className="text-brand-teal" size={20} />
            <h3 className="font-display text-xl font-bold tracking-tight">Active Inquiries &amp; Quotes</h3>
          </div>

          {inquiryHistory.length === 0 ? (
            <div className="bg-white border border-brand-outline-variant/30 rounded-3xl p-10 text-center space-y-3">
              <ClipboardList size={40} className="mx-auto text-brand-charcoal/20" />
              <p className="text-brand-charcoal/60 text-sm font-semibold">No active inquiry history found.</p>
              <p className="text-brand-charcoal/40 text-xs leading-normal">
                Draft quotes in the <b>Shop catalog</b> or dispatch designs from the <b>Create customizer</b>. Your contract proposals will track here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {inquiryHistory.map((inquiry) => (
                <div 
                  key={inquiry.id}
                  className="bg-white border border-brand-outline-variant/30 rounded-3xl p-6 shadow-sm hover:border-brand-teal transition-all space-y-4"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-display font-extrabold uppercase tracking-widest text-brand-charcoal/40">
                        INQUIRY ID: {inquiry.id} / {inquiry.createdAt}
                      </span>
                      <h4 className="font-display text-lg font-extrabold text-brand-charcoal">
                        {inquiry.apparelName || 'B2B Custom Procurement Draft'}
                      </h4>
                      <p className="text-xs text-brand-charcoal/60 leading-relaxed font-sans max-w-xl line-clamp-2">
                        {inquiry.message}
                      </p>
                    </div>

                    {/* Status Tracking badge layout */}
                    <div className="flex flex-col items-end shrink-0 space-y-1">
                      <span className="px-3 py-1 rounded-full text-[10px] font-display font-extrabold uppercase tracking-wider bg-brand-teal-light text-brand-teal-dark flex items-center gap-1">
                        <CheckCircle size={10} /> {inquiry.status}
                      </span>
                      <button 
                        onClick={() => onDeleteInquiry(inquiry.id)}
                        className="text-[10px] text-brand-charcoal/40 hover:text-red-600 uppercase font-bold tracking-wider pt-2 cursor-pointer"
                      >
                        Delete Draft
                      </button>
                    </div>
                  </div>

                  <div className="bg-brand-surface-low rounded-2xl p-4 flex justify-between items-center text-xs font-semibold text-brand-charcoal/60">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-brand-charcoal/40">Total Contract Batch</p>
                      <p className="text-brand-charcoal font-extrabold">{inquiry.quantity} Units ordered</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase font-bold text-brand-charcoal/40">Estimated Contract Total</p>
                      <p className="text-brand-teal font-extrabold text-sm">₹{inquiry.totalEstimate.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Mini Help F.A.Q component to enrich layout */}
      <section className="bg-brand-surface-low rounded-3xl p-6 md:p-8 border border-brand-outline-variant/30 space-y-4">
        <h4 className="font-display text-base font-extrabold text-brand-charcoal flex items-center gap-2">
          <HelpCircle size={18} className="text-brand-teal" /> Tirupur Customer Service Guidelines
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-brand-charcoal/70 font-sans leading-relaxed">
          <div className="space-y-1">
            <p className="font-bold text-brand-charcoal">What is the Minimum Order Quantity (MOQ)?</p>
            <p>Our standard manufacturing minimum starts at 10 items for custom logos, and 50 items for fully bespoke dyed knit sportswear styles.</p>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-brand-charcoal">Are there bulk price discounts?</p>
            <p>Yes. Submitting orders over 200 items applies an automatic 15% discount. Orders over 500 items receive an automatic 25% discount.</p>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-brand-charcoal">What is the typical shipping timeline?</p>
            <p>Standard B2B delivery to Chennai, Coimbatore, and Tamil Nadu centers takes 3-4 weeks. expedited and rush operations are negotiable.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
