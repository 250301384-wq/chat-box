'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Product } from '@/lib/products';
import {
  CartItem,
  addToCart,
  calculateSubtotal,
  calculateTax,
  calculateTotal,
  clearCart as clearCartItems,
  removeFromCart,
  updateQuantity,
} from '@/lib/cart';

interface CartContextValue {
  cart: CartItem[];
  itemCount: number;
  subtotal: number;
  tax: number;
  total: number;
  isReady: boolean;
  addItem: (product: Product, quantity?: number) => void;
  updateItemQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'ai-shop-cart';
const CartContext = createContext<CartContextValue | undefined>(undefined);

function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((item): item is CartItem => {
      return (
        item &&
        typeof item.quantity === 'number' &&
        item.quantity > 0 &&
        item.product &&
        typeof item.product.id === 'string'
      );
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setCart(readStoredCart());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart, isReady]);

  const addItem = useCallback((product: Product, quantity = 1) => {
    setCart((current) => addToCart(current, product, quantity));
  }, []);

  const updateItemQuantity = useCallback((productId: string, quantity: number) => {
    setCart((current) => updateQuantity(current, productId, quantity));
  }, []);

  const removeItem = useCallback((productId: string) => {
    setCart((current) => removeFromCart(current, productId));
  }, []);

  const clearCart = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }

    setCart(clearCartItems());
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = calculateSubtotal(cart);
    const tax = calculateTax(subtotal);
    const total = calculateTotal(subtotal, tax);

    return {
      cart,
      itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      tax,
      total,
      isReady,
      addItem,
      updateItemQuantity,
      removeItem,
      clearCart,
    };
  }, [addItem, cart, clearCart, isReady, removeItem, updateItemQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }

  return context;
}
