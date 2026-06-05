import { Product, products } from './products';

export type Intent = 'search' | 'compare' | 'add_to_cart' | 'checkout' | 'general';

export interface SearchResult {
  products: Product[];
  intent: Intent;
}

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  laptops: ['laptop', 'laptops', 'notebook', 'computer'],
  phones: ['phone', 'phones', 'mobile', 'smartphone', 'iphone', 'samsung', 'galaxy', 'pixel'],
  headphones: ['headphones', 'headphone', 'earbuds', 'airpods', 'audio', 'noise', 'cancellation'],
  cameras: ['camera', 'cameras', 'photo', 'photography', 'canon', 'sony', 'fujifilm', 'vlog', 'vlogging'],
  shoes: ['shoes', 'shoe', 'running', 'nike', 'adidas', 'sneaker', 'sneakers'],
  watches: ['watch', 'watches', 'smartwatch', 'apple watch', 'garmin', 'time'],
  backpacks: ['backpack', 'backpacks', 'bag', 'bags', 'school', 'herschel', 'north face'],
  keyboards: ['keyboard', 'keyboards', 'mechanical', 'logitech', 'typing', 'gaming']
};

const INTENT_KEYWORDS = {
  compare: ['compare', 'versus', 'vs', 'difference between', 'which is better'],
  add_to_cart: ['add to cart', 'add', 'put in cart', 'include', 'buy this'],
  checkout: ['checkout', 'check out', 'purchase', 'buy now', 'pay', 'complete order'],
  general: ['hello', 'hi', 'help', 'policy', 'return', 'shipping', 'contact', 'support']
};

function extractPriceRange(query: string): { min?: number; max?: number } {
  const underMatch = query.match(/under\s*\$?(\d+)/i);
  const overMatch = query.match(/over\s*\$?(\d+)/i);
  const betweenMatch = query.match(/\$?(\d+)\s*-\s*\$?(\d+)/);
  
  if (underMatch) return { max: parseInt(underMatch[1]) };
  if (overMatch) return { min: parseInt(overMatch[1]) };
  if (betweenMatch) return { min: parseInt(betweenMatch[1]), max: parseInt(betweenMatch[2]) };
  
  return {};
}

function extractBrands(query: string): string[] {
  const brands = ['Apple', 'Dell', 'Lenovo', 'HP', 'ASUS', 'Acer', 'Samsung', 'Google', 'Sony', 'Bose', 'Canon', 'Fujifilm', 'Nike', 'Adidas', 'New Balance', 'Garmin', 'Herschel', 'The North Face', 'Logitech'];
  return brands.filter(brand => 
    query.toLowerCase().includes(brand.toLowerCase())
  );
}

function determineIntent(query: string): Intent {
  const q = query.toLowerCase();
  
  for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
    if (keywords.some(keyword => q.includes(keyword))) {
      return intent as Intent;
    }
  }
  
  return 'search';
}

function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  const priceRange = extractPriceRange(query);
  const brands = extractBrands(query);
  
  let candidateProducts = [...products];
  
  const matchingCategories = Object.entries(CATEGORY_KEYWORDS)
    .filter(([_, keywords]) => keywords.some(keyword => q.includes(keyword)))
    .map(([category]) => category);
  
  if (matchingCategories.length > 0) {
    candidateProducts = candidateProducts.filter(p => 
      matchingCategories.includes(p.category)
    );
  }
  
  if (brands.length > 0) {
    candidateProducts = candidateProducts.filter(p =>
      brands.some(brand => p.brand.toLowerCase() === brand.toLowerCase())
    );
  }
  
  if (priceRange.min !== undefined) {
    candidateProducts = candidateProducts.filter(p => p.price >= priceRange.min!);
  }
  
  if (priceRange.max !== undefined) {
    candidateProducts = candidateProducts.filter(p => p.price <= priceRange.max!);
  }
  
  const scoredProducts = candidateProducts.map(product => {
    let score = 0;
    
    if (product.name.toLowerCase().includes(q)) score += 10;
    if (product.brand.toLowerCase().includes(q)) score += 8;
    if (product.description.toLowerCase().includes(q)) score += 5;
    if (product.features.some(f => f.toLowerCase().includes(q))) score += 3;
    
    return { product, score };
  }).filter(({ score }) => score > 0 || matchingCategories.length > 0 || brands.length > 0);
  
  scoredProducts.sort((a, b) => b.score - a.score || a.product.price - b.product.price);
  
  return scoredProducts.map(({ product }) => product).slice(0, 6);
}

export function searchAndClassify(query: string): SearchResult {
  const intent = determineIntent(query);
  let resultProducts: Product[] = [];
  
  if (intent !== 'general') {
    resultProducts = searchProducts(query);
  }
  
  return {
    products: resultProducts,
    intent
  };
}

export function generateResponse(query: string, products: Product[], intent: Intent): string {
  const q = query.toLowerCase();
  
  if (intent === 'general') {
    if (q.includes('return') || q.includes('policy')) {
      return "Our return policy allows returns within 30 days of purchase for a full refund. Items must be in original condition with all packaging.";
    }
    if (q.includes('hello') || q.includes('hi')) {
      return "Hello! I'm your AI shopping assistant. How can I help you find what you're looking for today?";
    }
    return "I'm here to help! You can ask me about products, compare items, or add things to your cart.";
  }
  
  if (intent === 'compare') {
    if (products.length >= 2) {
      return `I found these products for comparison:\n\n${products.map(p => `- ${p.name} - $${p.price}`).join('\n')}\n\nWould you like more details about any of these?`;
    }
    return "I'd be happy to compare products for you! Could you be more specific about which items you'd like to compare?";
  }
  
  if (intent === 'add_to_cart') {
    if (products.length > 0) {
      const cheapest = [...products].sort((a, b) => a.price - b.price)[0];
      return `I found ${products.length} item(s). I can add ${cheapest.name} to your cart for $${cheapest.price}. Would you like to proceed?`;
    }
    return "I'd love to help you add something to your cart! What product are you looking for?";
  }
  
  if (intent === 'checkout') {
    return "Ready to checkout! Let me review your cart first, then I'll take you to the payment page.";
  }
  
  if (products.length === 0) {
    return "I couldn't find exactly what you're looking for. Could you try describing it differently, or browse our product categories?";
  }
  
  if (products.length === 1) {
    const p = products[0];
    return `Perfect! I found the ${p.name} for $${p.price}. It has a ${p.rating} star rating and features like ${p.features.slice(0, 2).join(', ')}. Would you like to add it to your cart?`;
  }
  
  return `I found ${products.length} great options for you:\n\n${products.map((p, i) => `${i + 1}. ${p.name} - $${p.price} (${p.rating} stars)`).join('\n')}\n\nWhich one interests you more?`;
}
