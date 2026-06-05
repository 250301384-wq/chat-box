'use client';

import { FormEvent, KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Bot, Loader2, Send, Sparkles, User } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '@/lib/products';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  products?: Product[];
  timestamp: number;
  isTyping?: boolean;
}

interface ChatWindowProps {
  onAddToCart?: (product: Product) => void;
}

const quickPrompts = [
  'Show me laptops under $1000',
  'Compare iPhone and Samsung phones',
  'Find wireless headphones with noise cancellation',
  'What is your return policy?',
];

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function TypewriterText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayText('');
    setIsComplete(false);

    let index = 0;
    const timer = window.setInterval(() => {
      if (index < text.length) {
        setDisplayText(text.slice(0, index + 1));
        index++;
      } else {
        setIsComplete(true);
        window.clearInterval(timer);
      }
    }, 12);

    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <span>
      {displayText}
      {!isComplete && <span className="ml-1 inline-block h-5 w-2 align-middle bg-gray-400" />}
    </span>
  );
}

export default function ChatWindow({ onAddToCart }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hello! I'm your AI shopping assistant. Tell me what you need, your budget, or the products you want to compare.",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async (event?: FormEvent) => {
    event?.preventDefault();

    const messageText = input.trim();
    if (!messageText || isLoading) return;

    const userMessage: Message = {
      id: createMessageId(),
      role: 'user',
      content: messageText,
      timestamp: Date.now(),
    };

    const typingMessage: Message = {
      id: createMessageId(),
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      isTyping: true,
    };

    setMessages((previous) => [...previous, userMessage, typingMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'The chat request failed.');
      }

      const assistantMessage: Message = {
        id: createMessageId(),
        role: 'assistant',
        content: data.answer || "I could not find an answer for that request.",
        products: data.products || [],
        timestamp: Date.now(),
      };

      setMessages((previous) => [...previous.slice(0, -1), assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);

      const errorMessage: Message = {
        id: createMessageId(),
        role: 'assistant',
        content: "Sorry, I couldn't process that request. Please try a different question.",
        timestamp: Date.now(),
      };

      setMessages((previous) => [...previous.slice(0, -1), errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-[calc(100vh-11rem)] min-h-[620px] flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 bg-white px-5 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-slate-900 p-2.5 shadow-sm">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-semibold text-gray-950">
                <span>AI Shopping Assistant</span>
                <Sparkles className="h-4 w-4 text-amber-500" />
              </h2>
              <p className="text-sm text-gray-500">Product search, comparisons, and cart-ready suggestions</p>
            </div>
          </div>
          <span className="hidden items-center gap-2 text-xs font-medium text-emerald-700 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Online</span>
          </span>
        </div>
      </div>

      <div className="border-b border-gray-100 bg-gray-50 px-5 py-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              data-testid={`prompt-${prompt.toLowerCase().replaceAll(' ', '-')}`}
              onClick={() => {
                setInput(prompt);
                inputRef.current?.focus();
              }}
              className="shrink-0 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:border-teal-300 hover:text-teal-800"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-5">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-3xl items-start gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div
                className={`rounded-lg p-2.5 shadow-sm ${
                  message.role === 'user' ? 'bg-teal-700' : 'bg-slate-900'
                }`}
              >
                {message.role === 'user' ? (
                  <User className="h-5 w-5 text-white" />
                ) : (
                  <Bot className="h-5 w-5 text-white" />
                )}
              </div>
              <div
                className={`rounded-lg border px-4 py-3 shadow-sm ${
                  message.role === 'user'
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-gray-200 bg-white text-gray-950'
                }`}
              >
                {message.isTyping ? (
                  <div className="flex items-center gap-2 text-gray-500">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Searching the catalog...</span>
                  </div>
                ) : (
                  <div className="whitespace-pre-wrap text-sm leading-6 sm:text-base">
                    <TypewriterText text={message.content} />
                  </div>
                )}

                {message.products && message.products.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {message.products.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={onAddToCart}
                        showAddButton={Boolean(onAddToCart)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-gray-200 bg-white p-4">
        <form onSubmit={handleSend} className="mx-auto max-w-4xl">
          <div className="flex items-end gap-3">
            <label className="flex-1">
              <span className="sr-only">Message</span>
              <textarea
                ref={inputRef}
                data-testid="chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about products, budgets, brands, or comparisons..."
                className="max-h-36 min-h-12 w-full resize-none rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-100"
                disabled={isLoading}
                rows={1}
              />
            </label>
            <button
              type="submit"
              data-testid="chat-send"
              disabled={isLoading || !input.trim()}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">{isLoading ? 'Sending' : 'Send'}</span>
            </button>
          </div>
          <p className="mt-2 text-xs text-gray-500">Press Enter to send. Press Shift + Enter for a new line.</p>
        </form>
      </div>
    </div>
  );
}
