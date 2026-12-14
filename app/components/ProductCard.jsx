'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Heart, ShoppingBag, Check } from 'lucide-react';

export default function ProductCard({ product }) {
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const { addToCart } = useCart();

  const sellingPrice = product.sellingPrice || product.price || 0;
  const regularPrice = product.regularPrice || product.oldPrice || 0;
  const saveAmount = regularPrice > sellingPrice ? regularPrice - sellingPrice : 0;

  const stockQty = typeof product.stockQuantity === 'number' ? product.stockQuantity : 10;
  const inStock = stockQty > 0 && product.stockStatus !== 'out_of_stock';
  const defaultPlan = product.packages?.[0];

  const theme = product.brandTheme || {
    bg: 'from-[#0f172a] via-[#1e293b] to-[#334155]',
    monogram: (product.name || 'S').slice(0, 2).toUpperCase(),
    tagline: product.category?.name || 'SUBSCRIPTION',
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdding || added || !inStock) return;
    setIsAdding(true);
    const result = await addToCart(product._id || product.id, 1, {
      product,
      selectedPlan: defaultPlan || null,
    });
    setIsAdding(false);
    if (result?.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted(!wishlisted);
  };

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-slate-200/90 overflow-hidden hover:border-slate-400 hover:shadow-lg transition-all duration-200">
      <Link
        href={`/product/${product.slug}`}
        className={`relative aspect-[16/10] bg-gradient-to-br ${theme.bg} block overflow-hidden p-4 flex flex-col items-center justify-center`}
      >
        {/* Subtle decorative radial glow */}
        <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/10 blur-xl pointer-events-none" />
        <div className="absolute -left-6 -top-6 w-24 h-24 rounded-full bg-white/10 blur-xl pointer-events-none" />

        {saveAmount > 0 && (
          <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white text-[10px] font-semibold">
            Save ৳{saveAmount.toLocaleString()}
          </span>
        )}

        <button
          onClick={handleWishlist}
          className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/25 transition-colors"
          aria-label="Wishlist"
        >
          <Heart
            className="w-3.5 h-3.5"
            fill={wishlisted ? '#FFFFFF' : 'none'}
            style={{ color: '#FFFFFF' }}
          />
        </button>

        {/* Crisp Brand Monogram & Tagline */}
        <div className="relative z-10 flex flex-col items-center text-center group-hover:scale-105 transition-transform duration-300">
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 shadow-lg flex items-center justify-center text-white font-extrabold text-lg tracking-tight mb-2">
            {theme.monogram}
          </div>
          <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-white/85">
            {theme.tagline}
          </span>
        </div>
      </Link>

      <div className="flex flex-col flex-grow p-4">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-medium text-slate-500 truncate">
            {product.category?.name || 'Subscription'}
          </span>
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              inStock ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
            }`}
          >
            {inStock ? product.deliveryTime || 'Instant' : 'Out of Stock'}
          </span>
        </div>

        <Link href={`/product/${product.slug}`}>
          <h3
            className="text-sm font-bold text-[#0F172A] group-hover:underline line-clamp-1 leading-snug mb-1"
            title={product.name || product.nameBn}
          >
            {product.name || product.nameBn}
          </h3>
        </Link>

        {product.specification && (
          <p className="text-xs text-slate-500 line-clamp-1 mb-3">
            {product.specification}
          </p>
        )}

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-[#0F172A]">
                ৳{sellingPrice.toLocaleString()}
              </span>
              {regularPrice > sellingPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ৳{regularPrice.toLocaleString()}
                </span>
              )}
            </div>
            {product.packages?.length > 1 && (
              <span className="text-[10px] text-slate-400 font-medium">
                {product.packages.length} plans available
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={`/product/${product.slug}`}
              className="px-3.5 py-2 rounded-full text-xs font-semibold bg-[#0F172A] hover:bg-slate-800 text-white transition-colors"
            >
              Select Plan
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={!inStock || isAdding}
              title="Add to Cart"
              className={`p-2 rounded-full border transition-all ${
                added
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              {added ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
