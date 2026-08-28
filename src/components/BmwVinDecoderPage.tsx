import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, FileText, ChevronDown, CheckCircle2, 
  Info, ArrowRight, Shield, Eye, Star,
  Cpu, Scan, AlertCircle, Database, ChevronRight, HelpCircle,
  Car, MapPin, Wrench, ShieldCheck, DollarSign, Activity, FileCheck, Layers, QrCode
} from 'lucide-react';
import { Footer } from './Footer';

interface VwVinDecoderPageProps {
  onNavigateHome: () => void;
  onNavigateBlog?: () => void;
  onOpenSampleModal: () => void;
  onOpenVinHelpModal: () => void;
}

export default function BmwVinDecoderPage({
  onNavigateHome,
  onNavigateBlog,
  onOpenSampleModal,
  onOpenVinHelpModal
}: VwVinDecoderPageProps) {
  const [activeTab, setActiveTab] = useState<'vin' | 'plate'>('vin');
  const [vinInput, setVinInput] = useState('');
  const [plateNumber, setPlateNumber] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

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

  const topVwModelsGrid = [
    ["Tiguan", "Atlas", "Arteon", "Virtus"],
    ["Golf GTI", "Taos", "Golf R", "Nivus"],
    ["Jetta", "ID.4", "Passat", "Tiago"],
    ["ID. Buzz", "Atlas Cross Sport", "Polo", "Scirocco"],
    ["Beetle", "Touareg", "Eurovan", "Vanagon"]
  ];

  const faqItems = [
    {
      q: "How do I check the specs and original MSRP of my Volkswagen?",
      a: "You can check the complete specs and original MSRP of any Volkswagen vehicle by entering its 17-digit VIN in our lookup engine. This recreates the original factory Monroney window sticker showing base MSRP, PR build option codes, exterior paint codes, interior trim, and EPA fuel economy ratings."
    },
    {
      q: "What is a VW PR code and where is the build sticker located?",
      a: "A VW PR (Production Code) consists of 3 alphanumeric characters specifying every installed engine, transmission, suspension, and trim option. It is printed on the factory vehicle data sticker located in the trunk/spare wheel well and in the vehicle service booklet."
    },
    {
      q: "Can you decode classic Volkswagen VINs (5 to 14 digits)?",
      a: "Yes. Our Volkswagen archive supports classic models (including vintage Beetles, Karmann Ghias, Type 2 Microbuses, and early Rabbits) with non-standard 5 to 14 character chassis serial numbers produced prior to the 1981 ISO standard."
    },
    {
      q: "What is the difference between a VW build sheet and a Monroney window sticker?",
      a: "A VW build sheet lists internal factory assembly codes, part numbers, and engineering specifications. A Monroney window sticker is the official retail disclosure document displaying original MSRP, individual package pricing, destination charges, safety ratings, and EPA mileage."
    },
    {
      q: "How do I read a Volkswagen 17-character VIN?",
      a: "A Volkswagen VIN is divided into three primary segments: WMI (digits 1-3, e.g., WVW = Germany Passenger Car, 3VW = Mexico, 1V2 = USA Chattanooga), VDS (digits 4-8 encoding model, engine, body style, and safety restraint systems), Check Digit (digit 9), and VIS (digits 10-17 encoding model year, plant code, and serial number)."
    }
  ];

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vinInput.trim() && activeTab === 'vin') return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      onOpenSampleModal();
    }, 600);
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 pt-6">
        <nav className="flex items-center gap-2 text-xs font-mono text-[#6B7A99]">
          <button 
            onClick={onNavigateHome}
            className="hover:text-[#001E50] transition-colors cursor-pointer font-medium"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#A8C4E0]" />
          <span className="text-[#001E50] font-semibold">VW VIN Decoder & Factory Monroney Guide</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="relative px-5 sm:px-7 lg:px-10 pt-2">
        <div className="max-w-4xl mx-auto relative z-10">
          
          <div className="flex items-center justify-center mb-6">
            <div className="btn-black-pill">
              <span className="w-4 h-4 rounded-full bg-[#001E50] flex items-center justify-center shrink-0">
                <Star className="w-2.5 h-2.5 text-[#00B0F0] fill-[#00B0F0]" />
              </span>
              <span className="font-semibold text-[#001E50]">4.9 / 5.0</span>
              <span className="text-[#A8C4E0]">|</span>
              <span className="text-[#3B4A6B]">Official Volkswagen Factory Archive Decoder</span>
            </div>
          </div>

          <div className="text-center max-w-4xl mx-auto mb-10">
            <div className="btn-black-pill text-[10px] py-1 px-3 mb-4 inline-flex">
              Volkswagen Specification & Build Engine
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif-luxury font-medium text-[#001E50] tracking-tight mb-5 leading-[1.05]">
              Get Volkswagen Vehicle Details <br className="hidden sm:inline" />
              <span className="italic font-normal">by Official VIN Decoder</span>
            </h1>
            <p className="text-base sm:text-lg text-[#3B4A6B] leading-relaxed max-w-2xl mx-auto">
              Every Volkswagen VIN unlocks vital factory specifications, original MSRP, installed option packages, PR codes, paint codes, assembly plant details, and EPA fuel economy.
            </p>
          </div>

          {/* Search Card */}
          <div id="vin-lookup-form" className="max-w-xl mx-auto mb-6">
            <div className="ref-card p-6 sm:p-8 shadow-md">
              
              {/* Mode Tabs */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('vin')}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'vin'
                      ? 'bg-[#001E50] text-[#F4F6F8] shadow-xs'
                      : 'text-[#3B4A6B] hover:text-[#001E50] border border-black/10 bg-white'
                  }`}
                >
                  By VIN
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('plate')}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'plate'
                      ? 'bg-[#001E50] text-[#F4F6F8] shadow-xs'
                      : 'text-[#3B4A6B] hover:text-[#001E50] border border-black/10 bg-white'
                  }`}
                >
                  By U.S License Plate
                </button>
              </div>

              <form onSubmit={handleLookup} className="space-y-4">
                {activeTab === 'vin' ? (
                  <div className="space-y-4">
                    <div className="relative">
                      <input
                        type="text"
                        value={vinInput}
                        onChange={(e) => setVinInput(e.target.value.toUpperCase())}
                        placeholder="Enter Your VIN"
                        className="form-input-standard py-3.5 px-4 text-sm font-mono tracking-wider uppercase placeholder:font-sans placeholder:normal-case placeholder:tracking-normal"
                        maxLength={17}
                      />
                      {vinInput.length > 0 && (
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-[#6B7A99]">
                          {vinInput.length}/17
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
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

                {/* Submit CTA Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="btn-primary w-full py-4 text-xs font-semibold tracking-[0.16em] uppercase rounded-full flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    {isSearching ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                        <span>Decoding VIN...</span>
                      </>
                    ) : (
                      <span>Get Window Sticker</span>
                    )}
                  </button>
                </div>

                {/* Footer Helper Links */}
                <div className="flex items-center justify-center gap-4 pt-4 border-t border-black/[0.06] text-xs font-medium text-[#3B4A6B]">
                  <button 
                    type="button" 
                    onClick={onOpenVinHelpModal}
                    className="hover:text-[#001E50] transition-colors cursor-pointer"
                  >
                    How to find VW VIN?
                  </button>
                  <span className="text-[#6B7A99]/60">|</span>
                  <button 
                    type="button" 
                    onClick={onOpenSampleModal}
                    className="hover:text-[#001E50] transition-colors cursor-pointer"
                  >
                    View Sample
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Section: What is a VW VIN Number? */}
      <section className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
        <div className="ref-card p-8 sm:p-12 border-l-4 border-l-[#00B0F0]">
          <div className="btn-black-pill text-[10px] py-1 px-3 mb-4 inline-flex">
            Volkswagen Factory Identity
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#001E50] mb-3 tracking-tight">
            What is a Volkswagen VIN Number?
          </h2>
          <p className="text-[#3B4A6B] text-sm sm:text-base leading-relaxed mb-3 max-w-4xl">
            A Volkswagen VIN is a unique 17-character vehicle identification number assigned to every VW automobile built worldwide. It acts as an immutable factory fingerprint, connecting the chassis directly to its production record, original MSRP, installed PR option codes, paint formula, and assembly plant.
          </p>
          <p className="text-[#6B7A99] text-sm sm:text-base leading-relaxed max-w-4xl">
            Using the VIN number, car buyers, restorers, and dealerships can verify genuine factory equipment, confirm original window sticker specifications, and check safety recall statuses.
          </p>
        </div>
      </section>

      {/* Section: VW VIN Breakdown & PR Code Guide */}
      <section className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
        <div className="space-y-8">
          
          <div>
            <span className="font-serif text-xs uppercase tracking-[0.2em] text-[#005EA8] block mb-1">Architecture</span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#001E50]">
              VW VIN Breakdown — How to Read a Volkswagen VIN
            </h2>
            <p className="text-[#3B4A6B] text-sm sm:text-base leading-relaxed mt-1">
              Every modern Volkswagen VIN conforms to the 17-character ISO-3779 specification, divided into three distinct segments.
            </p>
          </div>

          {/* 3 Main Segments Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="ref-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-[#001E50] text-[#F4F6F8] flex items-center justify-center font-mono text-xs font-bold">01</div>
                <div className="text-[#005EA8] font-mono text-[10px] font-bold uppercase tracking-widest">Segment 01</div>
              </div>
              <h3 className="text-base font-serif font-semibold text-[#001E50] mb-2">World Manufacturer Identifier (WMI)</h3>
              <p className="text-[#3B4A6B] text-xs sm:text-sm leading-relaxed">
                The first 3 characters encode country of origin and factory division. E.g., <strong className="text-[#001E50]">WVW</strong> = Germany Passenger Car, <strong className="text-[#001E50]">3VW</strong> = Mexico Assembly, <strong className="text-[#001E50]">1V2</strong> = USA Chattanooga, TN.
              </p>
            </div>

            <div className="ref-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-[#001E50] text-[#F4F6F8] flex items-center justify-center font-mono text-xs font-bold">02</div>
                <div className="text-[#005EA8] font-mono text-[10px] font-bold uppercase tracking-widest">Segment 02</div>
              </div>
              <h3 className="text-base font-serif font-semibold text-[#001E50] mb-2">Vehicle Descriptor Section (VDS)</h3>
              <p className="text-[#3B4A6B] text-xs sm:text-sm leading-relaxed">
                Characters 4 through 8 specify model series (Tiguan, Atlas, GTI, Jetta), body style, engine displacement (e.g. 2.0L TSI, VR6, EV motor), and active safety restraint systems.
              </p>
            </div>

            <div className="ref-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-[#001E50] text-[#F4F6F8] flex items-center justify-center font-mono text-xs font-bold">03</div>
                <div className="text-[#005EA8] font-mono text-[10px] font-bold uppercase tracking-widest">Segment 03</div>
              </div>
              <h3 className="text-base font-serif font-semibold text-[#001E50] mb-2">Vehicle Identifier Section (VIS)</h3>
              <p className="text-[#3B4A6B] text-xs sm:text-sm leading-relaxed">
                Characters 10 through 17 encode the exact model year (10th character), VW assembly plant code (11th), and the unique production chassis serial number (12th–17th).
              </p>
            </div>
          </div>

          {/* PR Code & Factory Sticker Guide */}
          <div className="bg-[#001E50] text-[#F4F6F8] rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#00B0F0] font-mono text-xs font-bold uppercase tracking-wider">
                  <QrCode className="w-4 h-4 text-[#00B0F0]" /> VW PR-Number & Option Code Guide
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#F4F6F8]">
                  Locating Your Volkswagen PR Option Codes
                </h3>
                <p className="text-[#A8C4E0] text-xs sm:text-sm leading-relaxed">
                  Volkswagen utilizes 3-character PR (Production) codes to designate every factory-installed feature, suspension package, wheel spec, and interior trim option.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    <strong className="text-[#F4F6F8] block mb-1 font-serif text-sm">Trunk / Spare Wheel Well:</strong>
                    Check the white paper build label adhered to the trunk floor near the spare tire compartment.
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    <strong className="text-[#F4F6F8] block mb-1 font-serif text-sm">Owner's Service Booklet:</strong>
                    A duplicate vehicle data sticker is affixed to the inside front cover of the original warranty book.
                  </div>
                </div>
              </div>
              <div className="shrink-0">
                <button
                  onClick={onOpenSampleModal}
                  className="btn-primary !bg-[#00B0F0] !text-[#001E50] hover:!bg-[#F4F6F8] text-xs py-3.5 px-7"
                >
                  <Eye className="w-4 h-4" /> View Sample Sticker
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Section: Where is the VIN Number on a VW Vehicle? */}
      <section className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
        <div className="border-t border-b border-[#DFE4E8] py-12">
          <span className="font-serif text-xs uppercase tracking-[0.2em] text-[#005EA8] block mb-1">Verification</span>
          <h2 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#001E50] mb-2">
            Where is the VIN Located on Volkswagen Vehicles?
          </h2>
          <p className="text-[#3B4A6B] text-sm sm:text-base leading-relaxed mb-8">
            Volkswagen places the 17-character VIN plate and secondary identifiers in standard factory positions:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Driver’s side dashboard corner (visible through the lower windshield glass)",
              "Driver’s side B-pillar safety certification label and tire pressure placard",
              "Front engine compartment bulkhead or strut tower stamping",
              "Trunk floor spare wheel well build sticker (PR option codes)",
              "Vehicle title, registration documents, and insurance identification card",
              "Original dealer Monroney window sticker or factory build sheet"
            ].map((loc, idx) => (
              <div key={idx} className="flex items-center gap-3 p-5 rounded-2xl ref-card text-xs sm:text-sm text-[#001E50]">
                <CheckCircle2 className="w-4 h-4 text-[#00B0F0] shrink-0" />
                <span>{loc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Top VW Models Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
        <div className="space-y-6">
          <div>
            <span className="font-serif text-xs uppercase tracking-[0.2em] text-[#005EA8] block mb-1">Coverage</span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#001E50]">
              Supported Volkswagen Models for Monroney Lookup
            </h2>
            <p className="text-[#3B4A6B] text-xs sm:text-sm mt-1">
              Reconstruct factory window stickers across all modern and classic Volkswagen models:
            </p>
          </div>

          <div className="overflow-x-auto ref-card p-2">
            <table className="w-full text-center text-xs sm:text-sm">
              <tbody className="divide-y divide-black/[0.05]">
                {topVwModelsGrid.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-black/[0.02] transition-colors">
                    {row.map((mod, cIdx) => (
                      <td key={cIdx} className="p-4 text-[#001E50] font-medium">
                        {mod}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section: Frequently Asked Questions */}
      <section id="faq" className="max-w-4xl mx-auto px-5 sm:px-7 lg:px-10">
        <div className="mb-10 text-center">
          <div className="btn-black-pill text-[10px] py-1 px-3 mb-3 inline-flex">
            Knowledge Base
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-[#001E50]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-[#DFE4E8] border-t border-b border-[#DFE4E8]">
          {faqItems.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div 
                key={idx} 
                className="py-5"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full text-left flex items-center justify-between gap-4 cursor-pointer py-1"
                >
                  <span className="font-serif font-semibold text-base sm:text-lg text-[#001E50]">
                    {faq.q}
                  </span>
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

      {/* Footer */}
      <Footer 
        onNavigateHome={onNavigateHome}
        onNavigateDecoder={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onNavigateBlog={onNavigateBlog}
        onOpenSampleModal={onOpenSampleModal}
      />

    </div>
  );
}
