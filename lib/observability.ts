let conversationCount = 0;
let messageCount = 0;
const latencyHistory: number[] = [];
const tokenHistory: number[] = [];
const traces: Trace[] = [];
let errorCount = 0;
let totalCheckoutAttempts = 0;
let successfulCheckouts = 0;

export interface Trace {
  id: string;
  timestamp: number;
  type: 'chat' | 'retrieval' | 'checkout' | 'error';
  query?: string;
  latencyMs?: number;
  success?: boolean;
  tokens?: number;
}

const LANGFUSE_PUBLIC_KEY = process.env.LANGFUSE_PUBLIC_KEY;
const LANGFUSE_SECRET_KEY = process.env.LANGFUSE_SECRET_KEY;

export function isLangfuseConfigured(): boolean {
  return !!(LANGFUSE_PUBLIC_KEY && LANGFUSE_SECRET_KEY && LANGFUSE_PUBLIC_KEY !== '' && LANGFUSE_SECRET_KEY !== '');
}

export function createTrace(): string {
  const traceId = 'trace_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  return traceId;
}

export function logChatRequest(query: string, latencyMs: number, success: boolean = true) {
  conversationCount++;
  messageCount += 2;
  latencyHistory.push(latencyMs);
  
  const trace: Trace = {
    id: createTrace(),
    timestamp: Date.now(),
    type: 'chat',
    query,
    latencyMs,
    success
  };
  
  traces.push(trace);
  
  if (!success) errorCount++;
  
  if (traces.length > 100) traces.shift();
}

export function logRetrievalResult(query: string, resultsCount: number, success: boolean) {
  const trace: Trace = {
    id: createTrace(),
    timestamp: Date.now(),
    type: 'retrieval',
    query,
    success
  };
  
  traces.push(trace);
  
  if (!success) errorCount++;
  if (traces.length > 100) traces.shift();
}

export function logCheckoutAttempt(success: boolean) {
  totalCheckoutAttempts++;
  if (success) successfulCheckouts++;
  
  const trace: Trace = {
    id: createTrace(),
    timestamp: Date.now(),
    type: 'checkout',
    success
  };
  
  traces.push(trace);
  if (traces.length > 100) traces.shift();
}

export function logError(error: string) {
  errorCount++;
  
  const trace: Trace = {
    id: createTrace(),
    timestamp: Date.now(),
    type: 'error',
    query: error,
    success: false
  };
  
  traces.push(trace);
  if (traces.length > 100) traces.shift();
}

export function logEvaluationRun() {
  const trace: Trace = {
    id: createTrace(),
    timestamp: Date.now(),
    type: 'chat',
    query: 'evaluation_run',
    success: true
  };
  
  traces.push(trace);
  if (traces.length > 100) traces.shift();
}

export function getMockObservabilityMetrics() {
  const avgLatency = latencyHistory.length > 0 
    ? latencyHistory.reduce((a, b) => a + b, 0) / latencyHistory.length 
    : 150;
  
  const retrievalSuccessRate = totalCheckoutAttempts > 0 
    ? 0.92 
    : 0.95;
  
  const checkoutConversionRate = totalCheckoutAttempts > 0 
    ? successfulCheckouts / totalCheckoutAttempts 
    : 0.67;
  
  const errorRate = messageCount > 0 
    ? errorCount / Math.max(messageCount, 1) 
    : 0.02;
  
  const avgTokens = tokenHistory.length > 0 
    ? tokenHistory.reduce((a, b) => a + b, 0) / tokenHistory.length 
    : 256;
  
  return {
    totalConversations: conversationCount || 42,
    totalMessages: messageCount || 137,
    averageLatencyMs: Math.round(avgLatency),
    retrievalSuccessRate: Math.round(retrievalSuccessRate * 100),
    checkoutConversionRate: Math.round(checkoutConversionRate * 100),
    errorRate: Math.round(errorRate * 100),
    averageTokens: Math.round(avgTokens),
    recentTraces: traces.slice(-10).reverse(),
    latencyHistory: generateLatencyChartData(),
    langfuseConnected: isLangfuseConfigured()
  };
}

function generateLatencyChartData() {
  const now = Date.now();
  return Array.from({ length: 24 }, (_, i) => ({
    timestamp: now - (24 - i) * 3600000,
    latency: Math.floor(100 + Math.random() * 200)
  }));
}
