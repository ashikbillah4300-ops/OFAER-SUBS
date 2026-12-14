'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="bg-white border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Clean Editorial Typography */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Trusted Digital Subscriptions in Bangladesh</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.15]">
              Genuine Premium Subscriptions, Delivered in Minutes.
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
              Get official access to Netflix 4K, YouTube Premium, ChatGPT Plus, Canva Pro, CapCut Pro, Spotify, and NordVPN at transparent local pricing with bKash, Nagad &amp; Rocket.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-semibold transition-all shadow-sm"
              >
                <span>Browse Subscriptions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/orders"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-semibold transition-all"
              >
                <span>Track Order</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                100% Replacement Warranty
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-slate-700" />
                5–10 Min Activation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-slate-700" />
                bKash / Nagad / Rocket
              </span>
            </div>
          </div>

          {/* Right: Classy Featured Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#FAFAFA] border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Most Popular Picks
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                  <Sparkles className="w-3 h-3" /> In Stock
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    name: 'Netflix Premium 4K UHD',
                    sub: 'Private PIN Locked Profile',
                    price: '৳249',
                    slug: 'netflix-premium-4k-uhd',
                  },
                  {
                    name: 'ChatGPT Plus (GPT-4o / o1)',
                    sub: 'Shared & Private Options',
                    price: '৳599',
                    slug: 'chatgpt-plus-subscription',
                  },
                  {
                    name: 'YouTube Premium + Music',
                    sub: 'Activated on Your Personal Gmail',
                    price: '৳149',
                    slug: 'youtube-premium-personal',
                  },
                  {
                    name: 'Canva Pro Official',
                    sub: '1 Year Team Invite on Your Email',
                    price: '৳99',
                    slug: 'canva-pro-subscription',
                  },
                ].map((item) => (
                  <Link
                    key={item.slug}
                    href={`/product/${item.slug}`}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-400 transition-all group"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A] group-hover:underline">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-slate-500">{item.sub}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-[#0F172A]">{item.price}</span>
                      <span className="block text-[10px] text-slate-400">onwards</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
