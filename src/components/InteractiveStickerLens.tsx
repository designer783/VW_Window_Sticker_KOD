import React, { useState } from 'react';
import { Eye, FileText, CheckCircle2, ShieldCheck, Zap, Download, Layers } from 'lucide-react';

interface InteractiveStickerLensProps {
  onOpenSampleModal: () => void;
}

export const InteractiveStickerLens: React.FC<InteractiveStickerLensProps> = ({ onOpenSampleModal }) => {
  const [viewMode, setViewMode] = useState<'sticker' | 'specs'>('sticker');

  return (
    <div className="ref-card p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between h-full bg-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#DFE4E8]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#001E50] text-[#F4F6F8] flex items-center justify-center font-serif text-sm">
            *
          </div>
          <div>
            <span className="text-xs font-serif font-semibold text-[#001E50] block">Volkswagen Monroney Specification</span>
            <span className="text-[11px] text-[#6B7A99] font-mono">2022 VW Arteon · WVWSR7AN3NE011974</span>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="inline-flex bg-[#DFE4E8] p-1 rounded-full border border-[#DFE4E8]">
          <button
            type="button"
            onClick={() => setViewMode('sticker')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              viewMode === 'sticker'
                ? 'bg-[#001E50] text-[#F4F6F8] shadow-xs'
                : 'text-[#6B7A99] hover:text-[#001E50]'
            }`}
          >
            Factory Sticker
          </button>
          <button
            type="button"
            onClick={() => setViewMode('specs')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              viewMode === 'specs'
                ? 'bg-[#001E50] text-[#F4F6F8] shadow-xs'
                : 'text-[#6B7A99] hover:text-[#001E50]'
            }`}
          >
            Factory Options
          </button>
        </div>
      </div>

      {viewMode === 'sticker' ? (
        <div 
          onClick={onOpenSampleModal}
          className="bg-[#F4F6F8] rounded-2xl p-3 sm:p-4 border border-[#DFE4E8] cursor-pointer hover:border-[#00B0F0] transition-all relative group/inner overflow-hidden flex items-center justify-center min-h-[320px]"
        >
          <div className="absolute inset-0 bg-[#001E50]/60 backdrop-blur-[2px] opacity-0 group-hover/inner:opacity-100 transition-all duration-200 rounded-2xl flex flex-col items-center justify-center gap-2 z-10">
            <span className="btn-primary text-xs py-2.5 px-5 gap-2 !bg-[#00B0F0] !text-[#001E50]">
              <Eye className="w-3.5 h-3.5" /> View HD Volkswagen Sticker
            </span>
            <span className="text-[11px] text-white/90 font-serif">Click to enlarge 1:1 Factory Monroney Archive</span>
          </div>
          <img 
            src="/vw-window-sticker-sample.png" 
            alt="Authentic 2022 Volkswagen Arteon Factory Monroney Window Sticker Preview"
            className="w-full h-auto max-h-[340px] rounded-xl object-contain border border-[#DFE4E8]"
          />
        </div>
      ) : (
        <div className="bg-[#F4F6F8] rounded-2xl p-5 border border-[#DFE4E8] space-y-3.5 min-h-[320px] font-sans">
          <div className="flex justify-between items-center pb-2 border-b border-[#DFE4E8]">
            <span className="text-xs font-serif font-semibold text-[#001E50] uppercase tracking-wider">Volkswagen Factory Options</span>
            <span className="text-[10px] font-mono bg-[#DFE4E8] text-[#001E50] px-2.5 py-0.5 rounded-full font-bold">100% VW OEM MATCH</span>
          </div>
          
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-white p-3 rounded-xl border border-[#DFE4E8]">
              <span className="text-[#6B7A99] block text-[10px] uppercase font-mono">Base MSRP</span>
              <span className="font-serif-luxury font-medium text-[#001E50] text-base">$40,750.00</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#DFE4E8]">
              <span className="text-[#6B7A99] block text-[10px] uppercase font-mono">Total Vehicle Price</span>
              <span className="font-serif-luxury font-medium text-[#001E50] text-base">$43,950.00</span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center p-2.5 bg-white rounded-xl border border-[#DFE4E8]">
              <div>
                <span className="font-medium text-[#001E50] block">Arteon MDO Package</span>
                <span className="text-[10px] text-[#6B7A99] font-mono">Deep Black Pearl exterior finish</span>
              </div>
              <span className="font-mono text-[#001E50] font-semibold">+$645.00</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-white rounded-xl border border-[#DFE4E8]">
              <div>
                <span className="font-medium text-[#001E50] block">Extended Range Remote Start</span>
                <span className="text-[10px] text-[#6B7A99] font-mono">Key fob remote engine start system</span>
              </div>
              <span className="font-mono text-[#001E50] font-semibold">+$525.00</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-white rounded-xl border border-[#DFE4E8]">
              <div>
                <span className="font-medium text-[#001E50] block">Rubber Mats Kit & Protection Plate</span>
                <span className="text-[10px] text-[#6B7A99] font-mono">All-weather floor mats & Bumperdillo shield</span>
              </div>
              <span className="font-mono text-[#001E50] font-semibold">+$435.00</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer Info Strip */}
      <div className="mt-4 pt-3 border-t border-[#DFE4E8] flex items-center justify-between text-xs text-[#6B7A99]">
        <span className="flex items-center gap-1.5 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-[#00B0F0]" />
          Volkswagen AG Factory Production Records
        </span>
        <button 
          onClick={onOpenSampleModal}
          className="text-[#001E50] hover:text-[#00B0F0] font-semibold text-xs cursor-pointer transition-colors"
        >
          Enlarge Monroney PDF →
        </button>
      </div>
    </div>
  );
};
