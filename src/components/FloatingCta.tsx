import React from 'react';
import { Palette, Layers, ArrowLeft } from 'lucide-react';

interface FloatingCtaProps {
  currentPage?: 'home' | 'decoder' | 'blog' | 'brand-guidelines';
  onNavigateHome?: () => void;
  onNavigateBrandGuidelines?: () => void;
}

export const FloatingCta: React.FC<FloatingCtaProps> = ({ 
  currentPage, 
  onNavigateHome,
  onNavigateBrandGuidelines 
}) => {
  const isBrandPage = currentPage === 'brand-guidelines';

  const handleClick = () => {
    if (isBrandPage) {
      if (onNavigateHome) onNavigateHome();
    } else {
      if (onNavigateBrandGuidelines) onNavigateBrandGuidelines();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isBrandPage ? "Back to Home Page" : "View UI Brand Guidelines Page"}
      className="floating-cta-btn group"
    >
      <span className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:bg-slate-700 transition-colors">
        {isBrandPage ? (
          <ArrowLeft className="w-4 h-4 text-white" />
        ) : (
          <Palette className="w-4 h-4 text-white" />
        )}
      </span>
      <span className="font-bold tracking-wider">
        {isBrandPage ? "Back to Home" : "UI Brand System"}
      </span>
      {!isBrandPage && (
        <Layers className="w-3.5 h-3.5 text-slate-300 group-hover:scale-110 transition-transform" />
      )}
    </button>
  );
};
