import { useState, FormEvent } from 'react';
import { Workflow } from '../types';
import { X, Sparkles, Plus, Trash2 } from 'lucide-react';

interface WorkflowModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (workflow: Workflow) => void;
}

export function WorkflowModal({ isOpen, onClose, onSave }: WorkflowModalProps) {
  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [category, setCategory] = useState<Workflow['category']>('Support');
  const [steps, setSteps] = useState([
    { id: '1', type: 'trigger' as const, name: 'Webhook Trigger', service: 'Intercom', config: {} },
    { id: '2', type: 'ai' as const, name: 'Gemini Analysis', service: 'Google AI', config: {} },
    { id: '3', type: 'action' as const, name: 'Slack Notification', service: 'Slack', config: {} }
  ]);

  if (!isOpen) return null;

  const handleAddStep = () => {
    setSteps([...steps, { id: Date.now().toString(), type: 'action', name: 'New Action', service: 'API', config: {} }]);
  };

  const handleRemoveStep = (id: string) => {
    if (steps.length <= 1) return;
    setSteps(steps.filter(s => s.id !== id));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newWorkflow: Workflow = {
      id: `wf-${Date.now()}`,
      name,
      description,
      category,
      status: 'active',
      triggersCount: 0,
      successRate: 100,
      lastRun: 'Just created',
      steps
    };

    onSave(newWorkflow);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Create Autonomous Workflow</h3>
              <p className="text-xs text-slate-500">Configure multi-step AI triggers and actions</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Workflow Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Automated Invoice Parser & ERP Sync"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Workflow['category'])}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              >
                <option value="Support">Support</option>
                <option value="Finance">Finance</option>
                <option value="Security">Security</option>
                <option value="Sales Ops">Sales Ops</option>
                <option value="Data Engineering">Data Engineering</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Initial Status</label>
              <div className="px-3 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-medium text-emerald-700 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Active on save
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              rows={2}
              placeholder="Describe what this workflow automates..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Pipeline Steps</label>
              <button
                type="button"
                onClick={handleAddStep}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Step
              </button>
            </div>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {steps.map((step, idx) => (
                <div key={step.id} className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-bold text-[10px] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={step.name}
                    onChange={(e) => {
                      const updated = [...steps];
                      updated[idx].name = e.target.value;
                      setSteps(updated);
                    }}
                    className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                  <select
                    value={step.type}
                    onChange={(e) => {
                      const updated = [...steps];
                      updated[idx].type = e.target.value as any;
                      setSteps(updated);
                    }}
                    className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700"
                  >
                    <option value="trigger">Trigger</option>
                    <option value="ai">AI LLM</option>
                    <option value="action">Action</option>
                    <option value="filter">Filter</option>
                  </select>
                  {steps.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveStep(step.id)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all"
            >
              Create Workflow
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
