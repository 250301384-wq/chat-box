import productsData from '../data/products.json';

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  price: number;
  rating: number;
  features: string[];
  image: string;
  stock: number;
}

export const products: Product[] = productsData as Product[];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}

export function getAllCategories(): string[] {
  return [...new Set(products.map(p => p.category))];
}

export function getProductsByBrand(brand: string): Product[] {
  return products.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
}
