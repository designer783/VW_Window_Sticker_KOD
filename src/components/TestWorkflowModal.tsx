import { Workflow, ExecutionLog } from '../types';
import { X, Play, Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

interface TestWorkflowModalProps {
  workflow: Workflow | null;
  onClose: () => void;
  onRunTest: (log: ExecutionLog) => void;
}

export function TestWorkflowModal({ workflow, onClose, onRunTest }: TestWorkflowModalProps) {
  const [testPayload, setTestPayload] = useState<string>('{\n  "event": "test.trigger",\n  "source": "Operun CLI",\n  "payload": {\n    "id": "TST-999",\n    "message": "Simulating automated pipeline run"\n  }\n}');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [result, setResult] = useState<string>('');

  if (!workflow) return null;

  const handleExecute = () => {
    setIsRunning(true);
    setResult('');
    setTimeout(() => {
      const output = {
        success: true,
        workflowId: workflow.id,
        workflowName: workflow.name,
        stepsExecuted: workflow.steps.length,
        executionTimeMs: Math.floor(Math.random() * 300) + 180,
        aiAnalysis: {
          sentiment: "Positive / Nominal",
          confidenceScore: 0.992,
          actionsTriggered: workflow.steps.map(s => s.name)
        }
      };

      setResult(JSON.stringify(output, null, 2));
      setIsRunning(false);

      const newLog: ExecutionLog = {
        id: `exec-${Math.floor(Math.random() * 90000) + 10000}`,
        workflowId: workflow.id,
        workflowName: workflow.name,
        status: 'success',
        timestamp: 'Just now',
        durationMs: output.executionTimeMs,
        triggerSource: 'Manual Test Studio',
        stepsExecuted: workflow.steps.length,
        payload: {
          input: JSON.parse(testPayload),
          output
        }
      };

      onRunTest(newLog);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Play className="w-4 h-4 fill-current" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Test Run: {workflow.name}</h3>
              <p className="text-xs text-slate-500">Simulate execution with test payload</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Simulation Payload (JSON)</label>
            <textarea
              rows={5}
              value={testPayload}
              onChange={(e) => setTestPayload(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          {result && (
            <div>
              <label className="block text-xs font-semibold text-emerald-700 mb-1.5 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Execution Result
              </label>
              <div className="bg-slate-900 text-emerald-300 font-mono text-xs p-3.5 rounded-xl max-h-40 overflow-auto">
                <pre>{result}</pre>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleExecute}
              disabled={isRunning}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isRunning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isRunning ? 'Running...' : 'Execute Test Run'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
