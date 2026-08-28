import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Search, FileText, Calendar, User, ArrowRight, ChevronRight,
  ShieldCheck, Sparkles, CheckCircle2, ChevronLeft,
  X, AlertTriangle, Layers, Shield, Cpu, Tag, ExternalLink,
  BookOpen, Car, Database, Palette, Check, ArrowLeft,
  Printer, Share2, Bookmark, Clock, Eye, Lock
} from 'lucide-react';
import { Footer } from './Footer';

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  author: string;
  date: string;
  category: 'Vehicle Insights' | 'Vehicle History Report' | 'VIN Lookup' | 'Window Sticker';
  summary: string;
  readTime: string;
  content: {
    intro: string;
    sections: {
      heading: string;
      text: string;
      points?: string[];
      highlight?: string;
    }[];
    takeaway: string;
  };
  tags: string[];
}

const BLOG_ARTICLES: BlogPostItem[] = [
  {
    id: '1',
    slug: 'why-bmws-are-a-magnet-for-odometer-rollback',
    title: 'Why BMWs Are a Magnet for Odometer Rollback',
    author: 'Agus S',
    date: 'May 12, 2026',
    category: 'Vehicle Insights',
    readTime: '6 min read',
    summary: 'Before you buy that used BMW, decode its VIN. Discover how build dates, service records, and multiple mileage modules reveal odometer fraud before it’s too late.',
    tags: ['Odometer Fraud', 'VIN Decode', 'Pre-Purchase Inspection', 'Mileage Rollback'],
    content: {
      intro: 'BMWs are among the most sought-after pre-owned luxury vehicles on the market, but their high depreciation curve and strong market demand make them a frequent target for unscrupulous sellers attempting digital odometer rollbacks.',
      sections: [
        {
          heading: 'How Odometer Tampering Occurs on Digital Dashboards',
          text: 'Modern BMWs store vehicle mileage across multiple synchronized control modules: the Instrument Cluster (KOMBI), the Engine Control Unit (DME), the Transmission Control Unit (EGS), and the Key Fobs / CAS-BDC. Dishonest resellers install CAN-bus filter blockers or manipulate cluster EEPROM chips to artificially lower the odometer readout.',
          points: [
            'Mileage Discrepancy Dot: Look for a small red tamper dot beside the odometer mileage counter.',
            'Key Fob Telematics: Reading key memory at a BMW dealer or with specialized scan tools exposes true DME hours.',
            'Transmission Operation Hours: Checking gearbox operating hours multiplied by average speeds often uncovers 40,000+ unrecorded miles.'
          ]
        },
        {
          heading: 'Uncovering Fraud with VIN Build Dates & Telematics',
          text: 'Cross-referencing the factory build date and recorded maintenance histories through a verified Window Sticker and VIN lookup provides concrete verification of vehicle timeline consistency.',
          highlight: 'Always pull both the factory window sticker and complete service telematics before finalizing a private-party BMW purchase.'
        }
      ],
      takeaway: 'Never rely exclusively on the digital dash display. Verify the VIN across factory databases and certified vehicle history records to ensure genuine mileage.'
    }
  },
  {
    id: '2',
    slug: 'how-to-check-your-bmw-warranty-by-vin',
    title: 'How to Check Your BMW Warranty by VIN',
    author: 'Agus S',
    date: 'April 20, 2026',
    category: 'VIN Lookup',
    readTime: '5 min read',
    summary: 'Don’t get stuck with a surprise repair bill. Here’s exactly how to check your BMW warranty by VIN—factory, CPO, or extended. Works for used or new models.',
    tags: ['BMW Warranty', 'CPO Warranty', 'VIN Lookup', 'Factory Coverage'],
    content: {
      intro: 'Whether purchasing a certified pre-owned (CPO) vehicle or an off-lease model, knowing the exact in-service date from the factory record is the key to calculating your remaining factory warranty protection.',
      sections: [
        {
          heading: 'Step-by-Step VIN Warranty Verification',
          text: 'The factory warranty clock starts on the original in-service registration date—not the manufacturing build date. By decoding the VIN against BMW North America’s database, you can obtain the exact warranty start date.',
          points: [
            '4-Year / 50,000-Mile New Vehicle Limited Warranty status',
            '12-Year / Unlimited-Mile Rust Perforation Warranty status',
            '8-Year / 80,000-Mile Federal Emissions & Hybrid High-Voltage Battery coverage',
            'Certified Pre-Owned (CPO) 1-Year / Unlimited-Mile extension active dates'
          ]
        },
        {
          heading: 'Checking Extended Protection Packages by VIN',
          text: 'Extended Service Contracts (BMW Platinum, Gold, Powertrain) and Maintenance Program upgrades are tied directly to the chassis VIN and transfer automatically to secondary owners upon transfer notification.',
          highlight: 'Request the vehicle’s original Monroney sticker to confirm if factory prepaid scheduled maintenance was packaged with the initial sale.'
        }
      ],
      takeaway: 'Checking your BMW warranty by VIN protects you from unexpected out-of-pocket repair costs and ensures all dealer goodwill coverages remain valid.'
    }
  },
  {
    id: '3',
    slug: 'what-does-the-bmw-warranty-cover',
    title: 'What Does the BMW Warranty Cover?',
    author: 'Agus S',
    date: 'April 17, 2026',
    category: 'Vehicle Insights',
    readTime: '7 min read',
    summary: 'Here are the real facts about the 4-year/50,000 km warranty, rust protection, CPO (Certified Pre-Owned), and the little details no one reads.',
    tags: ['Warranty Terms', 'Powertrain Coverage', 'Exclusions', 'BMW Ownership'],
    content: {
      intro: 'BMW’s comprehensive factory warranty is one of the most reassuring aspects of ownership, but fine-print exclusions regarding wear-and-tear items frequently cause confusion for used-car buyers.',
      sections: [
        {
          heading: 'Core Inclusions Under the 4-Year / 50,000-Mile Term',
          text: 'Factory warranty covers mechanical defects, electronic failures, electrical harness shorts, suspension strut leaks, engine DME malfunctions, and standard drivetrain components.',
          points: [
            'Engine, turbochargers, Valvetronic servomotors, oil gaskets, and cooling systems',
            'iDrive infotainment screens, digital instrument clusters, telematics units',
            'All safety restraint components including airbag sensors and pretensioners',
            'BMW Roadside Assistance 24/7 complimentary nationwide coverage'
          ]
        },
        {
          heading: 'What Is Specifically Excluded?',
          text: 'Brake pads, brake rotors, wiper blades, tire replacements, cosmetic trim degradation, and damage resulting from unauthorized ECU engine tuning (flash tunes or piggybacks) are excluded from standard warranty claims.',
          highlight: 'Warranty claims for turbo or rod bearing failures will be rejected if dealer diagnostic scans identify DME flash counters that exceed factory calibration.'
        }
      ],
      takeaway: 'Read the fine print and ensure your vehicle maintains documented scheduled maintenance intervals to keep all factory warranties fully active.'
    }
  },
  {
    id: '4',
    slug: 'build-sheet-vs-window-sticker-difference',
    title: 'Build Sheet vs Window Sticker: What’s the Difference?',
    author: 'Agus S',
    date: 'April 16, 2026',
    category: 'Window Sticker',
    readTime: '6 min read',
    summary: 'build sheet vs window sticker, BMW window sticker lookup, factory build sheet, Monroney label, vehicle build sheet.',
    tags: ['Build Sheet', 'Window Sticker', 'Monroney Label', 'Factory Spec'],
    content: {
      intro: 'While the terms "Build Sheet" and "Window Sticker" are often used interchangeably by dealerships and car enthusiasts, they represent two distinct documents with different purposes, layouts, and data points.',
      sections: [
        {
          heading: 'What is a Factory Build Sheet?',
          text: 'A build sheet (often called the internal production order) is an engineering document used on the assembly line. It lists every internal factory 3-digit BMW option code (e.g., S248A Heated Steering Wheel, S704A M Sport Suspension, S676A HiFi Speaker System) without dollar amounts or retail formatting.',
          points: [
            'Lists internal manufacturing codes & assembly line station routing',
            'Contains suspension spring rates, upholstery batch numbers, market country coding',
            'Does NOT show MSRP, dealer pricing, destination fees, or EPA mileage ratings'
          ]
        },
        {
          heading: 'What is a Monroney Window Sticker?',
          text: 'A Window Sticker (Monroney label) is the legally mandated consumer document affixed to new car windows. It bundles individual option codes into consumer-facing packages (e.g., Executive Package, M Sport Package) and provides total itemized MSRP pricing, safety ratings, and fuel economy numbers.',
          highlight: 'Banks, insurance adjusters, and trade-in valuation appraisers specifically require the official Window Sticker to calculate accurate vehicle replacement values.'
        }
      ],
      takeaway: 'Use the build sheet for engineering and part replacements, and use the official Window Sticker for purchasing, insurance validation, and resale appraisals.'
    }
  },
  {
    id: '5',
    slug: 'what-is-a-build-sheet-the-blueprint-hiding-in-plain-sight',
    title: 'What is a Build Sheet? The Blueprint Hiding in Plain Sight',
    author: 'Agus S',
    date: 'April 16, 2026',
    category: 'Vehicle History Report',
    readTime: '5 min read',
    summary: 'Discover what a build sheet is, how it differs from a window sticker, and why this factory document matters for buyers, sellers, and collectors. Learn how to get yours by VIN',
    tags: ['Build Sheet', 'BMW Architecture', 'Chassis Blueprint', 'VIN Data'],
    content: {
      intro: 'Hidden behind seats, under carpets, or stored in BMW corporate factory servers, the vehicle build sheet is the exact DNA sequence that dictates how every nut, bolt, sensor, and leather swatch came together.',
      sections: [
        {
          heading: 'The Factory Birth Certificate',
          text: 'During manufacturing at facilities like Munich, Dingolfing, or Spartanburg, line workers follow the build sheet to assemble the chassis with the exact options ordered by the initial dealer or custom customer allocation.',
          points: [
            'Exact manufacturing completion timestamp down to the hour',
            'Differential gear ratios and drivetrain specifications',
            'Bespoke BMW Individual paint and upholstery formulation codes',
            'Regional port-installed equipment specifications'
          ]
        },
        {
          heading: 'Why Collectors and Enthusiasts Need It',
          text: 'For modern classics (such as E46 M3, E39 M5, or 1M Coupe), having documented build sheet proof validates matching-numbers authenticity and separates factory-original options from aftermarket retrofits.',
          highlight: 'You can generate an instant electronic recreation of your factory build sheet by querying our VIN database.'
        }
      ],
      takeaway: 'The build sheet is the ultimate factory blueprint for your vehicle, ensuring you know every hidden feature and technical specification.'
    }
  },
  {
    id: '6',
    slug: 'm-sport-m-performance-full-m-how-to-tell-apart',
    title: 'M Sport, M Performance, Full M, and How to Tell Them Apart',
    author: 'Agus S',
    date: 'April 15, 2026',
    category: 'Vehicle Insights',
    readTime: '8 min read',
    summary: 'Sticker says “M Package” but which one? We cover M Sport, M Performance, and real M cars. Plus how to decode a BMW window sticker so you don’t get ripped off.',
    tags: ['BMW M', 'M Sport', 'M Performance', 'Full M Cars', 'Options Guide'],
    content: {
      intro: 'One of the most common used-car pitfalls is paying full "M-car" money for a standard 3 Series or 5 Series that merely has an appearance package. Here is the definitive guide to distinguishing M Sport, M Performance, and true M vehicles.',
      sections: [
        {
          heading: '1. M Sport Package (Cosmetic & Suspension Package)',
          text: 'M Sport is an optional equipment package on standard models (e.g., 330i with ZMP M Sport Package). It adds M aero bumpers, Shadowline black trim, M steering wheel, and firmer sport suspension. It does NOT increase engine horsepower.',
        },
        {
          heading: '2. M Performance Models (The Bridge Tier)',
          text: 'M Performance vehicles (e.g., M340i, M550i, X3 M40i) feature upgraded turbocharged engines (such as the B58 or N63), M sport differentials, upgraded M brakes, and sport exhausts straight from the factory.',
        },
        {
          heading: '3. Full M Division Cars (Bespoke Chassis & Powertrain)',
          text: 'Engineered by BMW M GmbH with bespoke chassis reinforcements, S-series high-revving engines (S58, S63), wide-body panels, quad exhaust tips, and quad-piston carbon braking systems (e.g., M3, M4, M5, M8). Their VIN starts with WBS rather than WBA.',
          highlight: 'Check character 1-3 of the VIN: WBA indicates standard BMW AG; WBS confirms an authentic BMW M GmbH vehicle.'
        }
      ],
      takeaway: 'Inspect the Monroney window sticker and VIN prefix to verify whether you are buying an authentic M car, an M Performance model, or an M Sport styling package.'
    }
  },
  {
    id: '7',
    slug: 'what-is-a-bmw-package-heres-the-real-answer',
    title: 'What Is a BMW Package? Here’s the Real Answer',
    author: 'Agus S',
    date: 'April 15, 2026',
    category: 'Window Sticker',
    readTime: '7 min read',
    summary: 'A complete breakdown of BMW packages: M Sport, Premium, Executive, Driving Assistance, and more. Learn the codes, costs, and how to read a window sticker.',
    tags: ['Option Packages', 'Executive Package', 'Premium Package', 'M Sport'],
    content: {
      intro: 'Instead of forcing customers to select dozens of individual standalone options, BMW groups related luxury, technology, and styling features into bundled packages designated by Z-codes.',
      sections: [
        {
          heading: 'Most Common BMW Option Packages',
          text: 'Understanding what is bundled inside each package allows you to accurately assess the real market value of any used BMW.',
          points: [
            'Premium Package (ZPP): Head-up display, heated steering wheel, heated front seats, wireless device charging, and keyless Comfort Access.',
            'Executive Package (ZPX): Icon adaptive LED/Laserlights, panoramic Sky Lounge LED roof, rear manual side sunshades, and gesture control.',
            'Driving Assistance Professional (ZDY/ZDA): Active Cruise Control with Stop & Go, Active Lane Keeping Assistant, and Traffic Jam Assistant.',
            'Parking Assistance Package (ZPK): Surround 3D cameras, Active Park Distance Control, and automated backup assistant.'
          ]
        },
        {
          heading: 'Package Codes on the Window Sticker',
          text: 'On the factory Monroney label, packages are prominently listed with their individual retail price (typically ranging from $700 to $4,200 each) along with the breakdown of included features.',
          highlight: 'A BMW with Executive Package and M Sport Package often commands up to $4,000 to $6,000 more on resale than a base model.'
        }
      ],
      takeaway: 'Deciphering package codes on the window sticker gives you leverage in negotiating pre-owned car deals and ensures you get the features you want.'
    }
  },
  {
    id: '8',
    slug: 'msrp-vs-invoice-price-two-numbers-that-control-your-car-deal',
    title: 'Suggested Retail Price (MSRP) vs. Invoice Price: Two Numbers That Control Your Car Deal',
    author: 'Agus S',
    date: 'April 14, 2026',
    category: 'Window Sticker',
    readTime: '6 min read',
    summary: 'MSRP vs invoice price, car dealer pricing, new car negotiation, Monroney sticker, dealer cost secrets',
    tags: ['MSRP', 'Invoice Price', 'Car Negotiation', 'Dealer Holdback'],
    content: {
      intro: 'When negotiating any vehicle purchase, two fundamental numbers define the dealer’s profit margin: the Manufacturer Suggested Retail Price (MSRP) and the Dealer Invoice Price.',
      sections: [
        {
          heading: 'Decoding MSRP (Monroney Sticker Price)',
          text: 'MSRP is the federally mandated retail price established by the vehicle manufacturer. It is printed clearly on the Window Sticker and represents the maximum price intended for retail sale before dealer markups or manufacturer rebates.',
        },
        {
          heading: 'The Mystery of Dealer Invoice Price & Holdbacks',
          text: 'The invoice price is what the dealer nominally pays the manufacturer for the inventory. However, dealers also receive factory holdbacks (typically 2-3% of MSRP), trunk money, volume bonuses, and floorplan assistance.',
          points: [
            'Dealer Margin: The spread between invoice price and MSRP (typically 6-9% on BMW models).',
            'Dealer Holdback: Manufacturer kickback paid back to the dealer after the vehicle sells.',
            'Target Negotiation Range: Aiming for 4-7% below MSRP often delivers fair transaction pricing for buyers.'
          ],
          highlight: 'Never negotiate based on monthly payments alone; always negotiate directly off the total vehicle MSRP listed on the Monroney sticker.'
        }
      ],
      takeaway: 'Having the verified window sticker with official MSRP allows you to calculate true dealer margin and secure the best possible purchase price.'
    }
  },
  {
    id: '9',
    slug: 'what-is-msrp-simple-easy-to-understand-explanation',
    title: 'What Is MSRP? A Simple, Easy-to-Understand Explanation of New Car Prices',
    author: 'Agus S',
    date: 'April 14, 2026',
    category: 'Window Sticker',
    readTime: '5 min read',
    summary: 'What Is MSRP? A Simple, Easy-to-Understand Explanation of New Car Prices. Learn how the Manufacturer Suggested Retail Price is calculated, why it is printed on the Monroney label, and how to use it in car valuations.',
    tags: ['MSRP Explained', 'Monroney Act', 'Vehicle Valuation', 'Sticker Price'],
    content: {
      intro: 'MSRP stands for Manufacturer’s Suggested Retail Price. Created as part of the Automobile Information Disclosure Act of 1958, MSRP standardizes new vehicle pricing across dealerships nationwide.',
      sections: [
        {
          heading: 'Why Was MSRP Created?',
          text: 'Prior to 1958, dealerships could quote arbitrary prices without disclosing standard equipment or factory option costs. Senator Almer Stillwell "Mike" Monroney sponsored the bill requiring all new vehicles to feature an official Window Sticker stating standard specifications, optional package costs, and destination fees.',
        },
        {
          heading: 'The Components That Make Up Total MSRP',
          text: 'Total MSRP is calculated through four standardized pillars:',
          points: [
            'Base Vehicle MSRP (for the base mechanical configuration)',
            'Factory-Installed Optional Packages & Individual Add-ons',
            'Mandatory Destination and Delivery Freight Charges',
            'Total Suggested Retail Price (the final legal total on the Monroney sticker)'
          ],
          highlight: 'The MSRP acts as the permanent reference baseline for vehicle depreciation, insurance replacement values, and trade-in calculations throughout the car’s lifetime.'
        }
      ],
      takeaway: 'Understanding MSRP gives buyers transparency and ensures you never pay inflated dealer add-on fees without justification.'
    }
  },
  {
    id: '10',
    slug: 'how-to-read-bmw-vin',
    title: 'How to read BMW VIN',
    author: 'Agus S',
    date: 'April 13, 2026',
    category: 'VIN Lookup',
    readTime: '6 min read',
    summary: 'A detailed, no-fluff guide to reading BMW VIN numbers. Understand WMI codes, model year logic, plant identifiers, and why the check digit matters more than you think.',
    tags: ['BMW VIN', 'VIN Decoder', 'WMI Codes', 'Plant Codes', 'Check Digit'],
    content: {
      intro: 'A BMW Vehicle Identification Number (VIN) is a 17-character sequence formatted under global ISO 3779 standards. Here is how to read and decode every single character.',
      sections: [
        {
          heading: 'Characters 1-3: World Manufacturer Identifier (WMI)',
          text: 'Identifies the country and manufacturing division: WBA (BMW Germany passenger cars), WBS (BMW M GmbH high performance), 5UX/5YM (BMW Spartanburg USA for X-series SUVs), and 3MW (BMW San Luis Potosí, Mexico).',
        },
        {
          heading: 'Characters 4-8: Vehicle Descriptor Section (VDS)',
          text: 'Specifies safety harness and airbag classifications, body style configuration (Sedan, Coupe, Gran Coupe, SAV), chassis lineage, and engine displacement variant.',
        },
        {
          heading: 'Character 9: The Security Check Digit',
          text: 'A mathematical security checksum calculated using the MOD-11 algorithm to identify counterfeit or duplicated VIN tags.',
          points: [
            'Character 10: Model Year Identifier (e.g., P = 2023, R = 2024, S = 2025, T = 2026)',
            'Character 11: Final Assembly Plant (A/F/G = Munich, B/C/D = Dingolfing, L/M = Spartanburg, K = San Luis Potosí)',
            'Characters 12-17: Unique Sequential Factory Production Serial Number'
          ],
          highlight: 'If character 9 does not match the modulo 11 algorithm, the VIN is invalid or tampered.'
        }
      ],
      takeaway: 'Reading a BMW VIN empowers buyers to verify authentic factory specifications, plant origin, and equipment packages before making an investment.'
    }
  }
];

const CATEGORIES = [
  'All',
  'Vehicle Insights',
  'Vehicle History Report',
  'VIN Lookup',
  'Window Sticker'
] as const;

interface BlogPageProps {
  onNavigateHome: () => void;
  onNavigateDecoder: () => void;
  onOpenSampleModal?: () => void;
}

export default function BlogPage({ onNavigateHome, onNavigateDecoder, onOpenSampleModal }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPageNum, setCurrentPageNum] = useState<number>(1);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  // Search Window Sticker Widget state
  const [sidebarTab, setSidebarTab] = useState<'vin' | 'plate' | 'ymm'>('vin');
  const [sidebarVin, setSidebarVin] = useState<string>('');
  const [sidebarPlate, setSidebarPlate] = useState<string>('');
  const [sidebarState, setSidebarState] = useState<string>('CA');
  const [sidebarYear, setSidebarYear] = useState<string>('2024');
  const [sidebarMake, setSidebarMake] = useState<string>('BMW');
  const [sidebarModel, setSidebarModel] = useState<string>('3 Series');

  const ITEMS_PER_PAGE = 6;

  // Scroll to top when switching article or page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeArticleId, currentPageNum]);

  const activeArticle = activeArticleId 
    ? BLOG_ARTICLES.find(a => a.id === activeArticleId) || null 
    : null;

  const filteredArticles = BLOG_ARTICLES.filter(art => {
    const matchesCat = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch = 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE) || 1;
  const currentArticles = filteredArticles.slice(
    (currentPageNum - 1) * ITEMS_PER_PAGE,
    currentPageNum * ITEMS_PER_PAGE
  );

  const handleSidebarSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (sidebarTab === 'vin' && sidebarVin.trim()) {
      onNavigateDecoder();
    } else {
      onNavigateHome();
    }
  };

  const handleSelectArticle = (art: BlogPostItem) => {
    setActiveArticleId(art.id);
  };

  const handleBackToBlogList = () => {
    setActiveArticleId(null);
  };

  return (
    <div className="min-h-screen bg-editorial-mesh text-[#001E50] font-sans relative overflow-x-hidden">
      
      {/* Header Breadcrumbs Bar */}
      <div className="bg-white/60 backdrop-blur-xl border-b border-black/[0.05] sticky top-[60px] z-30">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 py-3.5 flex items-center justify-between">
          <nav className="flex items-center space-x-2 text-xs font-mono text-[#6B6B6B] overflow-hidden text-ellipsis whitespace-nowrap">
            <button 
              onClick={onNavigateHome} 
              className="hover:text-[#001E50] transition-colors cursor-pointer font-medium"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#9B9B9B] shrink-0" />
            <button 
              onClick={handleBackToBlogList}
              className={`hover:text-[#001E50] transition-colors cursor-pointer font-medium ${
                !activeArticle ? 'text-[#001E50] font-bold' : ''
              }`}
            >
              Blog
            </button>
            {activeArticle && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[#9B9B9B] shrink-0" />
                <span className="text-[#001E50] font-semibold truncate max-w-[200px] sm:max-w-xs md:max-w-md">
                  {activeArticle.title}
                </span>
              </>
            )}
          </nav>

          <div className="hidden sm:flex items-center gap-3 text-xs font-mono shrink-0">
            <button
              onClick={onNavigateDecoder}
              className="text-[#001E50] hover:text-black font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Cpu className="w-3.5 h-3.5" /> VIN Lookup Tool
            </button>
            <span className="text-black/10">|</span>
            <button
              onClick={onNavigateHome}
              className="text-[#6B6B6B] hover:text-[#001E50] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-amber-500" /> Window Sticker
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 1: SINGLE ARTICLE FULL INTERNAL PAGE */}
      {activeArticle ? (
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 py-10">
          
          {/* Back button */}
          <div className="mb-6">
            <button
              onClick={handleBackToBlogList}
              className="btn-secondary text-xs py-2 px-4 gap-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to All Articles
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            {/* Left Column: Full Article Body (8 cols) */}
            <main className="lg:col-span-8 ref-card overflow-hidden">
              
              {/* Article Hero Banner */}
              <div className="p-6 sm:p-10 border-b border-black/[0.06] bg-white text-[#001E50]">
                <div className="flex flex-col gap-2.5 mb-5">
                  <div>
                    <span className="btn-black-pill text-xs inline-flex">
                      {activeArticle.category}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#6B6B6B]">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#9B9B9B]" />
                      <span>{activeArticle.author}</span>
                    </div>
                    <span className="text-[#9B9B9B]">•</span>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#9B9B9B]" />
                      <span>{activeArticle.date}</span>
                    </div>
                    <span className="text-[#9B9B9B]">•</span>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#9B9B9B]" />
                      <span>{activeArticle.readTime}</span>
                    </div>
                  </div>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold font-display leading-tight text-[#001E50] mb-4">
                  {activeArticle.title}
                </h1>

                <p className="text-[#6B6B6B] text-sm sm:text-base leading-relaxed max-w-3xl">
                  {activeArticle.summary}
                </p>
              </div>

              {/* Main Text Content */}
              <div className="p-6 sm:p-10 space-y-8 text-[#001E50] font-sans text-base leading-relaxed bg-white">
                
                {/* Introduction blockquote / executive summary */}
                <div className="p-5 rounded-2xl bg-black/[0.03] border-l-4 border-[#001E50] text-[#001E50] font-medium text-base sm:text-lg leading-relaxed">
                  {activeArticle.content.intro}
                </div>

                {/* Body Sections */}
                {activeArticle.content.sections.map((sec, idx) => (
                  <section key={idx} className="space-y-4 pt-2 border-t border-black/[0.06] first:border-0 first:pt-0">
                    <h2 className="text-xl sm:text-2xl font-semibold text-[#001E50] font-display flex flex-col items-start gap-1">
                      <span className="text-[#001E50] font-mono text-sm font-bold tracking-wider">0{idx + 1}.</span>
                      <span>{sec.heading}</span>
                    </h2>
                    
                    <p className="text-[#6B6B6B] leading-relaxed text-base">
                      {sec.text}
                    </p>

                    {sec.points && (
                      <div className="bg-black/[0.02] rounded-xl p-5 border border-black/[0.06] my-4 space-y-3">
                        <h4 className="text-xs font-mono uppercase font-bold text-[#6B6B6B] tracking-wider">
                          Key Technical Criteria
                        </h4>
                        <ul className="space-y-2.5">
                          {sec.points.map((pt, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-3 text-sm sm:text-base text-[#6B6B6B]">
                              <CheckCircle2 className="w-5 h-5 text-[#001E50] shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {sec.highlight && (
                      <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-950 text-sm sm:text-base font-sans flex items-start gap-3 my-4">
                        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-bold font-mono uppercase text-xs text-amber-800 block mb-1">
                            Automotive Forensic Pro-Tip
                          </strong>
                          <span>{sec.highlight}</span>
                        </div>
                      </div>
                    )}
                  </section>
                ))}

                {/* Key Takeaway Card */}
                <div className="p-6 rounded-2xl bg-[#001E50] text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-5 h-5 text-white" />
                    <h3 className="font-semibold font-display text-base uppercase tracking-wider">
                      Summary & Next Steps
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {activeArticle.content.takeaway}
                  </p>
                </div>

                {/* Tags and Article Actions */}
                <div className="pt-6 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-[#9B9B9B] font-bold">TAGS:</span>
                    {activeArticle.tags.map(t => (
                      <span key={t} className="px-3 py-1 rounded-full bg-black/[0.04] text-[#6B6B6B] text-xs font-mono">
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => window.print()}
                      className="p-2.5 rounded-full border border-black/10 text-[#6B6B6B] hover:text-[#001E50] hover:bg-black/5 transition-colors cursor-pointer"
                      title="Print article"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (navigator.clipboard) {
                          navigator.clipboard.writeText(window.location.href);
                          alert('Article URL copied to clipboard!');
                        }
                      }}
                      className="p-2.5 rounded-full border border-black/10 text-[#6B6B6B] hover:text-[#001E50] hover:bg-black/5 transition-colors cursor-pointer"
                      title="Share link"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Bottom In-article Lookup Callout */}
                <div className="p-6 rounded-2xl bg-black/[0.03] border border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                  <div>
                    <h4 className="font-semibold text-base font-display text-[#001E50] mb-1">
                      Ready to check your GM vehicle's exact build data?
                    </h4>
                    <p className="text-xs text-[#6B6B6B] font-sans">
                      Lookup any 17-digit VIN to instantly retrieve original factory options and Monroney sticker.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5 shrink-0 w-full sm:w-auto">
                    <button
                      onClick={onNavigateDecoder}
                      className="btn-secondary text-xs py-2 px-4"
                    >
                      VIN Decoder
                    </button>
                    <button
                      onClick={onNavigateHome}
                      className="btn-primary text-xs py-2 px-4"
                    >
                      Get Sticker
                    </button>
                  </div>
                </div>

              </div>

              {/* Next/Previous Article Navigation */}
              <div className="bg-black/[0.02] p-4 sm:p-6 border-t border-black/[0.06]">
                <div className="flex items-center justify-between gap-4">
                  {(() => {
                    const currentIndex = BLOG_ARTICLES.findIndex(a => a.id === activeArticle.id);
                    const prevArt = currentIndex > 0 ? BLOG_ARTICLES[currentIndex - 1] : null;
                    const nextArt = currentIndex < BLOG_ARTICLES.length - 1 ? BLOG_ARTICLES[currentIndex + 1] : null;

                    return (
                      <>
                        {prevArt ? (
                          <button
                            onClick={() => handleSelectArticle(prevArt)}
                            className="flex items-center gap-3 text-left group max-w-[48%] cursor-pointer p-2.5 sm:p-3 rounded-xl hover:bg-white transition-all border border-transparent hover:border-black/5"
                          >
                            <div className="icon-circle w-7 h-7 text-xs shrink-0">
                              <ChevronLeft className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] font-mono uppercase text-[#9B9B9B] block font-bold tracking-wider mb-0.5">Previous</span>
                              <span className="text-xs sm:text-sm font-semibold text-[#001E50] block truncate">
                                {prevArt.title}
                              </span>
                            </div>
                          </button>
                        ) : <div />}

                        {nextArt && (
                          <button
                            onClick={() => handleSelectArticle(nextArt)}
                            className="flex items-center justify-end gap-3 text-right group max-w-[48%] ml-auto cursor-pointer p-2.5 sm:p-3 rounded-xl hover:bg-white transition-all border border-transparent hover:border-black/5"
                          >
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] font-mono uppercase text-[#9B9B9B] block font-bold tracking-wider mb-0.5">Next</span>
                              <span className="text-xs sm:text-sm font-semibold text-[#001E50] block truncate">
                                {nextArt.title}
                              </span>
                            </div>
                            <div className="icon-circle w-7 h-7 text-xs shrink-0">
                              <ChevronRight className="w-3.5 h-3.5" />
                            </div>
                          </button>
                        )}
                      </>
                    );
                  })()}
                </div>
              </div>

            </main>

            {/* Right Column: Sidebar Search Tool & Recommended Tools (4 cols) */}
            <aside className="lg:col-span-4 space-y-6">
              
              {/* Search Window Sticker Widget */}
              <div className="ref-card p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="icon-circle w-8 h-8">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#001E50]">Search Window Sticker</h3>
                    <p className="text-[10px] font-mono text-[#9B9B9B]">OFFICIAL MONRONEY LOOKUP</p>
                  </div>
                </div>

                {/* Sub-tabs */}
                <div className="grid grid-cols-3 gap-1 bg-black/[0.04] p-1 rounded-full my-4 text-[11px] font-mono font-semibold">
                  <button
                    type="button"
                    onClick={() => setSidebarTab('vin')}
                    className={`py-1.5 rounded-full text-center transition-all cursor-pointer ${
                      sidebarTab === 'vin' ? 'bg-[#001E50] text-white shadow-xs' : 'text-[#6B6B6B] hover:text-[#001E50]'
                    }`}
                  >
                    By VIN
                  </button>
                  <button
                    type="button"
                    onClick={() => setSidebarTab('plate')}
                    className={`py-1.5 rounded-full text-center transition-all cursor-pointer ${
                      sidebarTab === 'plate' ? 'bg-[#001E50] text-white shadow-xs' : 'text-[#6B6B6B] hover:text-[#001E50]'
                    }`}
                  >
                    By Plate
                  </button>
                  <button
                    type="button"
                    onClick={() => setSidebarTab('ymm')}
                    className={`py-1.5 rounded-full text-center transition-all cursor-pointer ${
                      sidebarTab === 'ymm' ? 'bg-[#001E50] text-white shadow-xs' : 'text-[#6B6B6B] hover:text-[#001E50]'
                    }`}
                  >
                    Y/M/M
                  </button>
                </div>

                {/* Form by Tab */}
                <form onSubmit={handleSidebarSearch} className="space-y-3.5">
                  {sidebarTab === 'vin' && (
                    <div>
                      <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1.5">
                        Enter VIN
                      </label>
                      <input
                        type="text"
                        maxLength={17}
                        value={sidebarVin}
                        onChange={(e) => setSidebarVin(e.target.value.toUpperCase())}
                        placeholder="Enter 17-Digit VIN"
                        className="form-input-standard text-xs font-mono uppercase tracking-wider py-2.5 px-3.5"
                      />
                      <p className="text-[10px] font-mono text-[#9B9B9B] mt-1">17-digit ISO-3779 standard format</p>
                    </div>
                  )}

                  {sidebarTab === 'plate' && (
                    <div className="space-y-2.5">
                      <div>
                        <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1">
                          License Plate
                        </label>
                        <input
                          type="text"
                          value={sidebarPlate}
                          onChange={(e) => setSidebarPlate(e.target.value.toUpperCase())}
                          placeholder="e.g. 7XYZ123"
                          className="form-input-standard text-xs font-mono uppercase tracking-wider py-2.5 px-3.5"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1">
                          State
                        </label>
                        <select
                          value={sidebarState}
                          onChange={(e) => setSidebarState(e.target.value)}
                          className="form-input-standard text-xs py-2 px-3.5"
                        >
                          <option value="CA">California (CA)</option>
                          <option value="TX">Texas (TX)</option>
                          <option value="FL">Florida (FL)</option>
                          <option value="NY">New York (NY)</option>
                          <option value="IL">Illinois (IL)</option>
                          <option value="WA">Washington (WA)</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {sidebarTab === 'ymm' && (
                    <div className="space-y-2.5">
                      <div>
                        <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1">
                          Year
                        </label>
                        <select
                          value={sidebarYear}
                          onChange={(e) => setSidebarYear(e.target.value)}
                          className="form-input-standard text-xs py-2 px-3.5"
                        >
                          <option value="2026">2026</option>
                          <option value="2025">2025</option>
                          <option value="2024">2024</option>
                          <option value="2023">2023</option>
                          <option value="2022">2022</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1">
                          Make
                        </label>
                        <select
                          value={sidebarMake}
                          onChange={(e) => setSidebarMake(e.target.value)}
                          className="form-input-standard text-xs py-2 px-3.5"
                        >
                          <option value="Chevrolet">Chevrolet</option>
                          <option value="GMC">GMC</option>
                          <option value="Cadillac">Cadillac</option>
                          <option value="Buick">Buick</option>
                          <option value="Pontiac">Pontiac</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1">
                          Model
                        </label>
                        <select
                          value={sidebarModel}
                          onChange={(e) => setSidebarModel(e.target.value)}
                          className="form-input-standard text-xs py-2 px-3.5"
                        >
                          <option value="Silverado">Silverado</option>
                          <option value="Corvette">Corvette</option>
                          <option value="Sierra">Sierra</option>
                          <option value="Escalade">Escalade</option>
                          <option value="Yukon">Yukon</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary w-full py-2.5 text-xs gap-2"
                  >
                    <Search className="w-3.5 h-3.5" /> Search VIN
                  </button>
                </form>

                {/* Sample sticker trigger */}
                {onOpenSampleModal && (
                  <div className="mt-3 text-center">
                    <button
                      type="button"
                      onClick={onOpenSampleModal}
                      className="text-xs text-[#6B6B6B] hover:text-[#001E50] hover:underline font-medium cursor-pointer"
                    >
                      View Sample Window Sticker
                    </button>
                  </div>
                )}
              </div>

              {/* Recommended VIN Lookup Tools */}
              <div className="ref-card p-6">
                <h4 className="text-xs font-semibold text-[#001E50] uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Recommended VIN Lookup Tools</span>
                </h4>

                <div className="space-y-2.5">
                  <button
                    onClick={onNavigateDecoder}
                    className="w-full p-3 rounded-xl hover:bg-black/[0.03] border border-black/[0.06] text-left transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="icon-circle w-7 h-7 text-xs">
                        <Cpu className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#001E50]">VIN Decoder</p>
                        <p className="text-[10px] font-mono text-[#9B9B9B]">WMI, VDS & Check Digit</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#9B9B9B] group-hover:text-[#001E50] group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    onClick={() => {
                      const warrantyArt = BLOG_ARTICLES.find(a => a.id === '2');
                      if (warrantyArt) handleSelectArticle(warrantyArt);
                    }}
                    className="w-full p-3 rounded-xl hover:bg-black/[0.03] border border-black/[0.06] text-left transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="icon-circle w-7 h-7 text-xs">
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#001E50]">Warranty Check</p>
                        <p className="text-[10px] font-mono text-[#9B9B9B]">Factory, CPO & Extended</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#9B9B9B] group-hover:text-[#001E50] group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    onClick={() => {
                      const buildSheetArt = BLOG_ARTICLES.find(a => a.id === '5');
                      if (buildSheetArt) handleSelectArticle(buildSheetArt);
                    }}
                    className="w-full p-3 rounded-xl hover:bg-black/[0.03] border border-black/[0.06] text-left transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="icon-circle w-7 h-7 text-xs">
                        <Palette className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#001E50]">Paint Code</p>
                        <p className="text-[10px] font-mono text-[#9B9B9B]">Factory Color Codes</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#9B9B9B] group-hover:text-[#001E50] group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Related Articles in this category */}
              <div className="ref-card p-6">
                <h4 className="text-xs font-semibold text-[#001E50] uppercase tracking-wider mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#001E50]" />
                  <span>More in {activeArticle.category}</span>
                </h4>

                <div className="space-y-3">
                  {BLOG_ARTICLES.filter(a => a.id !== activeArticle.id)
                    .slice(0, 4)
                    .map(rel => (
                      <button
                        key={rel.id}
                        onClick={() => handleSelectArticle(rel)}
                        className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all cursor-pointer group block"
                      >
                        <span className="text-[10px] font-mono text-slate-400 block mb-1">
                          {rel.date} • {rel.author}
                        </span>
                        <p className="text-xs font-bold text-[#061A4A] group-hover:text-[#1677FF] line-clamp-2 leading-snug">
                          {rel.title}
                        </p>
                      </button>
                    ))}
                </div>
              </div>

            </aside>

          </div>
        </div>
      ) : (
        /* VIEW 2: BLOG DIRECTORY STREAM VIEW */
        <>
          {/* Main Hero Header */}
          <section className="pt-12 pb-10 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-slate-300">
            <div className="max-w-7xl mx-auto">
              <div className="btn-black-pill mb-4 inline-flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-[#061A4A]" />
                <span>AUTOMOTIVE KNOWLEDGE BASE</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#061A4A] tracking-tight font-display mb-4">
                Your source for all things Automotive
              </h1>

              <p className="text-slate-600 text-base sm:text-lg max-w-3xl leading-relaxed font-sans mb-6">
                Bite-sized information, tips, news, and everything in between in the automotive industry. From how to read VIN to preventing used car scams, we have everything for you.
              </p>

              {/* Category Filter Pills */}
              <div className="mt-8 flex flex-wrap items-center gap-2 pt-4 border-t border-slate-200">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCategory(cat); setCurrentPageNum(1); }}
                    className={`px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wide transition-all cursor-pointer border ${
                      selectedCategory === cat
                        ? 'bg-[#061A4A] text-white border-[#061A4A] shadow-xs'
                        : 'bg-white text-slate-700 hover:text-[#061A4A] hover:bg-slate-50 border-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Main Content Layout: 2 Columns (Articles List + Sidebar Search Tool) */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              
              {/* Left Column: Articles List (8 cols) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Search filter within articles */}
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setCurrentPageNum(1); }}
                    placeholder="Search articles by title, keyword, or topic..."
                    className="w-full pl-11 pr-10 py-3 bg-white rounded-xl border border-slate-300 text-sm font-sans text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#061A4A] shadow-xs"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Articles Stream */}
                {currentArticles.length === 0 ? (
                  <div className="p-12 text-center fintra-card border border-slate-300">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-[#061A4A] mb-1">No articles found</h3>
                    <p className="text-sm text-slate-500 max-w-sm mx-auto mb-4">
                      No articles matched your filter criteria. Try resetting your search or viewing all categories.
                    </p>
                    <button
                      onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setCurrentPageNum(1); }}
                      className="px-4 py-2 bg-[#061A4A] text-white rounded-xl font-mono text-xs font-bold cursor-pointer"
                    >
                      Show All Articles
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {currentArticles.map((art) => (
                      <article
                        key={art.id}
                        onClick={() => handleSelectArticle(art)}
                        className="group cursor-pointer fintra-card fintra-card-hover p-6 sm:p-7 border border-slate-300 transition-all duration-200"
                      >
                        <div className="flex flex-col gap-2 mb-3">
                          <div>
                            <span className="btn-black-pill text-[10px] inline-flex">
                              {art.category}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
                            <div className="flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5 text-slate-400" />
                              <span>{art.author}</span>
                            </div>
                            <span className="text-slate-300">•</span>
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-slate-400" />
                              <span>{art.date}</span>
                            </div>
                            <span className="text-slate-300">•</span>
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              <span>{art.readTime}</span>
                            </div>
                          </div>
                        </div>

                        <h2 className="text-xl sm:text-2xl font-bold text-[#061A4A] font-display mb-3 group-hover:text-[#b81d38] transition-colors leading-tight">
                          {art.title}
                        </h2>

                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans mb-4">
                          {art.summary}
                        </p>

                        <div className="flex flex-col gap-3 pt-4 border-t border-slate-200">
                          <div className="flex flex-wrap gap-1.5">
                            {art.tags.slice(0, 3).map((t) => (
                              <span key={t} className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-[11px] font-mono">
                                #{t}
                              </span>
                            ))}
                          </div>

                          <div>
                            <span className="text-xs font-mono font-bold text-[#061A4A] group-hover:text-[#b81d38] inline-flex items-center gap-1 group-hover:translate-x-1 transition-all">
                              Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {/* Pagination Controls (1, 2, Prev, Next) */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                    <button
                      onClick={() => setCurrentPageNum(prev => Math.max(1, prev - 1))}
                      disabled={currentPageNum === 1}
                      className={`px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                        currentPageNum === 1
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                          : 'bg-white text-slate-700 hover:bg-[#061A4A] hover:text-white border border-slate-300 shadow-xs cursor-pointer'
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" /> Prev
                    </button>

                    <div className="flex items-center gap-2">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                        <button
                          key={num}
                          onClick={() => setCurrentPageNum(num)}
                          className={`w-9 h-9 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                            currentPageNum === num
                              ? 'bg-[#061A4A] text-white shadow-sm'
                              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => setCurrentPageNum(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPageNum === totalPages}
                      className={`px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                        currentPageNum === totalPages
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                          : 'bg-white text-slate-700 hover:bg-[#061A4A] hover:text-white border border-slate-300 shadow-xs cursor-pointer'
                      }`}
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

              </div>

              {/* Right Column: Sidebar Search Tool & Recommended Tools (4 cols) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Search Window Sticker Widget */}
                <div className="fintra-card p-6 border border-slate-300">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 text-[#061A4A] flex items-center justify-center font-mono">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#061A4A] font-display">Search Window Sticker</h3>
                      <p className="text-[11px] font-mono text-slate-500">OFFICIAL MONRONEY LOOKUP</p>
                    </div>
                  </div>

                  {/* Sub-tabs */}
                  <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl my-4 text-[11px] font-mono font-bold">
                    <button
                      type="button"
                      onClick={() => setSidebarTab('vin')}
                      className={`py-1.5 rounded-lg text-center transition-all cursor-pointer ${
                        sidebarTab === 'vin' ? 'bg-white text-[#061A4A] shadow-xs' : 'text-slate-600 hover:text-[#061A4A]'
                      }`}
                    >
                      By VIN
                    </button>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('plate')}
                      className={`py-1.5 rounded-lg text-center transition-all cursor-pointer ${
                        sidebarTab === 'plate' ? 'bg-white text-[#061A4A] shadow-xs' : 'text-slate-600 hover:text-[#061A4A]'
                      }`}
                    >
                      By Plate
                    </button>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('ymm')}
                      className={`py-1.5 rounded-lg text-center transition-all cursor-pointer ${
                        sidebarTab === 'ymm' ? 'bg-white text-[#061A4A] shadow-xs' : 'text-slate-600 hover:text-[#061A4A]'
                      }`}
                    >
                      Y/M/M
                    </button>
                  </div>

                  {/* Form by Tab */}
                  <form onSubmit={handleSidebarSearch} className="space-y-3.5">
                    {sidebarTab === 'vin' && (
                      <div>
                        <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1.5">
                          Enter VIN
                        </label>
                        <input
                          type="text"
                          maxLength={17}
                          value={sidebarVin}
                          onChange={(e) => setSidebarVin(e.target.value.toUpperCase())}
                          placeholder="Enter 17-Digit VIN"
                          className="form-input-standard rounded-xl text-xs font-mono uppercase tracking-wider py-2.5 px-3.5"
                        />
                        <p className="text-[10px] font-mono text-[#9B9B9B] mt-1">17-digit ISO-3779 standard format</p>
                      </div>
                    )}

                    {sidebarTab === 'plate' && (
                      <div className="space-y-2.5">
                        <div>
                          <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1">
                            License Plate
                          </label>
                          <input
                            type="text"
                            value={sidebarPlate}
                            onChange={(e) => setSidebarPlate(e.target.value.toUpperCase())}
                            placeholder="e.g. 7XYZ123"
                            className="form-input-standard rounded-xl text-xs font-mono uppercase tracking-wider py-2.5 px-3.5"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1">
                            State
                          </label>
                          <select
                            value={sidebarState}
                            onChange={(e) => setSidebarState(e.target.value)}
                            className="form-input-standard rounded-xl text-xs py-2 px-3.5"
                          >
                            <option value="CA">California (CA)</option>
                            <option value="TX">Texas (TX)</option>
                            <option value="FL">Florida (FL)</option>
                            <option value="NY">New York (NY)</option>
                            <option value="IL">Illinois (IL)</option>
                            <option value="WA">Washington (WA)</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {sidebarTab === 'ymm' && (
                      <div className="space-y-2.5">
                        <div>
                          <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1">
                            Year
                          </label>
                          <select
                            value={sidebarYear}
                            onChange={(e) => setSidebarYear(e.target.value)}
                            className="form-input-standard rounded-xl text-xs py-2 px-3.5"
                          >
                            <option value="2026">2026</option>
                            <option value="2025">2025</option>
                            <option value="2024">2024</option>
                            <option value="2023">2023</option>
                            <option value="2022">2022</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1">
                            Make
                          </label>
                          <select
                            value={sidebarMake}
                            onChange={(e) => setSidebarMake(e.target.value)}
                            className="form-input-standard rounded-xl text-xs py-2 px-3.5"
                          >
                            <option value="Chevrolet">Chevrolet</option>
                            <option value="GMC">GMC</option>
                            <option value="Cadillac">Cadillac</option>
                            <option value="Buick">Buick</option>
                            <option value="Pontiac">Pontiac</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-mono font-semibold text-[#001E50] mb-1">
                            Model
                          </label>
                          <select
                            value={sidebarModel}
                            onChange={(e) => setSidebarModel(e.target.value)}
                            className="form-input-standard rounded-xl text-xs py-2 px-3.5"
                          >
                            <option value="Silverado">Silverado</option>
                            <option value="Corvette">Corvette</option>
                            <option value="Sierra">Sierra</option>
                            <option value="Escalade">Escalade</option>
                            <option value="Yukon">Yukon</option>
                          </select>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn-primary w-full py-2.5 text-xs gap-2 rounded-xl"
                    >
                      <Search className="w-3.5 h-3.5" /> Search VIN
                    </button>
                  </form>

                  {/* Sample sticker trigger */}
                  {onOpenSampleModal && (
                    <div className="mt-3 text-center">
                      <button
                        type="button"
                        onClick={onOpenSampleModal}
                        className="text-xs text-[#6B6B6B] hover:text-[#001E50] hover:underline font-medium cursor-pointer"
                      >
                        View Sample Window Sticker
                      </button>
                    </div>
                  )}
                </div>

                {/* Recommended VIN Lookup Tools */}
                <div className="fintra-card p-6 border border-slate-300">
                  <h4 className="text-sm font-bold font-display text-[#061A4A] uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Recommended VIN Lookup Tools</span>
                  </h4>

                  <div className="space-y-2.5">
                    <button
                      onClick={onNavigateDecoder}
                      className="w-full p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-left transition-all cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#061A4A] font-mono">
                          <Cpu className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#061A4A] group-hover:text-[#b81d38]">VIN Decoder</p>
                          <p className="text-[10px] font-mono text-slate-500">WMI, VDS & Check Digit</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#b81d38] group-hover:translate-x-0.5 transition-transform" />
                    </button>

                    <button
                      onClick={() => {
                        const warrantyArt = BLOG_ARTICLES.find(a => a.id === '2');
                        if (warrantyArt) handleSelectArticle(warrantyArt);
                      }}
                      className="w-full p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-left transition-all cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-emerald-600 font-mono">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#061A4A] group-hover:text-[#b81d38]">Warranty Check</p>
                          <p className="text-[10px] font-mono text-slate-500">Factory, CPO & Extended</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#b81d38] group-hover:translate-x-0.5 transition-transform" />
                    </button>

                    <button
                      onClick={() => {
                        const buildSheetArt = BLOG_ARTICLES.find(a => a.id === '5');
                        if (buildSheetArt) handleSelectArticle(buildSheetArt);
                      }}
                      className="w-full p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-left transition-all cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-purple-600 font-mono">
                          <Palette className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#061A4A] group-hover:text-[#b81d38]">Paint Code</p>
                          <p className="text-[10px] font-mono text-slate-500">BMW Individual Color Codes</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#b81d38] group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Quick Vehicle Insights Callout */}
                <div className="fintra-card p-6 border border-slate-300 bg-[#09090B] text-white">
                  <h4 className="text-base font-bold font-display mb-1.5 flex items-center gap-2 text-white">
                    <Database className="w-4 h-4 text-amber-400" />
                    <span>Vehicle Insights Network</span>
                  </h4>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed mb-4">
                    Access over 85+ million factory records across BMW, MINI, and Rolls-Royce chassis built since 1980.
                  </p>
                  <button
                    onClick={onNavigateHome}
                    className="w-full py-2.5 bg-[#a81b32] hover:bg-[#911529] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <FileText className="w-3.5 h-3.5" /> Get Window Sticker
                  </button>
                </div>

              </div>

            </div>
          </div>
        </>
      )}

      {/* Shared Footer */}
      <Footer 
        onNavigateHome={onNavigateHome}
        onNavigateDecoder={onNavigateDecoder}
        onNavigateBlog={handleBackToBlogList}
        onOpenSampleModal={onOpenSampleModal}
      />

    </div>
  );
}
