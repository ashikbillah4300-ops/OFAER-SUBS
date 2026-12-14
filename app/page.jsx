'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  Zap,
  ShieldCheck,
  CreditCard,
  Headphones,
} from 'lucide-react';
import HeroBanner from './components/HeroBanner';
import ProductCard from './components/ProductCard';
import {
  SUBSCRIPTION_CATEGORIES,
  SUBSCRIPTION_PRODUCTS,
} from '@/lib/subscriptionCatalog';

const faqs = [
  {
    q: 'How fast will I receive my subscription after payment?',
    a: 'Most subscriptions (YouTube Premium, Canva Pro, Free Fire Top-Up) are activated within 1–10 minutes. Private accounts like Netflix 4K or ChatGPT Plus are delivered to your WhatsApp or Email within 5–15 minutes.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept bKash, Nagad, Rocket, and Upay. Send the exact amount to our displayed number and enter your Transaction ID (TrxID) at checkout.',
  },
  {
    q: 'Do you provide a replacement warranty?',
    a: 'Yes. Every subscription includes a 100% full-duration replacement warranty. If any issue occurs during your plan period, our support team will resolve or replace it promptly.',
  },
  {
    q: 'Can I activate YouTube Premium or Canva Pro on my own Gmail?',
    a: 'Yes. For YouTube Premium, Canva Pro, and Spotify, we activate the subscription directly on your personal email via official invite.',
  },
];

export default function HomePage() {
  const [products, setProducts] = useState(SUBSCRIPTION_PRODUCTS);
  const [activeCategory, setActiveCategory] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products?limit=24');
        const data = await res.json();
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        }
      } catch (e) {
        // Fallback already initialized
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => (p.category?.slug || p.category) === activeCategory);

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#0F172A]">
      {/* ── Classy Editorial Hero ─────────────────────────────────── */}
      <HeroBanner />

      {/* ── Main Catalog Grid with Segmented Category Pills ───────── */}
      <section className="py-10 md:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                All Digital Subscriptions
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Select a service, choose your duration, and get instant activation.
              </p>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === 'all'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
                }`}
              >
                All
              </button>
              {SUBSCRIPTION_CATEGORIES.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    activeCategory === cat.slug
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id || product.slug} product={product} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-white border border-slate-200 hover:border-slate-400 text-[#0F172A] transition-all"
            >
              <span>Explore Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Clean 3-Step Process ──────────────────────────────────── */}
      <section className="py-12 bg-white border-y border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              How It Works
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
              Simple, Transparent &amp; Fast
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                title: 'Choose Your Plan',
                desc: 'Pick from 1 Month, 3 Months, 6 Months, or Annual plans tailored to your needs.',
              },
              {
                step: '02',
                title: 'Enter Email & Pay Locally',
                desc: 'Provide your delivery email or UID and pay via bKash, Nagad, Rocket, or Upay.',
              },
              {
                step: '03',
                title: 'Instant Activation',
                desc: 'Receive your official invite or private credentials within 5–10 minutes.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-[#FAFAFA] border border-slate-200/80"
              >
                <span className="text-xs font-bold text-slate-400">{item.step}</span>
                <h3 className="text-base font-bold text-[#0F172A] mt-2 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Minimal Guarantee Strip ───────────────────────────────── */}
      <section className="py-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Zap, title: 'Instant Delivery', sub: '1–10 Mins Activation' },
              { icon: ShieldCheck, title: 'Full Warranty', sub: '100% Replacement Guarantee' },
              { icon: CreditCard, title: 'Local Payments', sub: 'bKash, Nagad, Rocket, Upay' },
              { icon: Headphones, title: 'Dedicated Support', sub: '24/7 WhatsApp & Email' },
            ].map((feat) => (
              <div
                key={feat.title}
                className="bg-white rounded-2xl p-4 border border-slate-200/80 flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#0F172A] flex items-center justify-center flex-shrink-0">
                  <feat.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#0F172A]">{feat.title}</p>
                  <p className="text-[11px] text-slate-500">{feat.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Clean FAQ ─────────────────────────────────────────────── */}
      <section className="py-10">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] text-center mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2.5">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left font-semibold text-sm text-[#0F172A]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      openFaq === idx ? 'rotate-180 text-[#0F172A]' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
