import { useState } from 'react';
import { Sparkles, Play, Terminal, CheckCircle2, RefreshCw, Copy, Check } from 'lucide-react';

export function AIPlaygroundView() {
  const [prompt, setPrompt] = useState<string>('Analyze the incoming customer support message and extract key entities (Sentiment, Urgency Level, Routing Team, Suggested Response).');
  const [sampleInput, setSampleInput] = useState<string>('Urgent: Our Stripe checkout webhook failed for 3 enterprise accounts during the payment gateway timeout at 2:00 AM UTC.');
  const [responseOutput, setResponseOutput] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleRunAI = () => {
    setIsGenerating(true);
    setResponseOutput('');
    setTimeout(() => {
      setResponseOutput(JSON.stringify({
        sentiment: "Highly Negative / Critical",
        urgencyLevel: "P0 - Emergency",
        affectedSystem: "Stripe Checkout Webhook",
        routingTeam: "Payments & Reliability Engineering",
        suggestedResponse: "Hello, we have detected the webhook timeout issue and our on-call engineer is currently investigating the Stripe transaction logs. We will provide an update within 15 minutes."
      }, null, 2));
      setIsGenerating(false);
    }, 900);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(responseOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">AI Prompt & Workflow Studio</h2>
        <p className="text-sm text-slate-500">Test Gemini 2.5 system prompts, schema extractions, and autonomous reasoning loops.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Configuration */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                AI Model & System Prompt
              </label>
              <span className="px-2.5 py-1 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-full text-xs font-semibold">
                Gemini 2.5 Flash
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">System Instruction / Prompt</label>
              <textarea
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Test Payload Input (JSON or Text)</label>
              <textarea
                rows={4}
                value={sampleInput}
                onChange={(e) => setSampleInput(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
          </div>

          <button
            onClick={handleRunAI}
            disabled={isGenerating}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Executing AI Reasoning...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Run AI Pipeline Test</span>
              </>
            )}
          </button>
        </div>

        {/* Output Console */}
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-white font-semibold text-xs">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span>Execution Output Console</span>
              </div>
              {responseOutput && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                </button>
              )}
            </div>

            <div className="bg-slate-950 rounded-xl p-4 border border-slate-800/80 font-mono text-xs text-indigo-300 min-h-[260px] max-h-[360px] overflow-auto">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center h-48 gap-3 text-slate-400">
                  <RefreshCw className="w-6 h-6 animate-spin text-indigo-400" />
                  <span>Synthesizing structured response with Gemini 2.5...</span>
                </div>
              ) : responseOutput ? (
                <pre className="whitespace-pre-wrap">{responseOutput}</pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-slate-500 text-center">
                  <Sparkles className="w-8 h-8 mb-2 opacity-40" />
                  <span>Configure prompt & sample input, then click "Run AI Pipeline Test" to inspect results.</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Tokens: 384 prompt / 142 completion</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Latency: 310ms
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
