import { NextResponse } from 'next/server';
import { runEvaluation } from '@/lib/evaluation';
import { logEvaluationRun } from '@/lib/observability';

export async function POST() {
  try {
    const results = runEvaluation();
    logEvaluationRun();
    
    return NextResponse.json(results);
  } catch (error) {
    console.error('Evaluation API error:', error);
    
    return NextResponse.json(
      { error: 'An error occurred while running evaluation' },
      { status: 500 }
    );
  }
}
