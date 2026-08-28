import { LayoutDashboard, Workflow, Terminal, Cpu, Settings, Activity, Layers, HelpCircle } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeWorkflowsCount: number;
}

export function Sidebar({ activeTab, setActiveTab, activeWorkflowsCount }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'workflows', label: 'Workflows', icon: Workflow, badge: activeWorkflowsCount },
    { id: 'logs', label: 'Execution Logs', icon: Terminal },
    { id: 'integrations', label: 'Integrations', icon: Cpu },
    { id: 'playground', label: 'AI Playground', icon: Activity },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0 select-none">
      <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-800/80">
        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-600/30">
          O
        </div>
        <div>
          <h1 className="font-bold text-white tracking-wide text-base">Operun</h1>
          <p className="text-[11px] text-slate-400 font-medium">Autonomous Operations</p>
        </div>
      </div>

      <div className="px-4 py-6 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <div className="px-3 pb-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Platform
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      isActive ? 'bg-indigo-700 text-white' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="pt-6 border-t border-slate-800 space-y-4">
          <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping"></span>
              Gemini 2.5 Engine
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
              Autonomous reasoning & multi-step execution active.
            </p>
            <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full w-[84%] rounded-full"></div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>v2.8.4 Enterprise</span>
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Secure
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
