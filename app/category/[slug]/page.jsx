import Link from 'next/link';
import ProductCard from '../../components/ProductCard';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import {
  getSubscriptionCategoryBySlug,
  getSubscriptionProductsByCategory,
} from '@/lib/subscriptionCatalog';

export async function generateMetadata({ params }) {
  const cat = getSubscriptionCategoryBySlug(params.slug);
  return {
    title: cat ? `${cat.name} — OFAER-SUBS` : 'Category — OFAER-SUBS',
    description: cat?.description || 'Trusted Digital Subscriptions in Bangladesh',
  };
}

export default function CategoryPage({ params }) {
  const { slug } = params;
  const category = getSubscriptionCategoryBySlug(slug);
  const products = getSubscriptionProductsByCategory(slug);
  const title = category?.name || slug;

  return (
    <div className="min-h-screen py-8 md:py-12 bg-[#FAFAFA] text-[#0F172A]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-[#0F172A]">Home</Link>
          <ChevronRight size={13} />
          <Link href="/shop" className="hover:text-[#0F172A]">Catalog</Link>
          <ChevronRight size={13} />
          <span className="text-[#0F172A] font-semibold">{title}</span>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 mb-8 border border-slate-200/90">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 mb-3">
            Instant Digital Delivery
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-2">{title}</h1>
          <p className="text-xs md:text-sm text-slate-600 max-w-2xl">
            {category?.description || 'Genuine digital subscriptions with full replacement warranty.'}
          </p>
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <p className="text-base font-bold mb-2">No plans in this category yet</p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F172A] text-white text-xs font-semibold mt-2"
            >
              <ArrowLeft size={14} />
              <span>Browse All Subscriptions</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {products.map((product) => (
              <ProductCard key={product._id || product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
