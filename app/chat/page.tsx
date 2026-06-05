'use client';

import ChatWindow from '@/components/ChatWindow';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/components/CartProvider';

export default function ChatPage() {
  const { addItem, itemCount } = useCart();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-teal-700">Assistant</p>
          <h1 className="text-3xl font-bold text-gray-950">AI Shopping Assistant</h1>
          <p className="text-gray-600 mt-1">Ask for recommendations, comparisons, or budget-friendly picks.</p>
        </div>
        <Link
          href="/cart"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>View Cart ({itemCount})</span>
        </Link>
      </div>

      <ChatWindow onAddToCart={addItem} />
    </div>
  );
}
