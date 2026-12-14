'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="bg-white border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Trusted Digital Subscriptions in Bangladesh</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.15]">
            Genuine Premium Subscriptions, Delivered in Minutes.
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Get official access to Netflix 4K, YouTube Premium, ChatGPT Plus, Canva Pro, CapCut Pro, Spotify, and NordVPN at transparent local pricing with bKash, Nagad &amp; Rocket.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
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

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3 text-xs font-medium text-slate-500">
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
      </div>
    </section>
  );
}
