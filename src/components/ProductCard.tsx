import React, { useState } from 'react';
import { Product } from '../types';
import { Star, Eye, ShoppingCart, AlertCircle } from 'lucide-react';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onOpenQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
}

export default function ProductCard({
  product,
  onOpenQuickView,
  onAddToCart,
}: ProductCardProps) {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [showNotification, setShowNotification] = useState(false);

  // Quick formatter for Rupiah
  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedSize) {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 2500);
      return;
    }
    onAddToCart(product, selectedSize, product.colors[0]);
    // reset
    setSelectedSize('');
  };

  // Find lowest stock or determine if any item is very low
  const totalStock = Object.values(product.stock).reduce((a, b) => a + b, 0);
  const hasLowStock = Object.values(product.stock).some((s) => s > 0 && s <= 3);

  return (
    <div 
      className="group bg-white rounded-lg border border-neutral-100 hover:border-indigo-500/30 transition-all duration-500 flex flex-col overflow-hidden relative shadow-sm hover:shadow-xl hover:shadow-indigo-500/[0.04] hover:-translate-y-0.5"
      onMouseEnter={() => product.images[1] && setCurrentImgIndex(1)}
      onMouseLeave={() => setCurrentImgIndex(0)}
      id={`product-card-${product.id}`}
    >
      {/* Product Tag Indicators */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1.5 items-start">
        {product.tags.map((tag) => {
          let bgClass = 'bg-neutral-900 text-white';
          if (tag.includes('Drop') || tag.includes('Hot')) {
            bgClass = 'bg-amber-800 text-white';
          } else if (tag.includes('Best')) {
            bgClass = 'bg-emerald-800 text-white';
          } else if (tag.includes('Diskon')) {
            bgClass = 'bg-red-800 text-white';
          }
          return (
            <span 
              key={tag} 
              className={`${bgClass} text-[10px] font-mono tracking-widest uppercase font-bold py-1 px-2.5 rounded-sm shadow-sm`}
            >
              {tag}
            </span>
          );
        })}
      </div>

      {/* Image Gallery and Hover controls */}
      <div className="relative overflow-hidden aspect-[4/5] bg-neutral-50 flex-shrink-0 cursor-pointer" onClick={() => onOpenQuickView(product)}>
        <img
          src={product.images[currentImgIndex]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
          id={`product-card-img-${product.id}`}
        />
        
        {/* Quick actions panel overlay on hover */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenQuickView(product);
            }}
            className="flex items-center gap-1 bg-white hover:bg-neutral-100 text-neutral-900 px-3.5 py-2 rounded text-xs font-bold tracking-wide shadow-lg transition-transform hover:scale-[1.03] cursor-pointer"
            id={`quick-view-btn-${product.id}`}
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Description details */}
      <div className="p-4 flex flex-col flex-grow">
        <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 font-bold mb-1">
          {product.category}
        </span>
        <h3 
          onClick={() => onOpenQuickView(product)}
          className="font-sans font-bold text-sm text-neutral-950 tracking-tight hover:text-amber-800 transition-colors line-clamp-1 mb-1.5 cursor-pointer"
        >
          {product.name}
        </h3>

        {/* Rating and Social Proof */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-amber-500' : 'text-neutral-200'}`} 
              />
            ))}
          </div>
          <span className="text-[11px] font-semibold text-neutral-500 font-mono">
            {product.rating} ({product.reviewsCount})
          </span>
        </div>

        {/* Pricing Layout */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-sm font-bold text-neutral-900 font-mono">
            {formatRupiah(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-neutral-400 line-through font-mono">
              {formatRupiah(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* High-Conversion In-Card Size Picker */}
        <div className="mt-auto pt-3 border-t border-neutral-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-bold">Pilih Ukuran:</span>
            {hasLowStock && (
              <span className="text-[10px] text-red-600 font-bold flex items-center gap-1 animate-pulse font-mono">
                <AlertCircle className="w-3 h-3" />
                Stok Terbatas!
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1 mb-3">
            {product.sizes.map((size) => {
              const qty = product.stock[size] ?? 0;
              const isAvailable = qty > 0;
              const isSelected = selectedSize === size;

              return (
                <button
                  key={size}
                  disabled={!isAvailable}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(isSelected ? '' : size);
                  }}
                  className={`text-[10px] font-mono px-2 py-1.5 rounded-sm font-bold border transition-all cursor-pointer ${
                    !isAvailable
                      ? 'bg-neutral-50 text-neutral-300 border-neutral-100 line-through cursor-not-allowed'
                      : isSelected
                      ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm scale-110'
                      : 'bg-white text-neutral-800 border-neutral-200 hover:border-neutral-800'
                  }`}
                  title={qty <= 3 && isAvailable ? `Sisa ${qty} item!` : undefined}
                >
                  {size}
                  {qty <= 3 && isAvailable && (
                    <span className="text-[8px] text-amber-600 font-bold block leading-none select-none">
                      {qty}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Add Button */}
          <button
            onClick={handleQuickAdd}
            className={`w-full flex items-center justify-center gap-2 py-2 rounded-sm text-xs uppercase tracking-widest font-bold select-none transition-all cursor-pointer ${
              selectedSize 
                ? 'bg-neutral-950 hover:bg-amber-900 text-white shadow-md' 
                : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-500 hover:text-neutral-800'
            }`}
            id={`quick-add-to-cart-${product.id}`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {selectedSize ? `Belanja Size ${selectedSize}` : 'Pilih Ukuran Dulu'}
          </button>
        </div>
      </div>

      {/* Select size warning validation notification */}
      {showNotification && (
        <div className="absolute bottom-16 inset-x-2 bg-red-900/95 text-white p-2.5 rounded text-[11px] font-sans font-bold flex items-center gap-2 shadow-lg animate-slideUp z-20">
          <AlertCircle className="w-4 h-4 text-red-300 flex-shrink-0" />
          <span>Silakan pilih ukuran (S, M, L, XL) terlebih dahulu!</span>
        </div>
      )}
    </div>
  );
}
