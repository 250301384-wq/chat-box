'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { ArrowLeft, Minus, Plus, ShoppingBag, ShoppingCart, Trash2 } from 'lucide-react';

export default function CartPage() {
  const {
    cart,
    subtotal,
    tax,
    total,
    isReady,
    updateItemQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    setCheckoutError('');

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart }),
      });

      const data = await response.json();

      if (!response.ok || !data.url) {
        throw new Error(data.error || 'Checkout could not be started.');
      }

      if (data.url.includes('/success?mock=true')) {
        clearCart();
      }

      window.location.href = data.url;
    } catch (error) {
      console.error('Checkout error:', error);
      setCheckoutError(error instanceof Error ? error.message : 'Checkout could not be started.');
      setIsCheckingOut(false);
    }
  };

  if (!isReady) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-10 text-center shadow-sm">
        <p className="font-medium text-gray-700">Loading your cart...</p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-lg border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100">
          <ShoppingCart className="h-8 w-8 text-gray-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-950">Your cart is empty</h1>
        <p className="mt-2 text-gray-600">Add products from the catalog or the chat assistant to review them here.</p>
        <Link
          href="/products"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Browse Products</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="space-y-5 lg:col-span-2">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-teal-700">Checkout</p>
            <h1 className="text-3xl font-bold text-gray-950">Shopping Cart</h1>
            <p className="mt-1 text-gray-600">{cart.length} unique item{cart.length === 1 ? '' : 's'} ready for review.</p>
          </div>
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900">
            <ArrowLeft className="h-4 w-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.product.id}
              data-testid={`cart-item-${item.product.id}`}
              className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="h-28 w-full rounded-lg object-cover sm:w-28"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-teal-700">{item.product.brand}</p>
                <h2 className="font-semibold text-gray-950">{item.product.name}</h2>
                <p className="mt-1 text-sm text-gray-500 line-clamp-2">{item.product.description}</p>
                <p className="mt-2 text-lg font-bold text-gray-950">${item.product.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                <div className="flex items-center overflow-hidden rounded-lg border border-gray-300">
                  <button
                    type="button"
                    onClick={() => updateItemQuantity(item.product.id, item.quantity - 1)}
                    aria-label={`Decrease quantity for ${item.product.name}`}
                    className="p-2 hover:bg-gray-100"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-10 px-3 text-center text-sm font-semibold">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateItemQuantity(item.product.id, item.quantity + 1)}
                    aria-label={`Increase quantity for ${item.product.name}`}
                    className="p-2 hover:bg-gray-100"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.product.id)}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-700 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="lg:col-span-1">
        <div className="sticky top-24 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-950">Order Summary</h2>
            <button
              type="button"
              onClick={clearCart}
              className="text-sm font-medium text-gray-500 hover:text-rose-700"
            >
              Clear
            </button>
          </div>

          <div className="mt-5 space-y-3 text-gray-700">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-950">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {checkoutError && (
            <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{checkoutError}</p>
          )}

          <button
            type="button"
            onClick={handleCheckout}
            data-testid="checkout-button"
            disabled={isCheckingOut || cart.length === 0}
            className="mt-6 w-full rounded-lg bg-slate-900 py-3 font-semibold text-white shadow-sm hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {isCheckingOut ? 'Redirecting...' : 'Checkout with Stripe'}
          </button>
          <p className="mt-3 text-center text-xs text-gray-500">
            Secure payment powered by Stripe. Mock checkout is used when Stripe keys are not configured.
          </p>
        </div>
      </aside>
    </div>
  );
}
