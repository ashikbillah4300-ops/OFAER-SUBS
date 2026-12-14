'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '../components/ProductCard';
import { Search } from 'lucide-react';
import { SUBSCRIPTION_CATEGORIES, SUBSCRIPTION_PRODUCTS } from '@/lib/subscriptionCatalog';

export default function ShopPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [products, setProducts] = useState(SUBSCRIPTION_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    const fetchApiProducts = async () => {
      try {
        const res = await fetch('/api/products?limit=50');
        const data = await res.json();
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        }
      } catch (e) {
        // Fallback
      }
    };
    fetchApiProducts();
  }, []);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => (p.category?.slug || p.category) === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((p) => {
        const nameMatch = p.name && p.name.toLowerCase().includes(q);
        const descMatch = p.description && p.description.toLowerCase().includes(q);
        const tagMatch = p.tags && p.tags.some((t) => t.toLowerCase().includes(q));
        return nameMatch || descMatch || tagMatch;
      });
    }

    if (priceFilter === 'under-200') {
      list = list.filter((p) => (p.sellingPrice || 0) < 200);
    } else if (priceFilter === '200-500') {
      list = list.filter((p) => (p.sellingPrice || 0) >= 200 && (p.sellingPrice || 0) <= 500);
    } else if (priceFilter === 'above-500') {
      list = list.filter((p) => (p.sellingPrice || 0) > 500);
    }

    if (sortBy === 'price-low') {
      list.sort((a, b) => (a.sellingPrice || 0) - (b.sellingPrice || 0));
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => (b.sellingPrice || 0) - (a.sellingPrice || 0));
    }

    return list;
  }, [products, selectedCategory, searchQuery, priceFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-8 md:py-12 text-[#0F172A]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Subscription Catalog
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Genuine digital subscriptions with instant delivery and full replacement warranty.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Netflix, ChatGPT Plus, Canva Pro, YouTube..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-slate-400"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="h-10 px-3 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:outline-none"
            >
              <option value="all">All Prices</option>
              <option value="under-200">Under ৳200</option>
              <option value="200-500">৳200 – ৳500</option>
              <option value="above-500">Above ৳500</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-10 px-3 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:outline-none"
            >
              <option value="popular">Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-7">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#0F172A] text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
            }`}
          >
            All
          </button>
          {SUBSCRIPTION_CATEGORIES.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat.slug
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <p className="text-base font-bold text-[#0F172A] mb-1">No subscriptions found</p>
            <p className="text-xs text-slate-500 mb-4">Try clearing your search or category filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setPriceFilter('all');
              }}
              className="px-5 py-2 rounded-full bg-[#0F172A] text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id || product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
