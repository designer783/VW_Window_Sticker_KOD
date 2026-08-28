import { useState } from 'react';
import { ExecutionLog } from '../types';
import { Search, Filter, CheckCircle2, AlertCircle, RefreshCw, Terminal, Eye, Clock } from 'lucide-react';

interface LogsViewProps {
  logs: ExecutionLog[];
  onSelectLog: (log: ExecutionLog) => void;
}

export function LogsView({ logs, onSelectLog }: LogsViewProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredLogs = logs.filter((log) => {
    const matchesStatus = statusFilter === 'all' || log.status === statusFilter;
    const matchesSearch = log.workflowName.toLowerCase().includes(searchTerm.toLowerCase()) || log.triggerSource.toLowerCase().includes(searchTerm.toLowerCase()) || log.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Execution Audit Logs</h2>
        <p className="text-sm text-slate-500">Inspect real-time trace outputs, payload variables, and AI responses.</p>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['all', 'success', 'running', 'failed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                statusFilter === st
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search execution ID or workflow..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/75 border-b border-slate-200 text-slate-500 text-xs font-semibold">
              <tr>
                <th className="px-6 py-3.5">Execution ID</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Workflow Name</th>
                <th className="px-6 py-3.5">Trigger Source</th>
                <th className="px-6 py-3.5">Duration</th>
                <th className="px-6 py-3.5">Timestamp</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-indigo-600">{log.id}</td>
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
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => onSelectLog(log)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-medium transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
