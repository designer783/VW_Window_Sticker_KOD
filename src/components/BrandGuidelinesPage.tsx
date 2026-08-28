import React, { useState } from 'react';
import { 
  Palette, Type, Layout, Square, Layers, ShieldCheck, Check, Copy, Sparkles, 
  ArrowLeft, Search, CheckCircle2, AlertCircle, Info, ChevronRight, Scan, 
  ExternalLink, Sliders, Hash, Lock, RefreshCw, Send, HelpCircle, Star, Zap,
  ArrowRight, ArrowUpRight
} from 'lucide-react';

interface BrandGuidelinesPageProps {
  onNavigateHome: () => void;
}

export const BrandGuidelinesPage: React.FC<BrandGuidelinesPageProps> = ({ onNavigateHome }) => {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [demoVin, setDemoVin] = useState('WVWSR7AN3NE011974');
  const [demoCheckbox, setDemoCheckbox] = useState(true);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(text);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const brandColors = [
    { name: 'VW Deep Navy', hex: '#001E50', rgb: 'rgb(0, 30, 80)', role: 'Primary page headlines, H1/H2 titles, primary CTAs, main brand color' },
    { name: 'VW Light Blue', hex: '#00B0F0', rgb: 'rgb(0, 176, 240)', role: 'Accent color, hover states, active indicators, verification badges' },
    { name: 'VW Mid Blue', hex: '#1A3875', rgb: 'rgb(26, 56, 117)', role: 'Secondary dark backgrounds, hover states for dark buttons' },
    { name: 'Secondary Slate', hex: '#3B4A6B', rgb: 'rgb(59, 74, 107)', role: 'Paragraph body text, descriptions, secondary copy' },
    { name: 'Muted Slate', hex: '#6B7A99', rgb: 'rgb(107, 122, 153)', role: 'Labels, captions, technical counters, placeholders' },
    { name: 'VW Silver Gray', hex: '#F4F6F8', rgb: 'rgb(244, 246, 248)', role: 'Atmospheric page background canvas for alternating sections' },
    { name: 'Card Surface', hex: '#FFFFFF', rgb: 'rgb(255, 255, 255)', role: 'Standard content card surfaces, search bar, modals' },
    { name: 'Silver Border', hex: '#DFE4E8', rgb: 'rgb(223, 228, 232)', role: 'Hairline card outline border, divider lines, inputs' }
  ];

  return (
    <div className="min-h-screen bg-white text-[#001E50] font-sans pb-24 animate-fadeIn">
      
      {/* Top Sticky Bar */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-[#DFE4E8] shadow-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 h-[60px] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DFE4E8] hover:bg-[#F4F6F8] hover:text-[#001E50] transition-colors text-xs font-semibold text-[#3B4A6B]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to App</span>
            </button>
            <div className="h-4 w-px bg-[#DFE4E8] hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#001E50] text-[#F4F6F8] flex items-center justify-center">
                <Palette className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#001E50] tracking-tight leading-none">
                  Brand Guidelines & UI System
                </div>
                <div className="text-[10px] font-mono text-[#6B7A99] mt-0.5">
                  VW WINDOW STICKERS UI SYSTEM v1.0
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex px-3 py-1 rounded-full bg-[#001E50] text-white text-[11px] font-semibold tracking-wide">
              Official Design Authority
            </span>
          </div>
        </div>
      </div>

      {/* Page Content Container */}
      <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 pt-10 space-y-16">

        {/* SECTION 1: SYSTEM OVERVIEW & FOUNDATIONS */}
        <section id="overview" className="space-y-6">
          <div className="ref-card p-8 sm:p-12 relative overflow-hidden bg-[#F4F6F8] border border-[#DFE4E8] rounded-[20px]">
            <div className="announce-badge mb-4">
              <span className="w-4 h-4 rounded-full bg-[#001E50] flex items-center justify-center shrink-0">
                <Zap className="w-2.5 h-2.5 text-white fill-white" />
              </span>
              <span>Design Architecture & Visual Hierarchy</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-medium text-[#001E50] mb-4 font-serif-luxury tracking-tight leading-tight">
              Volkswagen Window Sticker UI Design System
            </h1>
            
            <p className="text-[#3B4A6B] text-base sm:text-lg max-w-3xl leading-relaxed mb-8">
              This design system establishes the visual hierarchy, color palette, typography scale, spacing tokens, and component library derived directly from the official Volkswagen brand identity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-[#DFE4E8]">
                <div className="text-[#6B7A99] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Atmospheric Canvas</div>
                <div className="text-[#001E50] font-semibold text-base mb-1">White + Silver Gray</div>
                <div className="text-[#3B4A6B] text-xs leading-relaxed">Clean, high-contrast background surfaces alternating between `#FFFFFF` and `#F4F6F8`.</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#DFE4E8]">
                <div className="text-[#6B7A99] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Card Architecture</div>
                <div className="text-[#001E50] font-semibold text-base mb-1">Pure White Cards</div>
                <div className="text-[#3B4A6B] text-xs leading-relaxed">Rounded cards with subtle `#DFE4E8` borders and faint drop shadows for depth.</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#DFE4E8]">
                <div className="text-[#6B7A99] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">CTA Hierarchy</div>
                <div className="text-[#001E50] font-semibold text-base mb-1">Navy & Light Blue Pills</div>
                <div className="text-[#3B4A6B] text-xs leading-relaxed">Primary CTAs use `#001E50` and `#00B0F0` pill buttons with white or dark text for high visibility.</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#DFE4E8]">
                <div className="text-[#6B7A99] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Typography</div>
                <div className="text-[#001E50] font-semibold text-base mb-1">Heritage Serif + Clean Sans</div>
                <div className="text-[#3B4A6B] text-xs leading-relaxed">Libre Baskerville and Lora for sophisticated headings, Plus Jakarta Sans for legible technical data.</div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: COLOR TOKENS */}
        <section id="colors" className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#DFE4E8] pb-4">
            <div>
              <div className="btn-black-pill mb-2 bg-[#F4F6F8] text-[#001E50] border-[#DFE4E8]">
                Color Palette
              </div>
              <h2 className="section-label text-2xl sm:text-3xl !text-[#001E50]">
                Design System Color Tokens
              </h2>
            </div>
            {copiedColor && (
              <span className="px-3 py-1.5 bg-[#001E50] text-white text-xs font-mono font-semibold rounded-full flex items-center gap-1.5 animate-fadeIn">
                <Check className="w-3.5 h-3.5" /> Copied {copiedColor}!
              </span>
            )}
          </div>

          <p className="text-[#3B4A6B] text-sm sm:text-base max-w-3xl">
            Click any color card below to copy its HEX value directly to your clipboard.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {brandColors.map((color) => (
              <div
                key={color.name}
                onClick={() => copyToClipboard(color.hex)}
                className="ref-card bg-white p-5 cursor-pointer transition-all hover:border-[#00B0F0]/50 group"
              >
                <div 
                  className="h-24 rounded-xl w-full mb-4 border border-[#DFE4E8] relative overflow-hidden flex flex-col justify-between p-3"
                  style={{ backgroundColor: color.hex }}
                >
                  <div className="flex items-center justify-end w-full">
                    <Copy className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${['#FFFFFF', '#DFE4E8', '#F4F6F8'].includes(color.hex) ? 'text-[#001E50]' : 'text-white'}`} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-white/90 text-[#001E50]">
                      {color.hex}
                    </span>
                  </div>
                </div>

                <h3 className="text-sm font-semibold text-[#001E50] mb-0.5">{color.name}</h3>
                <div className="text-[11px] font-mono text-[#6B7A99] mb-2">{color.rgb}</div>
                <p className="text-xs text-[#3B4A6B] leading-snug">{color.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: TYPOGRAPHY SCALE */}
        <section id="typography" className="space-y-6">
          <div className="border-b border-[#DFE4E8] pb-4">
            <div className="btn-black-pill mb-2 bg-[#F4F6F8] text-[#001E50] border-[#DFE4E8]">
              Typographic System
            </div>
            <h2 className="section-label text-2xl sm:text-3xl !text-[#001E50]">
              Type Scale & Hierarchy
            </h2>
          </div>

          <div className="ref-card bg-white p-6 sm:p-10 space-y-8">
            
            {/* H1 */}
            <div className="border-b border-[#DFE4E8] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B7A99] mb-2">
                <span className="px-2 py-0.5 rounded-full bg-[#F4F6F8] text-[#001E50] font-semibold border border-[#DFE4E8]">H1 — Hero Headline</span>
                <span>Libre Baskerville · 72px–80px / 36px Mobile · Weight 500–600</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-7xl xl:text-[80px] font-medium text-[#001E50] font-serif-luxury tracking-tight">
                Authenticity With Every VIN
              </h1>
            </div>

            {/* H2 */}
            <div className="border-b border-[#DFE4E8] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B7A99] mb-2">
                <span className="px-2 py-0.5 rounded-full bg-[#F4F6F8] text-[#001E50] font-semibold border border-[#DFE4E8]">H2 — Section Headline</span>
                <span>Libre Baskerville · 36px–48px · Weight 500–600</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif-luxury font-medium text-[#001E50] tracking-tight">
                Trending VW Models & Window Stickers
              </h2>
            </div>

            {/* H3 */}
            <div className="border-b border-[#DFE4E8] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B7A99] mb-2">
                <span className="px-2 py-0.5 rounded-full bg-[#F4F6F8] text-[#001E50] font-semibold border border-[#DFE4E8]">H3 — Card / Subheading</span>
                <span>Plus Jakarta Sans · 18px–20px · Weight 600</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#001E50]">
                DCC Adaptive Chassis Control & Panoramic Sunroof
              </h3>
            </div>

            {/* Standard Body */}
            <div className="border-b border-[#DFE4E8] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B7A99] mb-2">
                <span className="px-2 py-0.5 rounded-full bg-[#F4F6F8] text-[#001E50] font-semibold border border-[#DFE4E8]">Body Regular — Standard Copy</span>
                <span>Plus Jakarta Sans · 16px Desktop / 14px Mobile · Weight 400</span>
              </div>
              <p className="text-sm sm:text-base text-[#3B4A6B] leading-relaxed">
                A VW window sticker (Monroney label) is the official factory disclosure document generated at the assembly plant in Wolfsburg. It details exact original base MSRP, installed optional packages, exterior/interior color codes, and fuel economy.
              </p>
            </div>

            {/* Technical Labels & Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <div className="text-xs font-mono text-[#6B7A99] mb-2">Eyebrow Badge (`announce-badge`)</div>
                <div className="announce-badge bg-[#001E50] text-white/80 border-[#1A3875]">
                  <span className="w-4 h-4 rounded-full bg-[#00B0F0] flex items-center justify-center shrink-0">
                    <Zap className="w-2.5 h-2.5 text-white fill-white" />
                  </span>
                  <span className="text-white">Official Monroney Archive</span>
                </div>
              </div>

              <div>
                <div className="text-xs font-mono text-[#6B7A99] mb-2">Keyboard Shortcut Badge (`kbd-badge`)</div>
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
          <div className="border-b border-[#DFE4E8] pb-4">
            <div className="btn-black-pill mb-2 bg-[#F4F6F8] text-[#001E50] border-[#DFE4E8]">
              Button System
            </div>
            <h2 className="section-label text-2xl sm:text-3xl !text-[#001E50]">
              Button Hierarchy & CTA Tokens
            </h2>
          </div>

          <div className="ref-card bg-white p-6 sm:p-8 space-y-8">
            
            {/* Primary & Secondary */}
            <div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6B7A99] mb-4">
                Button Styles
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className="btn-primary text-xs py-3.5 px-8">
                  <span>Primary Navy Pill</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button type="button" className="btn-secondary text-xs py-3.5 px-8">
                  <span>Secondary Outline Pill</span>
                </button>

                <button type="button" className="btn-primary !bg-[#00B0F0] !text-[#001E50] hover:!bg-[#F4F6F8] text-xs py-3.5 px-8">
                  <span>Accent Primary</span>
                </button>
              </div>
            </div>

            {/* States */}
            <div className="pt-6 border-t border-[#DFE4E8]">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6B7A99] mb-4">
                Interactive States
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className="btn-primary text-xs py-3.5 px-8 opacity-50 cursor-not-allowed" disabled>
                  <span>Disabled State</span>
                </button>

                <button type="button" className="btn-primary text-xs py-3.5 px-8">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Loading...</span>
                </button>

                <div className="flex items-center gap-1.5 p-1 bg-[#F4F6F8] rounded-full border border-[#DFE4E8]">
                  <button type="button" className="px-3.5 py-1 bg-[#001E50] text-white rounded-full text-xs font-semibold shadow-xs">
                    Active Tab
                  </button>
                  <button type="button" className="px-3.5 py-1 text-[#3B4A6B] text-xs font-semibold hover:text-[#001E50]">
                    Inactive Tab
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 5: FORMS & INPUTS */}
        <section id="forms" className="space-y-6">
          <div className="border-b border-[#DFE4E8] pb-4">
            <div className="btn-black-pill mb-2 bg-[#F4F6F8] text-[#001E50] border-[#DFE4E8]">
              Form System
            </div>
            <h2 className="section-label text-2xl sm:text-3xl !text-[#001E50]">
              Standardized Form Controls
            </h2>
          </div>

          <div className="ref-card bg-white p-6 sm:p-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Search Pill Input */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#001E50]">
                  Reference Search Bar Pill
                </label>
                <div className="hero-search-bar bg-white border border-[#DFE4E8]">
                  <Search className="w-4 h-4 text-[#6B7A99] mr-2" />
                  <input
                    type="text"
                    value={demoVin}
                    onChange={(e) => setDemoVin(e.target.value)}
                    placeholder="Enter 17-digit VIN..."
                    className="flex-1 bg-transparent border-none outline-none text-xs font-mono uppercase tracking-wider text-[#001E50] py-1"
                  />
                  <div className="kbd-badge text-xs">
                    <span>⌘F</span>
                  </div>
                </div>
              </div>

              {/* Standard Input */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#001E50]">
                  Standard Pill Input
                </label>
                <input
                  type="text"
                  placeholder="Enter License Plate or Model Name..."
                  className="form-input-standard text-xs w-full bg-white border border-[#DFE4E8] focus:border-[#00B0F0] focus:ring-[#00B0F0]"
                />
              </div>

              {/* Checkboxes & Radios */}
              <div className="space-y-3">
                <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#001E50]">
                  Selection Controls
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={demoCheckbox}
                      onChange={(e) => setDemoCheckbox(e.target.checked)}
                      className="w-4 h-4 rounded text-[#001E50] border-[#DFE4E8] focus:ring-[#001E50]"
                    />
                    <span className="text-xs text-[#001E50]">Include High-Definition Monroney PDF</span>
                  </label>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 6: CARDS & CONTAINERS */}
        <section id="cards" className="space-y-6">
          <div className="border-b border-[#DFE4E8] pb-4">
            <div className="btn-black-pill mb-2 bg-[#F4F6F8] text-[#001E50] border-[#DFE4E8]">
              Card Tokens
            </div>
            <h2 className="section-label text-2xl sm:text-3xl !text-[#001E50]">
              Card & Component System
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* White Reference Card */}
            <div className="ref-card bg-white p-6 flex flex-col justify-between hover:border-[#00B0F0]/50 transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#F4F6F8] text-[#001E50] flex items-center justify-center">
                    <Star className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-[#6B7A99]">Verified</span>
                </div>
                <h3 className="text-base font-semibold text-[#001E50] mb-2">Standard White Card</h3>
                <p className="text-xs text-[#3B4A6B] leading-relaxed mb-4">
                  Rounded cards with pure white surface, subtle drop-shadow, and a hairline `#DFE4E8` outline.
                </p>
              </div>
              <button type="button" className="btn-primary w-full text-xs py-2">
                Action
              </button>
            </div>

            {/* Dark Card */}
            <div className="ref-card p-6 bg-[#001E50] text-white flex flex-col justify-between border border-[#1A3875]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-[#A8C4E0]">Secure</span>
                </div>
                <h3 className="text-base font-semibold text-white mb-2">Dark Accent Container</h3>
                <p className="text-xs text-[#A8C4E0] leading-relaxed mb-4">
                  High-contrast dark `#001E50` container for footers, technical guides, and forensic callouts.
                </p>
              </div>
              <button type="button" className="btn-primary !bg-[#00B0F0] !text-[#001E50] w-full text-xs py-2">
                Action
              </button>
            </div>

            {/* Gray Card */}
            <div className="ref-card p-6 bg-[#F4F6F8] flex flex-col justify-between border border-[#DFE4E8]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-full bg-white text-[#001E50] flex items-center justify-center border border-[#DFE4E8]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-[#6B7A99]">System</span>
                </div>
                <h3 className="text-base font-semibold text-[#001E50] mb-2">Silver-Gray Panel</h3>
                <p className="text-xs text-[#3B4A6B] leading-relaxed mb-4">
                  Used for secondary tools, input enclosures, and to delineate sections against a white background.
                </p>
              </div>
              <button type="button" className="btn-secondary w-full text-xs py-2">
                Action
              </button>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};
