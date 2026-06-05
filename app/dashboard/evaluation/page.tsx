'use client';

import { useEffect, useState } from 'react';
import { BarChart3, CheckCircle2, Gauge, RefreshCw, SearchCheck, ShieldCheck } from 'lucide-react';
import EvaluationTable from '@/components/EvaluationTable';
import MetricCard from '@/components/MetricCard';
import { EvaluationSummary, getMockEvaluationResults } from '@/lib/evaluation';

export default function EvaluationPage() {
  const [results, setResults] = useState<EvaluationSummary | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setResults(getMockEvaluationResults());
  }, []);

  const handleRunEvaluation = async () => {
    setIsRunning(true);
    setError('');

    try {
      const response = await fetch('/api/evaluation/run', { method: 'POST' });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Evaluation failed.');
      }

      setResults(data);
    } catch (requestError) {
      console.error('Evaluation error:', requestError);
      setError(requestError instanceof Error ? requestError.message : 'Evaluation failed.');
    } finally {
      setIsRunning(false);
    }
  };

  if (!results) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-10 text-center shadow-sm">
        <p className="font-medium text-gray-700">Loading evaluation results...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-teal-700">Quality</p>
          <h1 className="text-3xl font-bold text-gray-950">Evaluation Dashboard</h1>
          <p className="mt-1 text-gray-600">Run catalog-grounded test cases for intent, retrieval, relevance, and faithfulness.</p>
        </div>
        <button
          type="button"
          onClick={handleRunEvaluation}
          disabled={isRunning}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {isRunning ? <RefreshCw className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
          <span>{isRunning ? 'Running...' : 'Run Evaluation'}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Overall Score" value={`${results.overallScore}%`} icon={Gauge} description={`${results.passRate}% pass rate`} colorClass="bg-teal-50 text-teal-700" />
        <MetricCard title="Intent Accuracy" value={`${results.intentAccuracy}%`} icon={SearchCheck} description="Expected intent match" colorClass="bg-sky-50 text-sky-700" />
        <MetricCard title="Retrieval Precision" value={`${results.retrievalPrecision}%`} icon={BarChart3} description="Expected category coverage" colorClass="bg-amber-50 text-amber-700" />
        <MetricCard title="Faithfulness" value={`${results.faithfulness}%`} icon={ShieldCheck} description={`${results.averageResponseTime}ms average`} colorClass="bg-emerald-50 text-emerald-700" />
      </div>

      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-sm font-medium text-gray-500">Answer Relevance</p>
            <p className="mt-2 text-3xl font-bold text-gray-950">{results.answerRelevance}%</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Test Cases</p>
            <p className="mt-2 text-3xl font-bold text-gray-950">{results.testCases.length}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Failed Cases</p>
            <p className="mt-2 text-3xl font-bold text-gray-950">
              {results.testCases.filter((testCase) => !testCase.pass).length}
            </p>
          </div>
        </div>
      </section>

      <EvaluationTable testCases={results.testCases} />
    </div>
  );
}
