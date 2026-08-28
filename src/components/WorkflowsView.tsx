import { useState } from 'react';
import { Workflow } from '../types';
import { Plus, Search, Filter, Play, MoreVertical, CheckCircle2, PauseCircle, Sparkles, ChevronRight, Settings2 } from 'lucide-react';

interface WorkflowsViewProps {
  workflows: Workflow[];
  onToggleStatus: (id: string) => void;
  onOpenNewWorkflow: () => void;
  onTestWorkflow: (workflow: Workflow) => void;
}

export function WorkflowsView({ workflows, onToggleStatus, onOpenNewWorkflow, onTestWorkflow }: WorkflowsViewProps) {
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const categories = ['All', 'Support', 'Finance', 'Security', 'Sales Ops', 'Data Engineering'];

  const filteredWorkflows = workflows.filter((wf) => {
    const matchesCat = filterCategory === 'All' || wf.category === filterCategory;
    const matchesSearch = wf.name.toLowerCase().includes(searchTerm.toLowerCase()) || wf.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Workflow Automations</h2>
          <p className="text-sm text-slate-500">Design, orchestrate, and test autonomous multi-step AI pipelines.</p>
        </div>
        <button
          onClick={onOpenNewWorkflow}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium shadow-sm transition-all hover:shadow-indigo-500/25 active:scale-98 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create Workflow</span>
        </button>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filterCategory === cat
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search workflows..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      {/* Workflows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredWorkflows.map((wf) => (
          <div key={wf.id} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/60 text-[11px] font-semibold mb-2">
                    {wf.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">{wf.name}</h3>
                </div>
                <button
                  onClick={() => onToggleStatus(wf.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0 ${
                    wf.status === 'active'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100/70'
                      : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100/70'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${wf.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                  <span className="capitalize">{wf.status}</span>
                </button>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-6">{wf.description}</p>

              {/* Steps visualization */}
              <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 mb-6">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5">Execution Pipeline ({wf.steps.length} steps)</div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {wf.steps.map((step, idx) => (
                    <div key={step.id} className="flex items-center gap-2 shrink-0">
                      <div className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 shadow-2xs flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                        <span className="truncate max-w-[120px]">{step.name}</span>
                      </div>
                      {idx < wf.steps.length - 1 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-4 text-slate-500">
                <span>Triggers: <strong className="text-slate-900">{wf.triggersCount.toLocaleString()}</strong></span>
                <span>Success: <strong className="text-emerald-600">{wf.successRate}%</strong></span>
              </div>
              <button
                onClick={() => onTestWorkflow(wf)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium transition-all shadow-2xs"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Test Run</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
