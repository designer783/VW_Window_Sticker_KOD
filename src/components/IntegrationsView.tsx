import { useState } from 'react';
import { Integration } from '../types';
import { Cpu, Sparkles, MessageSquare, GitBranch, Database, Users, CreditCard, Headphones, CheckCircle2, AlertCircle, RefreshCw, Plus, Settings } from 'lucide-react';

interface IntegrationsViewProps {
  integrations: Integration[];
  onToggleIntegration: (id: string) => void;
}

export function IntegrationsView({ integrations, onToggleIntegration }: IntegrationsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI Engine', 'Communication', 'DevOps', 'Database', 'Sales & Marketing', 'Finance', 'Support'];

  const filteredIntegrations = integrations.filter(
    (int) => selectedCategory === 'All' || int.category === selectedCategory
  );

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Enterprise Integrations</h2>
        <p className="text-sm text-slate-500">Securely connect cloud services, LLM engines, and databases to power workflows.</p>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-2 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((int) => (
          <div key={int.id} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-xs">
                  {int.icon === 'Sparkles' && <Sparkles className="w-6 h-6" />}
                  {int.icon === 'MessageSquare' && <MessageSquare className="w-6 h-6" />}
                  {int.icon === 'GitBranch' && <GitBranch className="w-6 h-6" />}
                  {int.icon === 'Database' && <Database className="w-6 h-6" />}
                  {int.icon === 'Users' && <Users className="w-6 h-6" />}
                  {int.icon === 'CreditCard' && <CreditCard className="w-6 h-6" />}
                  {int.icon === 'Headphones' && <Headphones className="w-6 h-6" />}
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${
                  int.status === 'connected' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' : 'bg-slate-100 text-slate-600'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${int.status === 'connected' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></span>
                  <span className="capitalize">{int.status}</span>
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-1">{int.name}</h3>
              <p className="text-xs text-slate-500 mb-4 font-medium">{int.category}</p>

              <div className="space-y-2 bg-slate-50 rounded-xl p-3.5 border border-slate-100 text-xs mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">API Latency</span>
                  <span className="font-mono font-semibold text-slate-700">{int.latency}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Last Synced</span>
                  <span className="font-medium text-slate-700">{int.lastSynced}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onToggleIntegration(int.id)}
              className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                int.status === 'connected'
                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{int.status === 'connected' ? 'Configure Integration' : 'Connect Service'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
