import Link from 'next/link';
import { ArrowLeft, XCircle } from 'lucide-react';

export default function CancelPage() {
  return (
    <div className="mx-auto max-w-2xl rounded-lg border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-rose-50">
        <XCircle className="h-9 w-9 text-rose-600" />
      </div>

      <h1 className="text-3xl font-bold text-gray-950">Order Canceled</h1>
      <p className="mt-3 text-lg text-gray-600">
        Your order was canceled. No charges were made to your payment method.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/cart"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Cart</span>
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
