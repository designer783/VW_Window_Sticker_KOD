import React, { useState } from 'react';
import { Cpu, ShieldCheck, Factory, Layers, Info } from 'lucide-react';

interface VinSegment {
  id: string;
  name: string;
  positions: string;
  code: string;
  description: string;
  gmExample: string;
}

const VIN_SEGMENTS: VinSegment[] = [
  {
    id: 'wmi',
    name: 'World Manufacturer Identifier (WMI)',
    positions: '1st - 3rd',
    code: '1G1 / 1GC / 1GY',
    description: 'Identifies the vehicle manufacturer, country of origin, and division (e.g., 1G1 = Chevrolet Passenger Cars, 1GC = Chevrolet Trucks, 1GY = Cadillac).',
    gmExample: '1G1 = Chevrolet USA | 1GK = GMC Truck | 1GY = Cadillac USA'
  },
  {
    id: 'vds',
    name: 'Vehicle Descriptor Section (VDS)',
    positions: '4th - 8th',
    code: 'Y82D4 / SKBEC',
    description: 'Encodes body style, engine displacement, trim series, transmission type, and active restraint systems.',
    gmExample: 'Corvette Stingray Z51 / Silverado 1500 Crew Cab Trail Boss'
  },
  {
    id: 'check',
    name: 'Security Check Digit',
    positions: '9th',
    code: 'X / 8 / M',
    description: 'Calculated via a mathematical modulus 11 formula mandated by NHTSA to verify VIN authenticity and prevent fraud.',
    gmExample: 'Calculated ISO 3779 checksum digit'
  },
  {
    id: 'year',
    name: 'Factory Model Year',
    positions: '10th',
    code: 'S / T / R',
    description: 'Encodes the exact factory production model year (e.g. S = 2025, T = 2026, R = 2024, N = 2022).',
    gmExample: 'S = 2025 Model Year | T = 2026 Model Year'
  },
  {
    id: 'plant',
    name: 'Assembly Plant Code',
    positions: '11th',
    code: '5 / 0 / Z',
    description: 'Pinpoints the specific GM manufacturing assembly facility where the vehicle was constructed.',
    gmExample: '5 = Bowling Green, KY (Corvette) | 0 = Fort Wayne, IN (Silverado/Sierra) | Z = Roanoke, IN'
  },
  {
    id: 'seq',
    name: 'Production Serial Sequence',
    positions: '12th - 17th',
    code: '123456',
    description: 'Unique sequential chassis production number assigned as the vehicle moves along the assembly line.',
    gmExample: 'Chassis #5123456 off the assembly line'
  }
];

export const VinAnatomyVisualizer: React.FC = () => {
  const [selectedSegment, setSelectedSegment] = useState<VinSegment>(VIN_SEGMENTS[0]);

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 text-slate-800 font-sans shadow-sm relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0052CC] flex items-center justify-center font-bold">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 tracking-tight">
              GM 17-Digit VIN Anatomy
            </h4>
            <span className="text-xs text-slate-500 font-sans">Interactive ISO-3779 Specification Breakdown</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-blue-700 bg-blue-50/80 px-3 py-1.5 rounded-full border border-blue-100">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span>Click any block to inspect</span>
        </div>
      </div>

      {/* Interactive VIN Blocks */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-5">
        {VIN_SEGMENTS.map((seg) => {
          const isSelected = selectedSegment.id === seg.id;
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => setSelectedSegment(seg)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#0052CC] border-[#0052CC] text-white shadow-md shadow-blue-500/15 translate-y-[-1px]'
                  : 'bg-slate-50/80 border-slate-200/80 hover:bg-slate-100/80 hover:border-slate-300 text-slate-700'
              }`}
            >
              <div className={`text-[10px] font-mono font-bold mb-1 flex items-center justify-between ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                <span>{seg.positions}</span>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />}
              </div>
              <div className={`text-base font-mono font-bold tracking-wider mb-1 ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                {seg.code}
              </div>
              <div className={`text-[11px] font-medium truncate ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                {seg.id.toUpperCase()}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Segment Info Detail Panel */}
      <div className="bg-slate-50/90 rounded-xl p-4 sm:p-5 border border-slate-200/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-[#0052CC] text-white font-mono text-xs font-bold uppercase tracking-wider">
              {selectedSegment.positions}
            </span>
            <h5 className="text-base font-bold text-slate-900">
              {selectedSegment.name}
            </h5>
          </div>
          <span className="text-xs font-mono text-blue-700 font-semibold bg-blue-50 px-2.5 py-1 rounded border border-blue-100">
            Sample: {selectedSegment.code}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3 font-sans">
          {selectedSegment.description}
        </p>
        <div className="pt-2.5 border-t border-slate-200/80 flex items-center gap-2 text-xs font-sans text-slate-600">
          <Factory className="w-3.5 h-3.5 text-[#0052CC] shrink-0" />
          <span><strong className="text-slate-900">GM OEM Application:</strong> {selectedSegment.gmExample}</span>
        </div>
      </div>
    </div>
  );
};
