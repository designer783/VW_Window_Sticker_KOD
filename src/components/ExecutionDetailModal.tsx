import { ExecutionLog } from '../types';
import { X, CheckCircle2, AlertCircle, RefreshCw, Terminal, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ExecutionDetailModalProps {
  log: ExecutionLog | null;
  onClose: () => void;
}

export function ExecutionDetailModal({ log, onClose }: ExecutionDetailModalProps) {
  const [copied, setCopied] = useState<boolean>(false);

  if (!log) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(log, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4 shrink-0">
          <div className="flex items-center gap-3">
            <span className={`w-3 h-3 rounded-full ${
              log.status === 'success' ? 'bg-emerald-500' :
              log.status === 'running' ? 'bg-indigo-500 animate-ping' : 'bg-rose-500'
            }`}></span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">{log.workflowName}</h3>
                <span className="font-mono text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                  {log.id}
                </span>
              </div>
              <p className="text-xs text-slate-500">Trigger: {log.triggerSource} • {log.timestamp}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-medium transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {log.error && (
          <div className="mb-4 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 font-medium flex items-center gap-2 shrink-0">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Error: {log.error}</span>
          </div>
        )}

        <div className="space-y-4 flex-1 overflow-y-auto pr-1">
          <div>
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Input Payload</div>
            <div className="bg-slate-900 text-indigo-300 font-mono text-xs p-4 rounded-xl overflow-x-auto">
              <pre>{JSON.stringify(log.payload.input, null, 2)}</pre>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Execution Output & Trace</div>
            <div className="bg-slate-900 text-emerald-300 font-mono text-xs p-4 rounded-xl overflow-x-auto">
              <pre>{JSON.stringify(log.payload.output, null, 2)}</pre>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="text-[11px] text-slate-400 font-medium">Duration</div>
              <div className="text-sm font-bold text-slate-800">{log.durationMs}ms</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="text-[11px] text-slate-400 font-medium">Steps Executed</div>
              <div className="text-sm font-bold text-slate-800">{log.stepsExecuted} steps</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="text-[11px] text-slate-400 font-medium">Status</div>
              <div className="text-sm font-bold capitalize text-slate-800">{log.status}</div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 mt-4 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
}
