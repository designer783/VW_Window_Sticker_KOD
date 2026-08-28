import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, FileText, ChevronDown, CheckCircle2, XCircle, 
  Download, Printer, Info, Menu, X, ArrowRight, Shield, ShieldCheck,
  Eye, Star, Layers, Activity, Lock, Cpu, Scan, CheckSquare,
  Sparkles, Compass, AlertCircle, Database, BookOpen, Factory,
  Zap, HelpCircle, ChevronLeft, ChevronRight, Phone, Mail, Check,
  Car, Award, Clock, ArrowUpRight
} from 'lucide-react';
import BmwVinDecoderPage from './components/BmwVinDecoderPage';
import BlogPage from './components/BlogPage';
import { BrandGuidelinesPage } from './components/BrandGuidelinesPage';
import { Footer } from './components/Footer';
import { FloatingCta } from './components/FloatingCta';
import { InteractiveStickerLens } from './components/InteractiveStickerLens';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'decoder' | 'blog' | 'brand-guidelines'>('home');
  const [activeTab, setActiveTab] = useState<'vin' | 'plate' | 'year'>('vin');
  const [searchValue, setSearchValue] = useState('');
  const [plateNumber, setPlateNumber] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMake, setSelectedMake] = useState('Volkswagen');
  const [selectedModel, setSelectedModel] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [lookupResult, setLookupResult] = useState<any>(null);
  const [showSampleModal, setShowSampleModal] = useState(false);
  const [showVinHelpModal, setShowVinHelpModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeModelIndex, setActiveModelIndex] = useState(0);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#vin-decoder') {
        setCurrentPage('decoder');
      } else if (hash === '#blog') {
        setCurrentPage('blog');
      } else if (hash === '#brand-guidelines' || hash === '#brand-system') {
        setCurrentPage('brand-guidelines');
      } else if (hash === '#home' || hash === '' || hash === '#hero') {
        setCurrentPage('home');
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: 'home' | 'decoder' | 'blog' | 'brand-guidelines') => {
    setCurrentPage(page);
    if (page === 'decoder') {
      window.location.hash = 'vin-decoder';
    } else if (page === 'blog') {
      window.location.hash = 'blog';
    } else if (page === 'brand-guidelines') {
      window.location.hash = 'brand-guidelines';
    } else {
      window.location.hash = 'hero';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const years = Array.from({ length: 45 }, (_, i) => (2026 - i).toString());
  const makes = ['Volkswagen'];
  const vwModels = [
    'Tiguan', 'Atlas', 'Arteon', 'Virtus', 'Golf', 'Taos', 'Golf GTI', 'Nivus',
    'Jetta', 'ID.4', 'Golf R', 'Tiago', 'Passat', 'ID. Buzz', 'Polo', 'Scirocco',
    'Beetle', 'Touareg', 'Eurovan', 'Vanagon', 'Phaeton', 'Atlas Cross Sport',
    'Golf SportWagen', 'Golf Alltrack', 'CC', 'E-Golf', 'Cabriolet', 'Karmann Ghia', 'Rabbit'
  ];

  const usStates = [
    { code: 'AL', name: 'Alabama' }, { code: 'AK', name: 'Alaska' }, { code: 'AZ', name: 'Arizona' },
    { code: 'AR', name: 'Arkansas' }, { code: 'CA', name: 'California' }, { code: 'CO', name: 'Colorado' },
    { code: 'CT', name: 'Connecticut' }, { code: 'DE', name: 'Delaware' }, { code: 'FL', name: 'Florida' },
    { code: 'GA', name: 'Georgia' }, { code: 'HI', name: 'Hawaii' }, { code: 'ID', name: 'Idaho' },
    { code: 'IL', name: 'Illinois' }, { code: 'IN', name: 'Indiana' }, { code: 'IA', name: 'Iowa' },
    { code: 'KS', name: 'Kansas' }, { code: 'KY', name: 'Kentucky' }, { code: 'LA', name: 'Louisiana' },
    { code: 'ME', name: 'Maine' }, { code: 'MD', name: 'Maryland' }, { code: 'MA', name: 'Massachusetts' },
    { code: 'MI', name: 'Michigan' }, { code: 'MN', name: 'Minnesota' }, { code: 'MS', name: 'Mississippi' },
    { code: 'MO', name: 'Missouri' }, { code: 'MT', name: 'Montana' }, { code: 'NE', name: 'Nebraska' },
    { code: 'NV', name: 'Nevada' }, { code: 'NH', name: 'New Hampshire' }, { code: 'NJ', name: 'New Jersey' },
    { code: 'NM', name: 'New Mexico' }, { code: 'NY', name: 'New York' }, { code: 'NC', name: 'North Carolina' },
    { code: 'ND', name: 'North Dakota' }, { code: 'OH', name: 'Ohio' }, { code: 'OK', name: 'Oklahoma' },
    { code: 'OR', name: 'Oregon' }, { code: 'PA', name: 'Pennsylvania' }, { code: 'RI', name: 'Rhode Island' },
    { code: 'SC', name: 'South Carolina' }, { code: 'SD', name: 'South Dakota' }, { code: 'TN', name: 'Tennessee' },
    { code: 'TX', name: 'Texas' }, { code: 'UT', name: 'Utah' }, { code: 'VT', name: 'Vermont' },
    { code: 'VA', name: 'Virginia' }, { code: 'WA', name: 'Washington' }, { code: 'WV', name: 'West Virginia' },
    { code: 'WI', name: 'Wisconsin' }, { code: 'WY', name: 'Wyoming' }, { code: 'DC', name: 'District of Columbia' }
  ];

  const recentVwSearches = [
    { vin: "3vw4t7au6hm025512", year: "2017", model: "Golf GTI" },
    { vin: "3VVER7RM3SM058583", year: "2025", model: "Tiguan" },
    { vin: "1V2WR2CA5SC566591", year: "2025", model: "Atlas" },
    { vin: "WVWBP7AN0EE523262", year: "2014", model: "CC" },
    { vin: "WVWZZZ6RZEY132992", year: "1984", model: "Classic Polo" },
    { vin: "3VV3B7AX4MM113370", year: "2021", model: "Tiguan" },
    { vin: "3VW5T7AU2KM016432", year: "2019", model: "GTI" },
    { vin: "WVWKP7AU2GW912280", year: "2016", model: "E-Golf" },
    { vin: "3VWC57BU8KM227067", year: "2019", model: "Jetta" },
    { vin: "3VW217AU2GM051116", year: "2016", model: "Golf" },
    { vin: "WVWBP7AN2DE563325", year: "2013", model: "CC" },
    { vin: "3VWRG31Y66M311959", year: "2006", model: "New Beetle" }
  ];

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue.trim() && activeTab === 'vin') return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setShowSampleModal(true);
    }, 600);
  };

  const faqList = [
    {
      q: "Can I look up the original window sticker by VIN?",
      a: "Yes, you can look up the original window sticker with the VIN using a window sticker lookup tool. To get one, simply enter the VIN, year, make, model or even license plate number into the form on this page. You can also get VW window stickers through dealerships, official VW website, and online forums."
    },
    {
      q: "Does Carfax have original window stickers?",
      a: "No, Carfax does not provide original window stickers. If you want to get one, you will need to use other means like our window sticker lookup tool."
    },
    {
      q: "What can you find on the Monroney label?",
      a: "You can find the following on a Monroney label: Manufacturer’s Suggested Retail Price (MSRP), Vehicle description (make, model, year, trim, exterior and interior colors), Standard equipment and features, Options and packages, Total price, Warranty information, NHTSA Safety ratings, Fuel economy and environmental Impact, QR Codes, and more."
    },
    {
      q: "Does this work for classic or older VW models?",
      a: "Yes. Our tool supports classic VINs with 5 to 14 characters for vintage Volkswagens like classic Beetles, Karmann Ghias, and early Transporters."
    },
    {
      q: "What is the difference between a window sticker and a build sheet?",
      a: "A window sticker (Monroney label) is the consumer-facing price and equipment list. A build sheet is the factory production document showing the technical assembly specifications."
    },
    {
      q: "Can I check VW options by VIN?",
      a: "Yes. The full window sticker includes all factory-installed options, packages, PR codes, and their individual prices."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#001E50] font-sans selection:bg-[#001E50] selection:text-white relative overflow-x-hidden">
      
      {/* ============================================================
          TOP ANNOUNCEMENT BAR — VW Brand Navy
      ============================================================ */}
      <div className="bg-[#001E50] text-[11px] font-sans tracking-[0.18em] uppercase text-white/80 py-2 px-4 text-center font-medium">
        <span>Official Volkswagen Monroney &amp; Build Record Database &nbsp;·&nbsp; 100% Factory Accurate</span>
      </div>

      {/* ============================================================
          NAVIGATION HEADER — Clean Single Bar, VW VIN Decoder + Blog
      ============================================================ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#DFE4E8] shadow-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 h-[68px] flex items-center justify-between">
          
          {/* Brand Logo */}
          <button 
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 cursor-pointer focus:outline-none shrink-0"
          >
            <span className="font-serif-luxury text-xl sm:text-2xl font-bold tracking-[0.12em] text-[#001E50] uppercase">
              Volkswagen
            </span>
            <span className="text-[10px] font-sans tracking-[0.22em] text-[#00B0F0] uppercase font-bold hidden sm:inline">
              Stickers
            </span>
          </button>

          {/* Desktop Nav — VW VIN Decoder + Blog only */}
          <nav className="hidden lg:flex items-center gap-10 text-[13px] font-semibold">
            <button 
              onClick={() => navigateTo('decoder')}
              className={`transition-colors cursor-pointer border-b-2 pb-0.5 ${
                currentPage === 'decoder'
                  ? 'text-[#001E50] border-[#001E50]'
                  : 'text-[#3B4A6B] border-transparent hover:text-[#001E50] hover:border-[#001E50]'
              }`}
            >
              VW VIN Decoder
            </button>
            <button
              onClick={() => navigateTo('blog')}
              className={`transition-colors cursor-pointer border-b-2 pb-0.5 ${
                currentPage === 'blog'
                  ? 'text-[#001E50] border-[#001E50]'
                  : 'text-[#3B4A6B] border-transparent hover:text-[#001E50] hover:border-[#001E50]'
              }`}
            >
              Blog
            </button>
          </nav>

          {/* Right: Login + Get Sticker */}
          <div className="hidden lg:flex items-center gap-5">
            <button 
              onClick={() => navigateTo('home')}
              className="text-[13px] font-semibold text-[#3B4A6B] hover:text-[#001E50] transition-colors cursor-pointer"
            >
              Login
            </button>
            <a 
              href="#vin-lookup-form"
              className="px-5 py-2.5 rounded-full bg-[#001E50] hover:bg-[#1A3875] text-white font-semibold text-xs tracking-wide shadow-sm transition-all cursor-pointer inline-flex items-center"
            >
              Get Sticker
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full border border-[#DFE4E8] text-[#001E50] hover:bg-[#F4F6F8] cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#DFE4E8] px-6 py-4 space-y-0.5">
            <button onClick={() => { navigateTo('home'); setMobileMenuOpen(false); }} className="block w-full text-left py-3 px-2 text-sm font-semibold text-[#3B4A6B] border-b border-[#F4F6F8] hover:text-[#001E50]">Home</button>
            <button onClick={() => { navigateTo('decoder'); setMobileMenuOpen(false); }} className="block w-full text-left py-3 px-2 text-sm font-semibold text-[#3B4A6B] border-b border-[#F4F6F8] hover:text-[#001E50]">VW VIN Decoder</button>
            <button onClick={() => { navigateTo('blog'); setMobileMenuOpen(false); }} className="block w-full text-left py-3 px-2 text-sm font-semibold text-[#3B4A6B] border-b border-[#F4F6F8] hover:text-[#001E50]">Blog</button>
            <div className="pt-3">
              <a href="#vin-lookup-form" onClick={() => setMobileMenuOpen(false)} className="w-full flex justify-center py-3 text-xs font-bold rounded-full bg-[#001E50] text-white hover:bg-[#1A3875]">Get Sticker</a>
            </div>
          </div>
        )}
      </header>


      {/* ============================================================
          PAGE ROUTING
      ============================================================ */}
      {currentPage === 'decoder' ? (
        <BmwVinDecoderPage 
          onNavigateHome={() => navigateTo('home')}
          onNavigateBlog={() => navigateTo('blog')}
          onOpenSampleModal={() => setShowSampleModal(true)}
          onOpenVinHelpModal={() => setShowVinHelpModal(true)}
        />
      ) : currentPage === 'blog' ? (
        <BlogPage 
          onNavigateHome={() => navigateTo('home')}
          onNavigateDecoder={() => navigateTo('decoder')}
          onOpenSampleModal={() => setShowSampleModal(true)}
        />
      ) : currentPage === 'brand-guidelines' ? (
        <BrandGuidelinesPage 
          onNavigateHome={() => navigateTo('home')}
        />
      ) : (
        <>

      {/* ============================================================
          HERO SECTION — Floréa Editorial Style with Floating Card
      ============================================================ */}
      <section id="hero" className="relative pt-12 pb-16 px-5 sm:px-7 lg:px-10 max-w-7xl mx-auto overflow-hidden">
        
        {/* Background Decorative Large Display Typography */}
        <div className="text-center max-w-5xl mx-auto mb-8 relative">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#005EA8]">
              Heritage & Precision
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-[80px] font-serif-luxury font-medium text-[#001E50] leading-[1.05] tracking-tight">
            VW Window Sticker <br className="hidden sm:inline" />
            <span className="italic font-normal">Lookup by VIN</span>
          </h1>
          <p className="mt-4 text-[#3B4A6B] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Get the original window sticker (Monroney label) for any Volkswagen vehicle instantly using the 17-character VIN or classic chassis number.
          </p>
        </div>

        {/* Floating Framed Search Card (Reference Center Piece) */}
        <div id="vin-lookup-form" className="max-w-xl mx-auto mb-10 relative z-20">
          <div className="ref-card p-6 sm:p-8 shadow-xl border border-[#DFE4E8] bg-white">
            
            {/* Mode Selector Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('vin')}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'vin'
                    ? 'bg-[#001E50] text-[#F4F6F8] shadow-xs'
                    : 'text-[#3B4A6B] hover:text-[#001E50] border border-black/10 bg-[#F4F6F8]'
                }`}
              >
                By VIN
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('plate')}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'plate'
                    ? 'bg-[#001E50] text-[#F4F6F8] shadow-xs'
                    : 'text-[#3B4A6B] hover:text-[#001E50] border border-black/10 bg-[#F4F6F8]'
                }`}
              >
                By U.S License Plate
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('year')}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'year'
                    ? 'bg-[#001E50] text-[#F4F6F8] shadow-xs'
                    : 'text-[#3B4A6B] hover:text-[#001E50] border border-black/10 bg-[#F4F6F8]'
                }`}
              >
                By Year, Make, Model
              </button>
            </div>

            <form onSubmit={handleLookup} className="space-y-4">
              
              {/* TAB 1: By VIN */}
              {activeTab === 'vin' && (
                <div className="space-y-3">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value.toUpperCase())}
                      placeholder="Enter Your VIN"
                      className="form-input-standard py-3.5 px-4 text-sm font-mono tracking-wider uppercase placeholder:font-sans placeholder:normal-case placeholder:tracking-normal"
                      maxLength={17}
                    />
                    {searchValue.length > 0 && (
                      <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-[#6B7A99]">
                        {searchValue.length}/17
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: By U.S License Plate */}
              {activeTab === 'plate' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={plateNumber}
                    onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                    placeholder="Enter License Plate"
                    className="form-input-standard py-3.5 px-4 text-sm font-mono uppercase tracking-wide placeholder:font-sans placeholder:normal-case placeholder:tracking-normal"
                  />
                  <div className="relative">
                    <select
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value)}
                      className="form-input-standard py-3.5 px-4 pr-10 text-sm appearance-none cursor-pointer text-[#001E50]"
                    >
                      <option value="">Select State</option>
                      {usStates.map((st) => (
                        <option key={st.code} value={st.code}>
                          {st.name} ({st.code})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#6B7A99] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              )}

              {/* TAB 3: By Year, Make, Model */}
              {activeTab === 'year' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        className="form-input-standard py-3.5 px-4 pr-10 text-sm appearance-none cursor-pointer text-[#001E50]"
                      >
                        <option value="">Select Year</option>
                        {years.map((yr) => (
                          <option key={yr} value={yr}>{yr}</option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#6B7A99] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>

                    <div className="relative">
                      <select
                        value={selectedMake}
                        onChange={(e) => setSelectedMake(e.target.value)}
                        className="form-input-standard py-3.5 px-4 pr-10 text-sm appearance-none cursor-pointer text-[#001E50]"
                      >
                        <option value="Volkswagen">Volkswagen</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#6B7A99] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="form-input-standard py-3.5 px-4 pr-10 text-sm appearance-none cursor-pointer text-[#001E50]"
                      >
                        <option value="">Select Model</option>
                        {vwModels.map((mdl) => (
                          <option key={mdl} value={mdl}>{mdl}</option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#6B7A99] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>

                    <input
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="Enter Your Email"
                      className="form-input-standard py-3.5 px-4 text-sm"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      placeholder="Enter Phone Number"
                      className="form-input-standard py-3.5 px-4 text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Submit CTA Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSearching}
                  className="btn-primary w-full py-4 text-xs font-semibold tracking-[0.18em] uppercase rounded-full flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  {isSearching ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                      <span>Retrieving Sticker...</span>
                    </>
                  ) : (
                    <span>Get Window Sticker</span>
                  )}
                </button>
              </div>

              {/* Footer Helper Links */}
              <div className="flex items-center justify-center gap-4 pt-3 border-t border-black/[0.06] text-xs font-medium text-[#3B4A6B]">
                <button
                  type="button"
                  onClick={() => setShowVinHelpModal(true)}
                  className="hover:text-[#001E50] transition-colors cursor-pointer"
                >
                  How to find the VIN?
                </button>
                <span className="text-[#6B7A99]/60">|</span>
                <button
                  type="button"
                  onClick={() => setShowSampleModal(true)}
                  className="hover:text-[#001E50] transition-colors cursor-pointer"
                >
                  View Sample
                </button>
              </div>

            </form>
          </div>
        </div>

        {/* Editorial Bottom Ticker Bar (Floréa Reference Pattern) */}
        <div className="border-t border-[#DFE4E8] pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#6B7A99] gap-3">
          <div>Authentic Factory Build Sheets Without Compromise.</div>
          <div className="flex items-center gap-3">
            <span className="text-[#001E50] font-semibold">01/05</span>
          </div>
          <div className="flex items-center gap-1 text-[#3B4A6B]">
            <span>Scroll For More</span>
            <span>↓</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          EDITORIAL STATEMENT — "The Official Monroney Record"
      ============================================================ */}
      <section className="py-20 max-w-4xl mx-auto px-5 sm:px-7 lg:px-10 text-center">
        <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#005EA8] block mb-3">
          Volkswagen Heritage
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif-luxury font-medium text-[#001E50] tracking-tight mb-6">
          The Official Monroney Record
        </h2>
        <p className="text-[#3B4A6B] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
          Get the window sticker (Monroney label) for any Volkswagen vehicle instantly using the 17-character VIN. Our tool decodes the original manufacturer data for all VW models, including classic vehicles, providing you with a complete, printable PDF of the original window sticker.
        </p>
      </section>

      {/* ============================================================
          FEATURE BENTO — "Everything on Your Original VW Window Sticker"
      ============================================================ */}
      <section id="everything" className="py-16 max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#005EA8] block mb-2">Production Archive</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif-luxury font-medium text-[#001E50] tracking-tight mb-4">
            Everything on Your Original VW Window Sticker
          </h2>
          <p className="text-[#3B4A6B] text-sm sm:text-base leading-relaxed">
            Your factory VW window sticker is the complete production record for your specific Volkswagen vehicle. It includes:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              num: "01",
              title: "Vehicle Identity and Build Details",
              desc: "Model year, make, model, trim (S, SE, SEL, R-Line), body style, engine, and drivetrain. VW VIN decoder provides instant access to these factory specifications."
            },
            {
              num: "02",
              title: "Factory-Installed Options and Packages",
              desc: "Engine type, transmission, drivetrain layout (FWD/AWD), suspension, and steering systems. Check VW options by VIN to verify every feature originally equipped."
            },
            {
              num: "03",
              title: "Original MSRP and Pricing Breakdown",
              desc: "Base MSRP, factory-installed options with individual prices, destination charges, and Total MSRP. Get the original MSRP by VIN to understand your vehicle's true value."
            },
            {
              num: "04",
              title: "Fuel Economy and Environmental Ratings",
              desc: "Official EPA fuel economy ratings, annual fuel cost estimates, and greenhouse gas ratings. VW gas mileage data helps you compare running costs."
            },
            {
              num: "05",
              title: "NHTSA Safety Ratings and Warranty",
              desc: "NHTSA crash test ratings (if available) and the original factory warranty information. Use our VW recall check by VIN to identify open safety issues."
            },
            {
              num: "06",
              title: "Exterior Paint Code and Interior Trim",
              desc: "Factory paint code and interior trim, essential for repairs or restorations. Find your VW paint code by VIN for exact color matching."
            }
          ].map((item, idx) => (
            <div 
              key={idx}
              className="ref-card p-8 flex flex-col justify-between group hover:border-[#00B0F0]/50 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs text-[#00B0F0] font-bold tracking-widest">{item.num}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00B0F0] opacity-60" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#001E50] mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[#3B4A6B] text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="pt-6 mt-4 border-t border-[#DFE4E8] flex items-center justify-between text-xs text-[#6B7A99]">
                <span className="font-mono text-[11px] uppercase tracking-wider">Factory Spec</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#00B0F0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          SAMPLE STICKER & INTERACTIVE LENS (Split Luxury Showcase)
      ============================================================ */}
      <section className="py-20 bg-[#DFE4E8] border-y border-[#DFE4E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Interactive Sticker Lens */}
            <div className="lg:col-span-6">
              <InteractiveStickerLens onOpenSampleModal={() => setShowSampleModal(true)} />
            </div>

            {/* Right Column: Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#005EA8] block mb-2">Monroney Preview</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif-luxury font-medium text-[#001E50] tracking-tight leading-tight">
                  View a Sample VW Window Sticker
                </h2>
              </div>
              <p className="text-[#3B4A6B] text-sm sm:text-base leading-relaxed">
                A sample window sticker shows you everything you should expect in a VW window sticker with our tool. Check out the vehicle’s features, fuel economy, options, MSRP breakdown, and PR codes.
              </p>

              {/* Minimalist Horizontal Spec Showcase Strip (Floréa Pattern) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-[#DFE4E8]">
                <div className="text-center p-2">
                  <div className="font-serif-luxury text-xl font-medium text-[#001E50]">$34,895</div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-[#6B7A99] mt-0.5">Base MSRP</div>
                </div>
                <div className="text-center p-2 border-l border-[#DFE4E8]">
                  <div className="font-serif-luxury text-xl font-medium text-[#001E50]">34 MPG</div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-[#6B7A99] mt-0.5">EPA Fuel</div>
                </div>
                <div className="text-center p-2 border-l border-[#DFE4E8]">
                  <div className="font-serif-luxury text-xl font-medium text-[#001E50]">5-Star</div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-[#6B7A99] mt-0.5">NHTSA</div>
                </div>
                <div className="text-center p-2 border-l border-[#DFE4E8]">
                  <div className="font-serif-luxury text-xl font-medium text-[#001E50]">100%</div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-[#6B7A99] mt-0.5">OEM Record</div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setShowSampleModal(true)}
                  className="btn-primary text-xs py-3.5 px-8"
                >
                  View Sample Window Sticker
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('vin-lookup-form');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-secondary text-xs py-3.5 px-8"
                >
                  Lookup Your VIN
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================
          WHY CHOOSE US — 4-Card Luxury Grid
      ============================================================ */}
      <section className="py-20 max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#005EA8] block mb-2">Verified Reliability</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif-luxury font-medium text-[#001E50] tracking-tight">
            Why Choose Us for Your VW Window Sticker
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              num: "01",
              title: "Most Comprehensive VW Database",
              desc: "We retrieve data directly from the manufacturer's records, ensuring 100% accuracy for your specific VIN. Our database covers every VW sold in the U.S., including classic VW models with non-standard VIN formats."
            },
            {
              num: "02",
              title: "Instant Access and Download",
              desc: "Get your sticker instantly after payment, ready to save as a PDF or print. No waiting for dealership appointments or navigating slow official websites."
            },
            {
              num: "03",
              title: "Dedicated Customer Support",
              desc: "Our team is here to help via 24/7 live chat or email at support@vwwindowstickers.com. We're committed to your satisfaction."
            },
            {
              num: "04",
              title: "Support Classic Models",
              desc: "Older Volkswagens, especially classic Beetles and early Transporters, can have shorter VIN formats between 5 and 14 digits because the 17-digit standard became common after 1981. We also support classic VIN formats, including 5–14 digit Volkswagen VINs, which collectors often deal with."
            }
          ].map((item, idx) => (
            <div key={idx} className="ref-card p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#001E50] text-[#F4F6F8] flex items-center justify-center font-mono text-xs font-bold">
                    {item.num}
                  </div>
                  <span className="font-serif text-xs uppercase tracking-widest text-[#005EA8]">Guarantee</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#001E50] mb-3">
                  {item.title}
                </h3>
                <p className="text-[#3B4A6B] text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          TRENDING STYLE BENTO CAROUSEL (Floréa Reference Section)
      ============================================================ */}
      <section className="py-20 bg-[#DFE4E8] border-y border-[#DFE4E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
          
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#005EA8] block mb-1">Curated Archive</span>
              <h2 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#001E50]">
                Trending VW Models & Window Stickers
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setActiveModelIndex((prev) => (prev === 0 ? 3 : prev - 1))}
                className="w-10 h-10 rounded-full border border-[#DFE4E8] bg-white flex items-center justify-center hover:bg-[#001E50] hover:text-white transition-colors cursor-pointer"
                aria-label="Previous"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setActiveModelIndex((prev) => (prev === 3 ? 0 : prev + 1))}
                className="w-10 h-10 rounded-full border border-[#DFE4E8] bg-white flex items-center justify-center hover:bg-[#001E50] hover:text-white transition-colors cursor-pointer"
                aria-label="Next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Featured Left Card with Pill Tag */}
            <div className="lg:col-span-5 ref-card p-8 flex flex-col justify-between bg-[#001E50] text-[#F4F6F8]">
              <div>
                <span className="btn-black-pill text-[10px] py-1 px-3 mb-4 inline-flex !bg-white/10 !text-[#00B0F0] !border-white/20">
                  Featured Model Record
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#F4F6F8] mb-2">
                  Volkswagen Golf GTI & R-Line
                </h3>
                <p className="text-[#A8C4E0] text-xs sm:text-sm leading-relaxed mb-6">
                  Complete OEM window sticker recreation showing DCC adaptive chassis control, panoramic sunroof, Harman Kardon audio, and 19" Pretoria alloy packages.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#A8C4E0]">Factory VIN Code</div>
                  <div className="font-mono text-xs text-[#F4F6F8] font-semibold">3vw4t7au6hm025512</div>
                </div>
                <button
                  onClick={() => { setSearchValue("3vw4t7au6hm025512"); setActiveTab('vin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="btn-primary !bg-[#00B0F0] !text-[#001E50] hover:!bg-white text-xs py-2 px-4"
                >
                  Decode
                </button>
              </div>
            </div>

            {/* Right Mini Cards Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "VW Tiguan SEL R-Line", spec: "4MOTION AWD · 2.0L TSI", vin: "3VVER7RM3SM058583", year: "2025" },
                { name: "VW Atlas Cross Sport", spec: "V6 SEL Premium · Panoramic", vin: "1V2WR2CA5SC566591", year: "2025" },
                { name: "VW ID.4 Pro S Electric", spec: "82 kWh Battery · AWD Dual Motor", vin: "1v2cmpe8xpc042904", year: "2023" },
                { name: "VW Jetta GLI Autobahn", spec: "7-Speed DSG · DCC Suspension", vin: "3VWC57BU8KM227067", year: "2019" }
              ].map((car, i) => (
                <div key={i} className="ref-card p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#6B7A99] mb-2 font-mono">
                      <span>{car.year}</span>
                      <span className="text-[#00B0F0] font-bold">Verified</span>
                    </div>
                    <h4 className="font-serif text-base font-semibold text-[#001E50] mb-1">
                      {car.name}
                    </h4>
                    <p className="text-xs text-[#3B4A6B] mb-4">
                      {car.spec}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#DFE4E8] flex items-center justify-between text-xs">
                    <span className="font-mono text-[10px] text-[#6B7A99]">{car.vin.slice(0, 10)}...</span>
                    <button
                      onClick={() => { setSearchValue(car.vin); setActiveTab('vin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="text-xs font-semibold text-[#001E50] hover:text-[#00B0F0] flex items-center gap-1 cursor-pointer"
                    >
                      Lookup <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================
          HOW TO GET A VW WINDOW STICKER (Numbered Guide)
      ============================================================ */}
      <section className="py-20 max-w-5xl mx-auto px-5 sm:px-7 lg:px-10">
        <div className="mb-14 text-center">
          <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#005EA8] block mb-2">Instructions</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif-luxury font-medium text-[#001E50] tracking-tight">
            How Do I Get the Window Sticker for My Volkswagen?
          </h2>
          <p className="text-[#3B4A6B] text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            If you need a window sticker for your Volkswagen, there are several methods you can try. The most convenient method is an online lookup.
          </p>
        </div>

        <div className="space-y-6 mb-12">
          {[
            {
              step: "01",
              title: "Locate your VW’s VIN",
              text: "Find the 17-character VIN (or 5 – 13 characters in classic vehicles). You can typically find it on the driver’s side dashboard, door jamb, or the car’s registrations."
            },
            {
              step: "02",
              title: "Enter the VIN in the Form",
              text: "Put the VIN in the provided form on this page. Alternatively, you can also enter the year, make, and model of the vehicle or the license plate number if the VIN is unavailable."
            },
            {
              step: "03",
              title: "Preview & Download Sticker",
              text: "Click 'Get Window Sticker' to preview your sticker. Complete the secure checkout process to instantly download or print your high-resolution window sticker PDF."
            }
          ].map((s, idx) => (
            <div key={idx} className="ref-card p-6 sm:p-8 flex items-start gap-6">
              <div className="font-serif-luxury text-2xl sm:text-3xl font-medium text-[#00B0F0] shrink-0">
                {s.step}
              </div>
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#001E50] mb-1.5">
                  {s.title}
                </h3>
                <p className="text-[#3B4A6B] text-xs sm:text-sm leading-relaxed">
                  {s.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Alternative Methods Section (From vwwindowstickers.com) */}
        <div className="bg-[#F4F6F8] border border-[#DFE4E8] rounded-3xl p-8 sm:p-10 mb-10">
          <h4 className="font-serif text-lg font-semibold text-[#001E50] mb-4">
            Other Methods for Getting a VW Window Sticker:
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-[#3B4A6B]">
            <div>
              <strong className="text-[#001E50] block font-serif text-sm mb-1">Online Forums:</strong>
              Many enthusiasts upload copies, but chances of finding an exact matching VIN build are low.
            </div>
            <div>
              <strong className="text-[#001E50] block font-serif text-sm mb-1">Dealerships:</strong>
              Most dealerships can access databases, but require in-person visits and appointments.
            </div>
            <div>
              <strong className="text-[#001E50] block font-serif text-sm mb-1">Volkswagen Website:</strong>
              Customer service may assist, but request processing often takes significant time.
            </div>
          </div>
        </div>

        <div className="text-center">
          <a
            href="#vin-lookup-form"
            className="btn-primary text-xs py-4 px-10"
          >
            Get a VW Window Sticker
          </a>
        </div>
      </section>

      {/* ============================================================
          SUPPORTED VW MODELS GRID
      ============================================================ */}
      <section className="py-20 bg-[#DFE4E8] border-y border-[#DFE4E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#005EA8] block mb-2">Model Catalog</span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#001E50] tracking-tight">
              Find the Window Sticker for All VW Models
            </h2>
            <p className="text-[#3B4A6B] text-xs sm:text-sm mt-2">
              Our database covers all VW models and vehicle types, including sedans, SUVs, electric cars, and classic heritage chassis:
            </p>
          </div>

          <div className="overflow-x-auto ref-card p-2">
            <table className="w-full text-center text-xs sm:text-sm">
              <tbody className="divide-y divide-[#DFE4E8]">
                {[
                  ["Tiguan", "Atlas", "Arteon", "Virtus"],
                  ["Golf", "Taos", "Golf GTI", "Nivus"],
                  ["Jetta", "ID.4", "Golf R", "Tiago"],
                  ["Passat", "ID. Buzz", "Polo", "Scirocco"]
                ].map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#F4F6F8] transition-colors">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="p-4 font-medium text-[#001E50] border-r border-[#DFE4E8] last:border-r-0">
                        <button
                          onClick={() => { setSearchValue(cell); setActiveTab('vin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                          className="hover:text-[#00B0F0] transition-colors cursor-pointer"
                        >
                          {cell}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================
          RECENTLY SEARCHED VINS — Live Feed
      ============================================================ */}
      <section className="py-20 max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#005EA8] block mb-1">Live Feed</span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#001E50]">
              Recently Searched VW Window Stickers by VIN
            </h2>
            <p className="text-[#6B7A99] text-xs sm:text-sm mt-1">Latest vehicle checks for Volkswagen</p>
          </div>
          <div className="btn-black-pill text-[10px] py-1 px-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B0F0] animate-pulse" /> Refreshes Daily
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {recentVwSearches.map((item, idx) => (
            <button
              key={idx}
              onClick={() => { setSearchValue(item.vin); setActiveTab('vin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="ref-card p-4 text-left group hover:border-[#00B0F0] transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono uppercase text-[#6B7A99]">{item.year} {item.model}</span>
                <ArrowRight className="w-3 h-3 text-[#00B0F0] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="font-mono text-xs sm:text-sm font-semibold text-[#001E50] group-hover:text-[#005EA8] transition-colors">
                {item.vin}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ============================================================
          FAQ SECTION — Collapsible Accordion
      ============================================================ */}
      <section id="faq" className="py-20 max-w-4xl mx-auto px-5 sm:px-7 lg:px-10">
        <div className="mb-12 text-center">
          <div className="btn-black-pill text-[10px] py-1 px-3 mb-3 inline-flex">
            Knowledge Base
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif-luxury font-medium text-[#001E50] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-[#3B4A6B] text-xs sm:text-sm mt-2">
            Common questions regarding VW VIN lookups and factory Monroney window stickers.
          </p>
        </div>

        <div className="divide-y divide-[#DFE4E8] border-t border-b border-[#DFE4E8]">
          {faqList.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full text-left flex items-center justify-between gap-4 cursor-pointer py-1"
                >
                  <h3 className="font-serif font-semibold text-base sm:text-lg text-[#001E50]">
                    {faq.q}
                  </h3>
                  <ChevronDown className={`w-4 h-4 text-[#6B7A99] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#001E50]' : ''}`} />
                </button>
                {isOpen && (
                  <div className="pt-3 text-xs sm:text-sm text-[#3B4A6B] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          BOTTOM LUXURY VISUAL BANNER (Floréa Reference Style)
      ============================================================ */}
      <section className="py-20 bg-[#001E50] text-[#F4F6F8] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-7 lg:px-10 text-center relative z-10">
          <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#00B0F0] block mb-3">
            Instant Factory Verification
          </span>
          <h2 className="text-4xl sm:text-6xl font-serif-luxury font-medium tracking-tight mb-6 text-[#F4F6F8]">
            Authenticity With Every VIN
          </h2>
          <p className="text-[#A8C4E0] text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Reconstruct official Volkswagen Monroney labels with 100% factory accuracy directly from OEM assembly records.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#vin-lookup-form"
              className="btn-primary !bg-[#00B0F0] !text-[#001E50] hover:!bg-[#F4F6F8] text-xs py-4 px-10"
            >
              Get Your Window Sticker
            </a>
            <button
              onClick={() => setShowSampleModal(true)}
              className="btn-secondary !bg-transparent !text-[#F4F6F8] !border-[#1A3875] hover:!border-[#00B0F0] text-xs py-4 px-10"
            >
              View Sample Sticker
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer 
        onNavigateHome={() => navigateTo('home')}
        onNavigateDecoder={() => navigateTo('decoder')}
        onNavigateBlog={() => navigateTo('blog')}
        onOpenSampleModal={() => setShowSampleModal(true)}
      />
      </>
      )}

      {/* ============================================================
          MODALS
      ============================================================ */}

      {/* Sample Window Sticker Modal */}
      {showSampleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001E50]/70 backdrop-blur-md">
          <div className="bg-[#FFFFFF] max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-10 border border-[#DFE4E8] shadow-2xl relative">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#DFE4E8]">
              <div>
                <span className="btn-black-pill text-[10px] py-0.5 px-3 mb-1.5 inline-flex">OFFICIAL MONRONEY RECORD</span>
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#001E50]">
                  Volkswagen Factory Window Sticker Preview
                </h3>
              </div>
              <button 
                onClick={() => setShowSampleModal(false)}
                className="p-2 text-[#6B7A99] hover:text-[#001E50] rounded-full bg-[#F4F6F8] hover:bg-[#DFE4E8] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#F4F6F8] p-4 sm:p-6 rounded-2xl border border-[#DFE4E8] overflow-hidden flex items-center justify-center">
              <img 
                src="/vw-window-sticker-sample.png" 
                alt="2022 Volkswagen Arteon Factory Monroney Window Sticker Sample" 
                className="max-w-full h-auto rounded-xl shadow-md border border-[#DFE4E8]"
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button 
                onClick={() => { alert("Downloading Volkswagen Window Sticker PDF..."); setShowSampleModal(false); }}
                className="btn-primary text-xs py-3 px-6 gap-2"
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>
              <button 
                onClick={() => window.print()}
                className="btn-secondary text-xs py-3 px-6 gap-2"
              >
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Where to Find VIN Modal */}
      {showVinHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001E50]/70 backdrop-blur-md">
          <div className="bg-[#FFFFFF] max-w-xl w-full rounded-3xl p-6 sm:p-8 border border-[#DFE4E8] shadow-2xl relative">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#DFE4E8]">
              <div>
                <span className="btn-black-pill text-[10px] py-0.5 px-3 mb-1.5 inline-flex">IDENTIFIER GUIDE</span>
                <h3 className="text-lg sm:text-xl font-serif font-semibold text-[#001E50]">Where to Find Your VW VIN</h3>
              </div>
              <button 
                onClick={() => setShowVinHelpModal(false)}
                className="p-2 text-[#6B7A99] hover:text-[#001E50] rounded-full bg-[#F4F6F8] hover:bg-[#DFE4E8] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-[#3B4A6B] leading-relaxed">
              {[
                { n: '1', title: "Driver's Side Windshield", text: "Look through the lower driver's side corner of the windshield glass from outside." },
                { n: '2', title: "Driver's Door Jamb / B-Pillar", text: "Open the driver's front door and inspect the black certification sticker adhered to the pillar." },
                { n: '3', title: "Vehicle Registration & Insurance", text: "Your 17-character VIN is printed on your official state registration card and insurance policy." },
              ].map((item) => (
                <div key={item.n} className="flex gap-4 items-start p-4 ref-card">
                  <div className="w-8 h-8 rounded-full bg-[#001E50] text-[#F4F6F8] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                    {item.n}
                  </div>
                  <div>
                    <strong className="text-[#001E50] block font-serif text-sm mb-0.5">{item.title}</strong>
                    {item.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setShowVinHelpModal(false)}
                className="btn-primary text-xs py-3 px-8"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action CTA */}
      <FloatingCta 
        currentPage={currentPage}
        onNavigateHome={() => navigateTo('home')}
        onNavigateBrandGuidelines={() => navigateTo('brand-guidelines')}
      />

    </div>
  );
}
