'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2, PackageCheck, ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/CartProvider';

export default function SuccessPage() {
  const { clearCart, isReady } = useCart();

  useEffect(() => {
    if (!isReady) return;
    clearCart();
  }, [clearCart, isReady]);

  return (
    <div className="mx-auto max-w-2xl rounded-lg border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-emerald-50">
        <CheckCircle2 className="h-9 w-9 text-emerald-600" />
      </div>

      <h1 className="text-3xl font-bold text-gray-950">Order Successful</h1>
      <p className="mt-3 text-lg text-gray-600">
        Thank you for your purchase. Your order has been confirmed and is being processed.
      </p>

      <div className="mt-8 rounded-lg border border-gray-200 bg-gray-50 p-5 text-left">
        <h2 className="font-semibold text-gray-950">What Happens Next</h2>
        <div className="mt-4 space-y-3 text-gray-700">
          {[
            'You will receive an email confirmation shortly.',
            'Your order will be shipped within 2 business days.',
            'Tracking details will appear in your account when available.',
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <PackageCheck className="mt-0.5 h-4 w-4 text-teal-700" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Continue Shopping</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
