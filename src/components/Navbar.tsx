import { Bell, Search, Sparkles, ShieldCheck, Terminal } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onOpenNewWorkflow: () => void;
}

export function Navbar({ searchTerm, setSearchTerm, onOpenNewWorkflow }: NavbarProps) {
  return (
    <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search workflows, logs, integrations, or triggers (⌘K)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200/60 rounded-full text-xs font-medium text-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          All Systems Operational
        </div>

        <button
          onClick={onOpenNewWorkflow}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium shadow-sm transition-all hover:shadow-indigo-500/25 active:scale-98"
        >
          <Sparkles className="w-4 h-4" />
          <span>New Workflow</span>
        </button>

        <div className="relative">
          <button className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full"></span>
          </button>
        </div>

        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
            OP
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-semibold text-slate-900">Operations Hub</div>
            <div className="text-[11px] text-slate-500">Enterprise Edition</div>
          </div>
        </div>
      </div>
    </header>
  );
}
