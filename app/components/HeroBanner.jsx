'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="bg-white border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5 sm:py-10 md:py-16">
        <div className="max-w-3xl mx-auto text-center space-y-2.5 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-slate-100 border border-slate-200 text-[10px] sm:text-xs font-semibold text-slate-700">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500" />
            <span>Trusted Digital Subscriptions in Bangladesh</span>
          </div>

          <h1 className="text-xl sm:text-3xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-snug sm:leading-[1.15]">
            Genuine Premium Subscriptions, Delivered in Minutes.
          </h1>

          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed line-clamp-2 sm:line-clamp-none">
            Get official access to Netflix 4K, YouTube Premium, ChatGPT Plus, Canva Pro, CapCut Pro, Spotify, and NordVPN at transparent local pricing with bKash, Nagad &amp; Rocket.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1 sm:pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-all shadow-sm"
            >
              <span>Browse Subscriptions</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
            <Link
              href="/orders"
              className="inline-flex items-center gap-1.5 px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-all"
            >
              <span>Track Order</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-6 gap-y-1.5 pt-1 sm:pt-3 text-[10px] sm:text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
              100% Warranty
            </span>
            <span className="inline-flex items-center gap-1">
              <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-slate-700" />
              5–10 Min Delivery
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 sm:w-4 sm:h-4 text-slate-700" />
              bKash / Nagad / Rocket
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
