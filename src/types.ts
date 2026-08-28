export interface Workflow {
  id: string;
  name: string;
  description: string;
  category: 'Support' | 'Data Engineering' | 'Sales Ops' | 'Security' | 'Finance';
  status: 'active' | 'paused' | 'draft';
  triggersCount: number;
  successRate: number;
  lastRun: string;
  steps: {
    id: string;
    type: 'trigger' | 'ai' | 'action' | 'filter';
    name: string;
    service: string;
    config: Record<string, string>;
  }[];
}

export interface ExecutionLog {
  id: string;
  workflowId: string;
  workflowName: string;
  status: 'success' | 'running' | 'failed' | 'queued';
  timestamp: string;
  durationMs: number;
  triggerSource: string;
  stepsExecuted: number;
  error?: string;
  payload: {
    input: Record<string, any>;
    output: Record<string, any>;
  };
}

export interface Integration {
  id: string;
  name: string;
  category: string;
  icon: string;
  status: 'connected' | 'disconnected' | 'error';
  latency: string;
  lastSynced: string;
  credentialsConfigured: boolean;
}

export interface SystemMetric {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  timeframe: string;
}
