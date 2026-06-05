import { Product } from './products';

export interface CartItem {
  product: Product;
  quantity: number;
}

export function calculateSubtotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
}

export function calculateTax(subtotal: number, taxRate: number = 0.08): number {
  return subtotal * taxRate;
}

export function calculateTotal(subtotal: number, tax: number): number {
  return subtotal + tax;
}

export function addToCart(cart: CartItem[], product: Product, quantity: number = 1): CartItem[] {
  const existingIndex = cart.findIndex(item => item.product.id === product.id);
  
  if (existingIndex !== -1) {
    const newCart = [...cart];
    newCart[existingIndex] = {
      ...newCart[existingIndex],
      quantity: newCart[existingIndex].quantity + quantity
    };
    return newCart;
  }
  
  return [...cart, { product, quantity }];
}

export function updateQuantity(cart: CartItem[], productId: string, quantity: number): CartItem[] {
  if (quantity <= 0) {
    return removeFromCart(cart, productId);
  }
  
  return cart.map(item => 
    item.product.id === productId 
      ? { ...item, quantity } 
      : item
  );
}

export function removeFromCart(cart: CartItem[], productId: string): CartItem[] {
  return cart.filter(item => item.product.id !== productId);
}

export function clearCart(): CartItem[] {
  return [];
}
