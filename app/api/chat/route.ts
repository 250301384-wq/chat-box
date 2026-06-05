import { NextRequest, NextResponse } from 'next/server';
import { searchAndClassify, generateResponse } from '@/lib/search';
import { logChatRequest, createTrace } from '@/lib/observability';

export async function POST(request: NextRequest) {
  try {
    const startTime = Date.now();
    const body = await request.json();
    const { message } = body;
    
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }
    
    const result = searchAndClassify(message);
    const response = generateResponse(message, result.products, result.intent);
    const latencyMs = Date.now() - startTime;
    const traceId = createTrace();
    
    logChatRequest(message, latencyMs, true);
    
    return NextResponse.json({
      answer: response,
      products: result.products,
      intent: result.intent,
      traceId,
      latencyMs
    });
  } catch (error) {
    console.error('Chat API error:', error);
    logChatRequest('error', 0, false);
    
    return NextResponse.json(
      { error: 'An error occurred while processing your request' },
      { status: 500 }
    );
  }
}
