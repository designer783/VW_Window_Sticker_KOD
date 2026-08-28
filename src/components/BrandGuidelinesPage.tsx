import React, { useState } from 'react';
import { 
  Palette, Type, Layout, Square, Layers, ShieldCheck, Check, Copy, Sparkles, 
  ArrowLeft, Search, CheckCircle2, AlertCircle, Info, ChevronRight, Scan, 
  ExternalLink, Sliders, Hash, Lock, RefreshCw, Send, HelpCircle, Star, Zap
} from 'lucide-react';

interface BrandGuidelinesPageProps {
  onNavigateHome: () => void;
}

export const BrandGuidelinesPage: React.FC<BrandGuidelinesPageProps> = ({ onNavigateHome }) => {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [demoVin, setDemoVin] = useState('1G1Y82D4XP5123456');
  const [demoCheckbox, setDemoCheckbox] = useState(true);
  const [demoRadio, setDemoRadio] = useState('option1');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(text);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const brandColors = [
    { name: 'Canvas Base', hex: '#F2F0F4', rgb: 'rgb(242, 240, 244)', role: 'Atmospheric page background canvas (silver-gray)', variable: '--canvas-base' },
    { name: 'Card Surface', hex: '#FFFFFF', rgb: 'rgb(255, 255, 255)', role: 'Standard content card surfaces, search bar, modals', variable: '--canvas-card' },
    { name: 'Text Primary', hex: '#0D0D0D', rgb: 'rgb(13, 13, 13)', role: 'Primary page headlines, H1/H2 titles, primary CTAs', variable: '--text-primary' },
    { name: 'Text Secondary', hex: '#6B6B6B', rgb: 'rgb(107, 107, 107)', role: 'Paragraph body text, descriptions, secondary copy', variable: '--text-secondary' },
    { name: 'Text Muted', hex: '#9B9B9B', rgb: 'rgb(155, 155, 155)', role: 'Labels, captions, technical counters, placeholders', variable: '--text-muted' },
    { name: 'Accent Coral Bloom', hex: '#E8543A', rgb: 'rgb(232, 84, 58)', role: 'Atmospheric mesh top-right ambient background glow', variable: '--accent-coral' },
    { name: 'Card Border', hex: '#EAEAEA', rgb: 'rgba(0, 0, 0, 0.05)', role: 'Hairline card outline border (1px solid)', variable: '--border-card' },
    { name: 'Badge Pill Fill', hex: '#FAFAFA', rgb: 'rgba(255, 255, 255, 0.92)', role: 'Eyebrow announcement badges, active filter tabs', variable: '--badge-bg' }
  ];

  return (
    <div className="min-h-screen bg-editorial-mesh text-[#0D0D0D] font-sans pb-24 animate-fadeIn">
      
      {/* Top Sticky Bar */}
      <div className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-black/[0.05]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 h-[60px] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 hover:bg-[#0D0D0D] hover:text-white transition-colors text-xs font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to App</span>
            </button>
            <div className="h-4 w-px bg-black/10 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="icon-circle w-7 h-7 text-xs">
                <Palette className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#0D0D0D] tracking-tight leading-none">
                  Brand Guidelines & UI System
                </div>
                <div className="text-[10px] font-mono text-[#9B9B9B] mt-0.5">
                  REFERENCE DESIGN SYSTEM SPECIFICATION v3.0
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex px-3 py-1 rounded-full bg-[#0D0D0D] text-white text-[11px] font-semibold tracking-wide">
              TopApps Design Authority
            </span>
          </div>
        </div>
      </div>

      {/* Page Content Container */}
      <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 pt-10 space-y-16">

        {/* SECTION 1: SYSTEM OVERVIEW & FOUNDATIONS */}
        <section id="overview" className="space-y-6">
          <div className="ref-card p-8 sm:p-12 relative overflow-hidden">
            <div className="announce-badge mb-4">
              <span className="w-4 h-4 rounded-full bg-[#0D0D0D] flex items-center justify-center shrink-0">
                <Zap className="w-2.5 h-2.5 text-white fill-white" />
              </span>
              <span>Design Architecture & Visual Hierarchy</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-medium text-[#0D0D0D] mb-4 font-display tracking-tight leading-tight">
              Window Sticker UI Design System
            </h1>
            
            <p className="text-[#6B6B6B] text-base sm:text-lg max-w-3xl leading-relaxed mb-8">
              This design system establishes the visual hierarchy, color palette, typography scale, spacing tokens, and component library derived directly from the reference design system.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-black/[0.02] border border-black/[0.06]">
                <div className="text-[#9B9B9B] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Atmospheric Canvas</div>
                <div className="text-[#0D0D0D] font-semibold text-base mb-1">Silver-Gray + Coral Mesh</div>
                <div className="text-[#6B6B6B] text-xs leading-relaxed">Soft diffuse gradient background with rich coral bloom in the top-right quadrant.</div>
              </div>

              <div className="p-5 rounded-2xl bg-black/[0.02] border border-black/[0.06]">
                <div className="text-[#9B9B9B] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Card Architecture</div>
                <div className="text-[#0D0D0D] font-semibold text-base mb-1">Pure White Cards</div>
                <div className="text-[#6B6B6B] text-xs leading-relaxed">20px rounded cards (`border-radius: 1.25rem`), subtle drop shadows, hairline border.</div>
              </div>

              <div className="p-5 rounded-2xl bg-black/[0.02] border border-black/[0.06]">
                <div className="text-[#9B9B9B] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">CTA Hierarchy</div>
                <div className="text-[#0D0D0D] font-semibold text-base mb-1">Black Pill Buttons</div>
                <div className="text-[#6B6B6B] text-xs leading-relaxed">Primary CTAs use `#0D0D0D` black pills with white text and smooth micro-hover lifts.</div>
              </div>

              <div className="p-5 rounded-2xl bg-black/[0.02] border border-black/[0.06]">
                <div className="text-[#9B9B9B] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Navigation</div>
                <div className="text-[#0D0D0D] font-semibold text-base mb-1">Transparent Compact Header</div>
                <div className="text-[#6B6B6B] text-xs leading-relaxed">60px height, backdrop blur, asterisk brand mark, no heavy colored action buttons.</div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: COLOR TOKENS */}
        <section id="colors" className="space-y-6">
          <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
            <div>
              <div className="btn-black-pill mb-2">
                Color Palette
              </div>
              <h2 className="section-label text-2xl sm:text-3xl">
                Design System Color Tokens
              </h2>
            </div>
            {copiedColor && (
              <span className="px-3 py-1.5 bg-[#0D0D0D] text-white text-xs font-mono font-semibold rounded-full flex items-center gap-1.5 animate-fadeIn">
                <Check className="w-3.5 h-3.5" /> Copied {copiedColor}!
              </span>
            )}
          </div>

          <p className="text-[#6B6B6B] text-sm sm:text-base max-w-3xl">
            Click any color card below to copy its HEX value directly to your clipboard.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {brandColors.map((color) => (
              <div
                key={color.name}
                onClick={() => copyToClipboard(color.hex)}
                className="ref-card p-5 cursor-pointer transition-all group"
              >
                <div 
                  className="h-24 rounded-xl w-full mb-4 border border-black/[0.06] relative overflow-hidden flex flex-col justify-between p-3"
                  style={{ backgroundColor: color.hex }}
                >
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded self-start bg-black/40 text-white backdrop-blur-xs">
                    {color.variable}
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-white/90 text-[#0D0D0D]">
                      {color.hex}
                    </span>
                    <Copy className="w-3.5 h-3.5 text-black/60 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                <h3 className="text-sm font-semibold text-[#0D0D0D] mb-0.5">{color.name}</h3>
                <div className="text-[11px] font-mono text-[#9B9B9B] mb-2">{color.rgb}</div>
                <p className="text-xs text-[#6B6B6B] leading-snug">{color.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: TYPOGRAPHY SCALE */}
        <section id="typography" className="space-y-6">
          <div className="border-b border-black/[0.06] pb-4">
            <div className="btn-black-pill mb-2">
              Typographic System
            </div>
            <h2 className="section-label text-2xl sm:text-3xl">
              Type Scale & Hierarchy
            </h2>
          </div>

          <div className="ref-card p-6 sm:p-10 space-y-8">
            
            {/* H1 */}
            <div className="border-b border-black/[0.06] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#9B9B9B] mb-2">
                <span className="px-2 py-0.5 rounded-full bg-black/[0.04] text-[#0D0D0D] font-semibold">H1 — Hero Headline</span>
                <span>Plus Jakarta Sans · 72px–82px / 40px Mobile · Weight 500–600 · Line-Height 1.0</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium text-[#0D0D0D] font-display tracking-tight">
                Get the Window Sticker You Need by VIN
              </h1>
            </div>

            {/* H2 */}
            <div className="border-b border-black/[0.06] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#9B9B9B] mb-2">
                <span className="px-2 py-0.5 rounded-full bg-black/[0.04] text-[#0D0D0D] font-semibold">H2 — Section Headline</span>
                <span>Plus Jakarta Sans · 22px–28px · Weight 500–600 · Line-Height 1.15</span>
              </div>
              <h2 className="section-label text-2xl sm:text-3xl">
                Explore the Monroney Archive
              </h2>
            </div>

            {/* H3 */}
            <div className="border-b border-black/[0.06] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#9B9B9B] mb-2">
                <span className="px-2 py-0.5 rounded-full bg-black/[0.04] text-[#0D0D0D] font-semibold">H3 — Card / Subheading</span>
                <span>Plus Jakarta Sans · 18px–20px · Weight 600 · Line-Height 1.25</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#0D0D0D]">
                Z51 Performance Package & Magnetic Selective Ride Control
              </h3>
            </div>

            {/* Standard Body */}
            <div className="border-b border-black/[0.06] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#9B9B9B] mb-2">
                <span className="px-2 py-0.5 rounded-full bg-black/[0.04] text-[#0D0D0D] font-semibold">Body Regular — Standard Copy</span>
                <span>Plus Jakarta Sans · 16px Desktop / 14px Mobile · Weight 400 · Line-Height 1.5</span>
              </div>
              <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                A GM window sticker (Monroney label) is the official factory disclosure document generated at the assembly plant. It details exact original base MSRP, installed optional packages, exterior/interior color codes, and fuel economy.
              </p>
            </div>

            {/* Technical Labels & Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <div className="text-xs font-mono text-[#9B9B9B] mb-2">Eyebrow Badge (`announce-badge`)</div>
                <div className="announce-badge">
                  <span className="w-4 h-4 rounded-full bg-[#0D0D0D] flex items-center justify-center shrink-0">
                    <Zap className="w-2.5 h-2.5 text-white fill-white" />
                  </span>
                  <span>Official Monroney Archive</span>
                </div>
              </div>

              <div>
                <div className="text-xs font-mono text-[#9B9B9B] mb-2">Keyboard Shortcut Badge (`kbd-badge`)</div>
                <div className="kbd-badge">
                  <span className="font-mono text-xs">⌘</span>
                  <span>Search</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 4: BUTTON SYSTEM */}
        <section id="buttons" className="space-y-6">
          <div className="border-b border-black/[0.06] pb-4">
            <div className="btn-black-pill mb-2">
              Button System
            </div>
            <h2 className="section-label text-2xl sm:text-3xl">
              Button Hierarchy & CTA Tokens
            </h2>
          </div>

          <div className="ref-card p-6 sm:p-8 space-y-8">
            
            {/* Primary & Secondary */}
            <div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#9B9B9B] mb-4">
                Button Styles (Height: 40px - 44px)
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className="btn-primary">
                  <span>Primary Black Pill</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button type="button" className="btn-secondary">
                  <span>Secondary Outline Pill</span>
                </button>

                <button type="button" className="btn-black-pill">
                  <span>Eyebrow Pill</span>
                </button>

                <button type="button" className="filter-tab-active">
                  <span>Filter Active</span>
                </button>

                <button type="button" className="filter-tab-selected">
                  <span>Filter Selected</span>
                </button>
              </div>
            </div>

            {/* States */}
            <div className="pt-6 border-t border-black/[0.06]">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#9B9B9B] mb-4">
                Interactive States
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className="btn-primary opacity-50 cursor-not-allowed" disabled>
                  <span>Disabled State</span>
                </button>

                <button type="button" className="btn-primary">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Loading...</span>
                </button>

                <div className="flex items-center gap-1.5 p-1 bg-black/[0.04] rounded-full border border-black/[0.06]">
                  <button type="button" className="px-3.5 py-1 bg-[#0D0D0D] text-white rounded-full text-xs font-semibold shadow-xs">
                    Active Tab
                  </button>
                  <button type="button" className="px-3.5 py-1 text-[#6B6B6B] text-xs font-semibold hover:text-[#0D0D0D]">
                    Inactive Tab
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 5: FORMS & INPUTS */}
        <section id="forms" className="space-y-6">
          <div className="border-b border-black/[0.06] pb-4">
            <div className="btn-black-pill mb-2">
              Form System
            </div>
            <h2 className="section-label text-2xl sm:text-3xl">
              Standardized Form Controls
            </h2>
          </div>

          <div className="ref-card p-6 sm:p-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Search Pill Input */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#0D0D0D]">
                  Reference Search Bar Pill
                </label>
                <div className="hero-search-bar">
                  <Search className="w-4 h-4 text-[#9B9B9B] mr-2" />
                  <input
                    type="text"
                    value={demoVin}
                    onChange={(e) => setDemoVin(e.target.value)}
                    placeholder="Enter 17-digit VIN..."
                    className="flex-1 bg-transparent border-none outline-none text-xs font-mono uppercase tracking-wider text-[#0D0D0D] py-1"
                  />
                  <div className="kbd-badge text-xs">
                    <span>⌘F</span>
                  </div>
                </div>
              </div>

              {/* Standard Input */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#0D0D0D]">
                  Standard Pill Input
                </label>
                <input
                  type="text"
                  placeholder="Enter License Plate or Model Name..."
                  className="form-input-standard text-xs"
                />
              </div>

              {/* Checkboxes & Radios */}
              <div className="space-y-3">
                <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#0D0D0D]">
                  Selection Controls
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={demoCheckbox}
                      onChange={(e) => setDemoCheckbox(e.target.checked)}
                      className="w-4 h-4 rounded text-[#0D0D0D] focus:ring-[#0D0D0D]"
                    />
                    <span className="text-xs text-[#0D0D0D]">Include High-Definition Monroney PDF</span>
                  </label>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 6: CARDS & CONTAINERS */}
        <section id="cards" className="space-y-6">
          <div className="border-b border-black/[0.06] pb-4">
            <div className="btn-black-pill mb-2">
              Card Tokens
            </div>
            <h2 className="section-label text-2xl sm:text-3xl">
              Card & Component System
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* White Reference Card */}
            <div className="ref-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="icon-circle w-8 h-8">
                    <Star className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-[#6B6B6B]">♥ 5.0</span>
                </div>
                <h3 className="text-base font-semibold text-[#0D0D0D] mb-2">Standard White Card</h3>
                <p className="text-xs text-[#6B6B6B] leading-relaxed mb-4">
                  20px border radius (`var(--radius-card)`), pure white surface, subtle drop-shadow, hairline outline.
                </p>
              </div>
              <button type="button" className="btn-primary w-full text-xs py-2">
                Download APP
              </button>
            </div>

            {/* Dark Card */}
            <div className="ref-card p-6 bg-[#0D0D0D] text-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-slate-400">♥ 4.9</span>
                </div>
                <h3 className="text-base font-semibold text-white mb-2">Dark Accent Container</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  High-contrast dark `#0D0D0D` container for footer, technical code guides, and forensic callouts.
                </p>
              </div>
              <button type="button" className="px-4 py-2 bg-white text-[#0D0D0D] rounded-full text-xs font-semibold">
                Get Sheet ↗
              </button>
            </div>

            {/* Outline Card */}
            <div className="ref-card p-6 bg-white/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="icon-circle w-8 h-8">
                    <Layers className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-[#6B6B6B]">♥ 4.8</span>
                </div>
                <h3 className="text-base font-semibold text-[#0D0D0D] mb-2">Translucent Panel</h3>
                <p className="text-xs text-[#6B6B6B] leading-relaxed mb-4">
                  Blends softly with ambient mesh gradients for secondary tools and auxiliary navigation links.
                </p>
              </div>
              <button type="button" className="btn-secondary w-full text-xs py-2">
                View Specifications
              </button>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};
