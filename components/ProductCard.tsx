'use client';

import { useState } from 'react';
import { Product } from '@/lib/products';
import { Check, Plus, Star, Heart, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  showAddButton?: boolean;
}

export default function ProductCard({ product, onAddToCart, showAddButton = true }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [wasAdded, setWasAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart?.(product);
    setWasAdded(true);
    window.setTimeout(() => setWasAdded(false), 1400);
  };

  return (
    <div
      data-testid={`product-card-${product.id}`}
      className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        {!imageLoaded && !imageFailed && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
            <div className="h-10 w-10 rounded-full border-4 border-gray-300 border-t-teal-600 animate-spin" />
          </div>
        )}
        {imageFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-slate-100 px-6 text-center text-sm font-medium text-slate-500">
            Product image unavailable
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-300 hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageFailed(true)}
          />
        )}
        
        <div className="absolute top-3 right-3 flex flex-col space-y-2">
          <button
            onClick={() => setIsLiked(!isLiked)}
            data-testid={`favorite-product-${product.id}`}
            aria-label={isLiked ? `Remove ${product.name} from favorites` : `Save ${product.name} to favorites`}
            title={isLiked ? 'Remove from favorites' : 'Save to favorites'}
            className={`p-2 rounded-full backdrop-blur-sm transition-all duration-200 ${
              isLiked 
                ? 'bg-rose-600 text-white' 
                : 'bg-white/90 text-gray-600 hover:bg-white hover:text-rose-600'
            }`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={() => setShowDetails((current) => !current)}
            data-testid={`details-product-${product.id}`}
            aria-label={showDetails ? `Hide details for ${product.name}` : `Show details for ${product.name}`}
            title={showDetails ? 'Hide details' : 'Show details'}
            className="p-2 rounded-full bg-white/90 backdrop-blur-sm text-gray-600 hover:bg-white hover:text-teal-700 transition-colors"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
          <Star className="h-3.5 w-3.5 text-yellow-400 fill-current" />
          <span>{product.rating}</span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
            {product.brand}
          </span>
          <span className="text-xs text-gray-400 capitalize">{product.category}</span>
        </div>
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-10">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2 h-10">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-gray-900">${product.price}</span>
            <span className="text-xs text-gray-400 ml-1">/ item</span>
          </div>
          {showAddButton && onAddToCart && (
            <button
              onClick={handleAddToCart}
              data-testid={`add-product-${product.id}`}
              className={`min-w-20 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center justify-center space-x-1 ${
                wasAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 hover:bg-teal-700 text-white'
              }`}
            >
              {wasAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{wasAdded ? 'Added' : 'Add'}</span>
            </button>
          )}
        </div>
        
        <div className="mt-3 flex flex-wrap gap-1">
          {product.features.slice(0, 2).map((feature, i) => (
            <span
              key={i}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors"
            >
              {feature}
            </span>
          ))}
          {product.features.length > 2 && (
            <span className="text-xs bg-gray-100 text-gray-400 px-2 py-1 rounded-full">
              +{product.features.length - 2} more
            </span>
          )}
        </div>

        {showDetails && (
          <div className="mt-3 border-t border-gray-100 pt-3 text-sm text-gray-600">
            <div className="flex items-center justify-between">
              <span>Stock</span>
              <span className="font-medium text-gray-900">{product.stock} available</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
