import React from 'react';
import { Compass, Shield, Database, Lock, FileText, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigateHome?: () => void;
  onNavigateDecoder?: () => void;
  onNavigateBlog?: () => void;
  onOpenSampleModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigateDecoder,
  onNavigateBlog,
  onOpenSampleModal,
}) => {
  const handleHome = () => {
    if (onNavigateHome) {
      onNavigateHome();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDecoder = () => {
    if (onNavigateDecoder) {
      onNavigateDecoder();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBlog = () => {
    if (onNavigateBlog) {
      onNavigateBlog();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#001E50] text-[#A8C4E0] text-xs font-sans pt-20 pb-14 border-t border-[#292524] relative z-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
        
        {/* Brand Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-12 mb-12 border-b border-[#292524] gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-[#F4F6F8] text-[#001E50] flex items-center justify-center font-serif text-sm font-bold shadow-sm">
                <span>*</span>
              </div>
              <span className="font-serif-display text-lg tracking-[0.18em] text-[#F4F6F8] font-semibold">
                VOLKSWAGEN WINDOW STICKERS
              </span>
            </div>
            <p className="text-[#6B7A99] text-xs max-w-md font-sans leading-relaxed">
              The official factory Monroney label and build record archive for all modern and classic Volkswagen models.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleHome} 
              className="btn-primary text-xs py-2.5 px-6"
            >
              Lookup Window Sticker
            </button>
            {onOpenSampleModal && (
              <button 
                onClick={onOpenSampleModal}
                className="btn-secondary text-xs py-2.5 px-6 !bg-transparent !text-[#F4F6F8] !border-[#1A3875] hover:!border-[#00B0F0]"
              >
                View Sample
              </button>
            )}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Column 1: VW VIN Tools */}
          <div>
            <h4 className="font-serif text-[#F4F6F8] mb-5 tracking-[0.14em] uppercase text-xs font-semibold flex items-center gap-2">
              <Compass className="w-3.5 h-3.5 text-[#00B0F0]" /> VW VIN Tools
            </h4>
            <ul className="space-y-3 text-[#A8C4E0]">
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  VW Window Sticker Lookup
                </button>
              </li>
              <li>
                <button 
                  onClick={handleDecoder}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  VW VIN Decoder
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Volkswagen Build Sheet by VIN
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Options By VIN Number
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Volkswagen Specs by VIN
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Verification & Checks */}
          <div>
            <h4 className="font-serif text-[#F4F6F8] mb-5 tracking-[0.14em] uppercase text-xs font-semibold flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-[#00B0F0]" /> Verification & Specs
            </h4>
            <ul className="space-y-3 text-[#A8C4E0]">
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  VW Warranty Check by VIN
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Original MSRP by VIN
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Check VW Paint Code by VIN
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  VW Recall Check by VIN
                </button>
              </li>
              {onOpenSampleModal && (
                <li>
                  <button 
                    onClick={onOpenSampleModal}
                    className="hover:text-[#00B0F0] transition-colors text-left cursor-pointer flex items-center gap-1.5 text-[#F4F6F8] font-semibold"
                  >
                    <FileText className="w-3 h-3 text-[#00B0F0]" /> View Sample Sticker
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-serif text-[#F4F6F8] mb-5 tracking-[0.14em] uppercase text-xs font-semibold flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-[#00B0F0]" /> Company
            </h4>
            <ul className="space-y-3 text-[#A8C4E0]">
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert("Support Team: support@vwwindowstickers.com (Available 24/7)")}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert("100% Satisfaction Guarantee: If your window sticker record is unavailable or incomplete, refunds are processed instantly within 24 hours.")}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Request a Refund
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert("Privacy Policy: All VIN lookups and customer data are secured via 256-bit SSL encryption.")}
                  className="hover:text-[#F4F6F8] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Supported Models */}
          <div>
            <h4 className="font-serif text-[#F4F6F8] mb-5 tracking-[0.14em] uppercase text-xs font-semibold flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-[#00B0F0]" /> Supported Models
            </h4>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {['Tiguan', 'Atlas', 'Arteon', 'Golf GTI', 'Jetta', 'ID.4', 'Golf R', 'Taos', 'Passat', 'ID. Buzz', 'Beetle', 'Classic VW'].map((m) => (
                <button
                  key={m}
                  onClick={handleHome}
                  className="px-2.5 py-1 bg-[#1C1A19] border border-[#2E2B29] rounded-full text-[#A8C4E0] hover:text-[#F4F6F8] hover:border-[#00B0F0] transition-colors"
                >
                  {m}
                </button>
              ))}
            </div>
            <div className="mt-5">
              <button 
                onClick={handleBlog}
                className="hover:text-[#00B0F0] transition-colors text-left cursor-pointer font-semibold text-[#F4F6F8] flex items-center gap-1.5 text-xs"
              >
                VW Monroney Guide & Articles <ArrowRight className="w-3 h-3 text-[#00B0F0]" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom Legal bar */}
        <div className="border-t border-[#292524] pt-8 flex flex-col sm:flex-row items-center justify-between text-[#6B7A99] gap-3 font-mono text-[11px]">
          <p>© 2026 vwwindowstickers.com. All rights reserved.</p>
          <p className="uppercase tracking-[0.16em] text-[10px] text-[#A8C4E0] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B0F0]" />
            Official Volkswagen Factory Monroney Archive
          </p>
        </div>
      </div>
    </footer>
  );
};
