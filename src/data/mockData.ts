import { Workflow, ExecutionLog, Integration, SystemMetric } from '../types';

export const initialMetrics: SystemMetric[] = [
  { title: 'Total Executions', value: '1,482,904', change: '+14.2%', trend: 'up', timeframe: 'vs last week' },
  { title: 'Automation Success Rate', value: '99.4%', change: '+0.8%', trend: 'up', timeframe: 'vs last week' },
  { title: 'Active AI Workflows', value: '38', change: '+4 new', trend: 'up', timeframe: 'this month' },
  { title: 'Time Saved (Hours)', value: '3,240 hrs', change: '+28%', trend: 'up', timeframe: 'this month' },
];

export const initialWorkflows: Workflow[] = [
  {
    id: 'wf-1',
    name: 'Customer Support Triage & Sentiment Router',
    description: 'Ingests inbound Zendesk / Intercom tickets, runs sentiment analysis via Gemini, and routes VIPs to Slack.',
    category: 'Support',
    status: 'active',
    triggersCount: 41250,
    successRate: 99.8,
    lastRun: '2 mins ago',
    steps: [
      { id: 's1', type: 'trigger', name: 'New Support Ticket Webhook', service: 'Intercom', config: { event: 'ticket.created' } },
      { id: 's2', type: 'ai', name: 'Gemini Intent & Sentiment Analysis', service: 'Google AI', config: { model: 'gemini-2.5-flash', prompt: 'Analyze urgency and category' } },
      { id: 's3', type: 'filter', name: 'Check VIP Tier', service: 'CRM', config: { condition: 'tier == "Enterprise"' } },
      { id: 's4', type: 'action', name: 'Dispatch High-Priority Slack Alert', service: 'Slack', config: { channel: '#vip-support' } },
    ],
  },
  {
    id: 'wf-2',
    name: 'Automated Invoice Data Extraction & ERP Sync',
    description: 'Parses PDF invoices from vendor emails, extracts line items with OCR + LLM, and posts to QuickBooks.',
    category: 'Finance',
    status: 'active',
    triggersCount: 8420,
    successRate: 98.2,
    lastRun: '14 mins ago',
    steps: [
      { id: 's1', type: 'trigger', name: 'Incoming PDF Email Attachment', service: 'Gmail', config: { folder: 'Invoices' } },
      { id: 's2', type: 'ai', name: 'Extract Invoice Fields (JSON)', service: 'Google AI', config: { schema: 'InvoiceSchema' } },
      { id: 's3', type: 'action', name: 'Create Bill in ERP', service: 'QuickBooks', config: { endpoint: '/v3/company/bill' } },
    ],
  },
  {
    id: 'wf-3',
    name: 'GitHub PR Automated Security & Compliance Scan',
    description: 'Triggers on pull requests, analyzes code changes for security vulnerabilities, and comments directly on GitHub.',
    category: 'Security',
    status: 'active',
    triggersCount: 19300,
    successRate: 99.1,
    lastRun: '1 hour ago',
    steps: [
      { id: 's1', type: 'trigger', name: 'GitHub Pull Request Opened', service: 'GitHub', config: { action: 'opened,synchronize' } },
      { id: 's2', type: 'ai', name: 'Deep Security Review', service: 'Gemini Pro', config: { focus: 'OWASP Top 10' } },
      { id: 's3', type: 'action', name: 'Post PR Review Comment', service: 'GitHub API', config: { mode: 'comment' } },
    ],
  },
  {
    id: 'wf-4',
    name: 'Sales Lead Enrichment & HubSpot Sync',
    description: 'Enriches new signups with company firmographics from Clearbit and syncs lead scores into HubSpot CRM.',
    category: 'Sales Ops',
    status: 'paused',
    triggersCount: 5210,
    successRate: 97.5,
    lastRun: '2 days ago',
    steps: [
      { id: 's1', type: 'trigger', name: 'New User Signup', service: 'PostgreSQL', config: { table: 'users' } },
      { id: 's2', type: 'action', name: 'Enrich Company Profile', service: 'Clearbit', config: { lookup: 'domain' } },
      { id: 's3', type: 'action', name: 'Upsert HubSpot Contact', service: 'HubSpot', config: { pipeline: 'Enterprise' } },
    ],
  },
  {
    id: 'wf-5',
    name: 'Weekly Executive AI Summary Report',
    description: 'Compiles metrics from GitHub, Stripe, and Jira, generates executive insights with Gemini, and emails leadership.',
    category: 'Data Engineering',
    status: 'active',
    triggersCount: 52,
    successRate: 100,
    lastRun: '3 days ago',
    steps: [
      { id: 's1', type: 'trigger', name: 'Scheduled Cron (Monday 8 AM)', service: 'Cron', config: { schedule: '0 8 * * 1' } },
      { id: 's2', type: 'action', name: 'Fetch Metrics APIs', service: 'Multiple', config: { timeout: '15s' } },
      { id: 's3', type: 'ai', name: 'Synthesize Executive Report', service: 'Gemini Pro', config: { template: 'exec-summary' } },
      { id: 's4', type: 'action', name: 'Send Slack & Email Digest', service: 'Resend', config: { recipient: 'execs@company.com' } },
    ],
  },
];

export const initialLogs: ExecutionLog[] = [
  {
    id: 'exec-9821',
    workflowId: 'wf-1',
    workflowName: 'Customer Support Triage & Sentiment Router',
    status: 'success',
    timestamp: '2 mins ago',
    durationMs: 420,
    triggerSource: 'Intercom Webhook #8849',
    stepsExecuted: 4,
    payload: {
      input: { ticketId: 'TCK-9921', user: 'sarah@acme.corp', message: 'Urgent: API rate limit exceeded on production cluster.' },
      output: { sentiment: 'Negative / Urgent', assignedTier: 'Enterprise', slackChannel: '#vip-support', routed: true }
    }
  },
  {
    id: 'exec-9820',
    workflowId: 'wf-2',
    workflowName: 'Automated Invoice Data Extraction & ERP Sync',
    status: 'success',
    timestamp: '14 mins ago',
    durationMs: 1150,
    triggerSource: 'Gmail Attachment Scanner',
    stepsExecuted: 3,
    payload: {
      input: { filename: 'AWS_Invoice_Aug2026.pdf', sizeBytes: 245000 },
      output: { vendor: 'Amazon Web Services', totalAmount: '$4,120.50', invoiceNumber: 'AWS-2026-08', qbId: 'BILL-4091' }
    }
  },
  {
    id: 'exec-9819',
    workflowId: 'wf-3',
    workflowName: 'GitHub PR Automated Security & Compliance Scan',
    status: 'running',
    timestamp: 'Just now',
    durationMs: 820,
    triggerSource: 'GitHub Webhook (PR #142)',
    stepsExecuted: 2,
    payload: {
      input: { repo: 'operun-core', prNumber: 142, author: 'alex-dev', filesChanged: 7 },
      output: { status: 'Scanning AST nodes with Gemini 2.5...' }
    }
  },
  {
    id: 'exec-9818',
    workflowId: 'wf-1',
    workflowName: 'Customer Support Triage & Sentiment Router',
    status: 'success',
    timestamp: '31 mins ago',
    durationMs: 380,
    triggerSource: 'Intercom Webhook #8848',
    stepsExecuted: 4,
    payload: {
      input: { ticketId: 'TCK-9920', user: 'mark@startup.io', message: 'How do I export CSV reports?' },
      output: { sentiment: 'Neutral', assignedTier: 'Standard', slackChannel: '#support-general', routed: true }
    }
  },
  {
    id: 'exec-9817',
    workflowId: 'wf-2',
    workflowName: 'Automated Invoice Data Extraction & ERP Sync',
    status: 'failed',
    timestamp: '1 hour ago',
    durationMs: 2400,
    triggerSource: 'Gmail Attachment Scanner',
    stepsExecuted: 2,
    error: 'QuickBooks API rate limit exceeded (HTTP 429)',
    payload: {
      input: { filename: 'Stripe_Fee_Statement.pdf', sizeBytes: 112000 },
      output: { error: 'Rate limit hit, retry scheduled in 5m' }
    }
  }
];

export const initialIntegrations: Integration[] = [
  { id: 'int-1', name: 'Google AI (Gemini)', category: 'AI Engine', icon: 'Sparkles', status: 'connected', latency: '42ms', lastSynced: 'Real-time', credentialsConfigured: true },
  { id: 'int-2', name: 'Slack Enterprise', category: 'Communication', icon: 'MessageSquare', status: 'connected', latency: '65ms', lastSynced: '1m ago', credentialsConfigured: true },
  { id: 'int-3', name: 'GitHub Cloud', category: 'DevOps', icon: 'GitBranch', status: 'connected', latency: '88ms', lastSynced: 'Just now', credentialsConfigured: true },
  { id: 'int-4', name: 'PostgreSQL Database', category: 'Database', icon: 'Database', status: 'connected', latency: '12ms', lastSynced: 'Real-time', credentialsConfigured: true },
  { id: 'int-5', name: 'HubSpot CRM', category: 'Sales & Marketing', icon: 'Users', status: 'connected', latency: '110ms', lastSynced: '5m ago', credentialsConfigured: true },
  { id: 'int-6', name: 'Stripe Billing', category: 'Finance', icon: 'CreditCard', status: 'connected', latency: '54ms', lastSynced: '10m ago', credentialsConfigured: true },
  { id: 'int-7', name: 'Intercom Support', category: 'Support', icon: 'Headphones', status: 'disconnected', latency: '-', lastSynced: 'Never', credentialsConfigured: false },
];

export const executionChartData = [
  { time: '00:00', executions: 4200, success: 4180 },
  { time: '04:00', executions: 2100, success: 2095 },
  { time: '08:00', executions: 12400, success: 12350 },
  { time: '12:00', executions: 18900, success: 18810 },
  { time: '16:00', executions: 15600, success: 15520 },
  { time: '20:00', executions: 9400, success: 9380 },
];
