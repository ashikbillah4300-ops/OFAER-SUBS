'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  Zap,
  Clock,
  Check,
  ChevronRight,
  ArrowLeft,
  ShoppingBag,
  UserCheck,
  Minus,
  Plus,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/ProductCard';
import {
  getSubscriptionProductBySlug,
  SUBSCRIPTION_PRODUCTS,
} from '@/lib/subscriptionCatalog';

export default function SubscriptionDetailPage({ params }) {
  const { slug } = params;
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [deliveryAccount, setDeliveryAccount] = useState('');
  const [accountError, setAccountError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      const localProduct = getSubscriptionProductBySlug(slug);
      if (localProduct) {
        setProduct(localProduct);
        if (localProduct.packages?.length) setSelectedPlan(localProduct.packages[0]);
      }

      try {
        const res = await fetch(`/api/products?slug=${slug}`);
        const data = await res.json();
        if (data.products?.[0]) {
          const p = data.products[0];
          setProduct(p);
          if (p.packages?.length) setSelectedPlan(p.packages[0]);
        }
      } catch (e) {
        // use localProduct
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20 bg-[#FAFAFA]">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-slate-200 border-t-[#0F172A] rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-slate-500 font-medium">Loading subscription...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-[#FAFAFA]">
        <div className="bg-white rounded-3xl p-8 md:p-12 text-center border border-slate-200 max-w-md w-full">
          <h1 className="text-xl font-bold text-[#0F172A] mb-2">Subscription Not Found</h1>
          <p className="text-xs text-slate-500 mb-6">
            The subscription plan you are looking for is currently unavailable.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-[#0F172A]"
          >
            <ArrowLeft size={14} />
            <span>Browse Catalog</span>
          </Link>
        </div>
      </div>
    );
  }

  const packages = product.packages?.length
    ? product.packages
    : [
        {
          id: 'default',
          name: 'Standard Plan',
          price: product.sellingPrice || product.price || 0,
          regularPrice: product.regularPrice || 0,
        },
      ];

  const activePlan = selectedPlan || packages[0];
  const activePrice = activePlan?.price ?? product.sellingPrice ?? 0;
  const activeRegular = activePlan?.regularPrice ?? product.regularPrice ?? 0;
  const saveAmount = activeRegular > activePrice ? activeRegular - activePrice : 0;

  const theme = product.brandTheme || {
    bg: 'from-[#0f172a] via-[#1e293b] to-[#334155]',
    monogram: (product.name || 'S').slice(0, 2).toUpperCase(),
    tagline: product.category?.name || 'SUBSCRIPTION',
  };

  const handleAction = async (goToCheckout) => {
    if (!deliveryAccount.trim()) {
      setAccountError(`Please enter your ${product.inputLabel || 'Email / WhatsApp / UID'}`);
      return;
    }
    setAccountError('');
    setIsAdding(true);
    const res = await addToCart(product._id || product.slug, quantity, {
      product,
      selectedPlan: activePlan,
      deliveryAccount,
    });
    setIsAdding(false);
    if (res?.success) {
      if (goToCheckout) {
        router.push('/checkout');
      } else {
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
      }
    }
  };

  const related = SUBSCRIPTION_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-8 md:py-12 text-[#0F172A]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-[#0F172A]">Home</Link>
          <ChevronRight size={13} />
          <Link href={`/category/${product.category?.slug || 'streaming-ott'}`} className="hover:text-[#0F172A]">
            {product.category?.name || 'Subscriptions'}
          </Link>
          <ChevronRight size={13} />
          <span className="text-[#0F172A] font-semibold truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Product Visual & Info */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden">
              <div className={`relative aspect-[16/10] bg-gradient-to-br ${theme.bg} flex flex-col items-center justify-center p-6 overflow-hidden`}>
                <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 shadow-xl flex items-center justify-center text-white font-extrabold text-2xl tracking-tight mb-2.5">
                    {theme.monogram}
                  </div>
                  <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/90">
                    {theme.tagline}
                  </span>
                </div>
                {saveAmount > 0 && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white text-[11px] font-semibold">
                    Save ৳{saveAmount.toLocaleString()}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                    {product.category?.name || 'Subscription'}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                    <Clock className="w-3 h-3" />
                    {product.deliveryTime || 'Instant'}
                  </span>
                </div>

                <h1 className="text-xl md:text-2xl font-bold text-[#0F172A] mb-2">
                  {product.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  {product.description}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Zap className="w-4 h-4 text-[#0F172A]" />
                    <span className="font-medium">{product.deliveryType || 'Fast Activation'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span className="font-medium">Full Warranty</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Clean Step-by-Step Plan & Account Form */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90">
              <h2 className="text-sm font-bold text-[#0F172A] mb-4">
                1. Choose Duration / Plan
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {packages.map((pkg) => {
                  const isSelected = activePlan?.id === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPlan(pkg)}
                      className={`relative text-left p-4 rounded-2xl border transition-all ${
                        isSelected
                          ? 'border-[#0F172A] bg-slate-50 ring-1 ring-[#0F172A]'
                          : 'border-slate-200 hover:border-slate-400 bg-white'
                      }`}
                    >
                      {pkg.badge && (
                        <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#0F172A] text-white">
                          {pkg.badge}
                        </span>
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#0F172A]">{pkg.name}</span>
                        {isSelected && (
                          <span className="w-4 h-4 rounded-full bg-[#0F172A] text-white flex items-center justify-center flex-shrink-0">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-base font-bold text-[#0F172A]">
                          ৳{pkg.price.toLocaleString()}
                        </span>
                        {pkg.regularPrice > pkg.price && (
                          <span className="text-xs text-slate-400 line-through">
                            ৳{pkg.regularPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90">
              <h2 className="text-sm font-bold text-[#0F172A] mb-3">
                2. Delivery Account Details
              </h2>

              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                {product.inputLabel || 'Your Email / WhatsApp / Account ID'} *
              </label>
              <div className="relative">
                <UserCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={deliveryAccount}
                  onChange={(e) => {
                    setDeliveryAccount(e.target.value);
                    if (accountError) setAccountError('');
                  }}
                  placeholder={product.inputPlaceholder || 'e.g. you@gmail.com or 017XXXXXXXX'}
                  className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-[#FAFAFA] text-sm focus:outline-none focus:bg-white focus:border-[#0F172A]"
                />
              </div>
              {accountError && (
                <p className="text-xs text-red-600 font-medium mt-1.5">{accountError}</p>
              )}
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div>
                  <span className="text-xs text-slate-500 block">Total Payable</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-[#0F172A]">
                      ৳{(activePrice * quantity).toLocaleString()}
                    </span>
                    <span className="text-xs font-medium text-emerald-600">
                      • Free Digital Delivery
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-500 mr-1">Qty</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-7 text-center font-bold text-sm">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  disabled={isAdding}
                  onClick={() => handleAction(true)}
                  className="flex-1 py-3.5 px-6 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Zap className="w-4 h-4" />
                  <span>Buy Now</span>
                </button>

                <button
                  type="button"
                  disabled={isAdding}
                  onClick={() => handleAction(false)}
                  className={`py-3.5 px-6 rounded-full font-semibold text-sm flex items-center justify-center gap-2 border transition-colors ${
                    added
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 text-[#0F172A] hover:bg-slate-50'
                  }`}
                >
                  {added ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                  <span>{added ? 'Added to Cart' : 'Add to Cart'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] mb-5">
            More Subscriptions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {related.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
