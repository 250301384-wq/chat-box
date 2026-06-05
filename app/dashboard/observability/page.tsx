'use client';

import { useEffect, useState } from 'react';
import { Activity, BarChart3, Clock, CreditCard, Database, RefreshCw, ShieldAlert } from 'lucide-react';
import MetricCard from '@/components/MetricCard';
import { getMockObservabilityMetrics } from '@/lib/observability';

type Metrics = ReturnType<typeof getMockObservabilityMetrics>;

export default function ObservabilityPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  const refreshMetrics = () => {
    setMetrics(getMockObservabilityMetrics());
  };

  useEffect(() => {
    refreshMetrics();
  }, []);

  if (!metrics) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-10 text-center shadow-sm">
        <p className="font-medium text-gray-700">Loading observability metrics...</p>
      </div>
    );
  }

  const maxLatency = Math.max(...metrics.latencyHistory.map((point) => point.latency));

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-teal-700">Operations</p>
          <h1 className="text-3xl font-bold text-gray-950">Observability Dashboard</h1>
          <p className="mt-1 text-gray-600">Monitor chat activity, retrieval health, checkout conversion, and recent traces.</p>
        </div>
        <button
          type="button"
          onClick={refreshMetrics}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 shadow-sm hover:bg-gray-50"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Refresh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Conversations" value={metrics.totalConversations} icon={Activity} description="Total chat sessions" colorClass="bg-teal-50 text-teal-700" />
        <MetricCard title="Messages" value={metrics.totalMessages} icon={Database} description="User and assistant turns" colorClass="bg-sky-50 text-sky-700" />
        <MetricCard title="Avg Latency" value={`${metrics.averageLatencyMs}ms`} icon={Clock} description="Mock service timing" colorClass="bg-amber-50 text-amber-700" />
        <MetricCard title="Error Rate" value={`${metrics.errorRate}%`} icon={ShieldAlert} description="Failed tracked events" colorClass="bg-rose-50 text-rose-700" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-950">Latency Trend</h2>
              <p className="text-sm text-gray-500">Last 24 hourly samples</p>
            </div>
            <BarChart3 className="h-5 w-5 text-teal-700" />
          </div>
          <div className="mt-6 flex h-64 items-end gap-2">
            {metrics.latencyHistory.map((point) => (
              <div key={point.timestamp} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t bg-teal-600"
                  style={{ height: `${Math.max(8, (point.latency / maxLatency) * 100)}%` }}
                  title={`${point.latency}ms`}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-950">Health Summary</h2>
          <div className="mt-5 space-y-4">
            {[
              ['Retrieval Success', `${metrics.retrievalSuccessRate}%`],
              ['Checkout Conversion', `${metrics.checkoutConversionRate}%`],
              ['Average Tokens', metrics.averageTokens.toString()],
              ['Langfuse Status', metrics.langfuseConnected ? 'Connected' : 'Mock Mode'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                <span className="text-sm text-gray-600">{label}</span>
                <span className="font-semibold text-gray-950">{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-lg bg-slate-950 p-4 text-white">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-teal-300" />
              <span className="text-sm font-semibold">Checkout Tracking</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Checkout attempts are recorded in mock mode and remain compatible with Stripe checkout when keys are configured.
            </p>
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-950">Recent Traces</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-gray-50 text-left text-xs font-semibold uppercase text-gray-500">
              <tr>
                <th className="px-6 py-3">Trace ID</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Latency</th>
                <th className="px-6 py-3">Query</th>
                <th className="px-6 py-3">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {metrics.recentTraces.length > 0 ? (
                metrics.recentTraces.map((trace) => (
                  <tr key={trace.id}>
                    <td className="px-6 py-4 font-medium text-gray-950">{trace.id}</td>
                    <td className="px-6 py-4 capitalize text-gray-600">{trace.type}</td>
                    <td className="px-6 py-4">
                      <span className={trace.success === false ? 'text-rose-700' : 'text-emerald-700'}>
                        {trace.success === false ? 'Failed' : 'Successful'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{trace.latencyMs ? `${trace.latencyMs}ms` : 'N/A'}</td>
                    <td className="max-w-sm truncate px-6 py-4 text-gray-600">{trace.query || 'N/A'}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {new Date(trace.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    No traces yet. Send a chat message or run an evaluation to generate activity.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
