import { SystemMetric, ExecutionLog, Workflow } from '../types';
import { initialMetrics, executionChartData } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TrendingUp, ArrowUpRight, CheckCircle2, AlertCircle, Clock, Zap, Play, Plus, RefreshCw } from 'lucide-react';

interface DashboardViewProps {
  workflows: Workflow[];
  logs: ExecutionLog[];
  onNavigateTab: (tab: string) => void;
  onOpenNewWorkflow: () => void;
}

export function DashboardView({ workflows, logs, onNavigateTab, onOpenNewWorkflow }: DashboardViewProps) {
  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-violet-950 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            Autonomous Operations Command Center
          </div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Welcome back, Engineering Lead</h2>
          <p className="text-slate-300 text-sm leading-relaxed mb-6">
            Operun AI agents are actively monitoring 38 workflows across 7 integrated enterprise tools. 1.4M events processed this week with 99.4% precision.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenNewWorkflow}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-medium shadow-md shadow-indigo-600/30 transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Build New Workflow
            </button>
            <button
              onClick={() => onNavigateTab('logs')}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium border border-white/10 transition-all flex items-center gap-2"
            >
              <span>View Live Logs</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {initialMetrics.map((metric, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
            <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
              <span>{metric.title}</span>
              <span className="text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {metric.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-slate-900 tracking-tight mb-1">{metric.value}</div>
            <div className="text-[11px] text-slate-400">{metric.timeframe}</div>
          </div>
        ))}
      </div>

      {/* Analytics Chart & Active Workflows section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Execution Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">Execution Volume & Success Rate</h3>
              <p className="text-xs text-slate-500">Hourly automated transactions processed across connected pipelines</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                <span className="w-3 h-3 rounded-full bg-indigo-600 inline-block"></span> Total
              </span>
              <span className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span> Success
              </span>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={executionChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorExec" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorSucc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="executions" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorExec)" />
                <Area type="monotone" dataKey="success" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorSucc)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Workflows List */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900">Active Workflows</h3>
              <button
                onClick={() => onNavigateTab('workflows')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View all ({workflows.length})
              </button>
            </div>
            <div className="space-y-3">
              {workflows.slice(0, 4).map((wf) => (
                <div key={wf.id} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-slate-900 truncate max-w-[180px]">{wf.name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      wf.status === 'active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' : 'bg-amber-50 text-amber-700 border border-amber-200/60'
                    }`}>
                      {wf.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{wf.category}</span>
                    <span className="font-medium text-slate-700">{wf.successRate}% success</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('workflows')}
            className="w-full mt-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-medium transition-colors"
          >
            Manage All Workflows
          </button>
        </div>
      </div>

      {/* Recent Execution Logs Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Recent Pipeline Executions</h3>
            <p className="text-xs text-slate-500">Real-time trace logs of AI triggers and automated actions</p>
          </div>
          <button
            onClick={() => onNavigateTab('logs')}
            className="px-3.5 py-1.5 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            View Full Logs
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/75 border-b border-slate-200 text-slate-500 text-xs font-semibold">
              <tr>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Workflow Name</th>
                <th className="px-6 py-3">Trigger Source</th>
                <th className="px-6 py-3">Duration</th>
                <th className="px-6 py-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      log.status === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' :
                      log.status === 'running' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/60' :
                      'bg-rose-50 text-rose-700 border border-rose-200/60'
                    }`}>
                      {log.status === 'success' && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {log.status === 'running' && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                      {log.status === 'failed' && <AlertCircle className="w-3.5 h-3.5" />}
                      <span className="capitalize">{log.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-900">{log.workflowName}</td>
                  <td className="px-6 py-4 text-slate-600 text-xs font-mono">{log.triggerSource}</td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{log.durationMs}ms</td>
                  <td className="px-6 py-4 text-slate-500 text-xs">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
