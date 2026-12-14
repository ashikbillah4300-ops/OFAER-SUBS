'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { SUBSCRIPTION_CATEGORIES } from '@/lib/subscriptionCatalog';
import { cleanWhatsAppNumber } from '@/lib/whatsapp';

export default function Footer() {
  const [contactInfo, setContactInfo] = useState({
    phone: '+880 1700-000000',
    email: 'support@ofaersubs.com',
  });

  useEffect(() => {
    let isMounted = true;
    async function fetchContact() {
      try {
        const res = await fetch('/api/contact/settings', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data?.settings && isMounted) {
            setContactInfo({
              phone: data.settings.contactPhone || data.settings.whatsappNumber || '+880 1700-000000',
              email: data.settings.contactEmail || 'support@ofaersubs.com',
            });
          }
        }
      } catch (e) {
        // Keep fallback
      }
    }
    fetchContact();
    return () => {
      isMounted = false;
    };
  }, []);

  const phoneHref = `tel:${cleanWhatsAppNumber(contactInfo.phone)}`;

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 mt-14 pb-16 md:pb-0">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0F172A] text-white flex items-center justify-center font-bold text-xs">
                OS
              </div>
              <span className="text-base font-bold text-[#0F172A]">OFAER-SUBS</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Trusted digital subscription platform in Bangladesh for streaming, AI tools, design software, and gaming memberships.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">bKash</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">Nagad</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">Rocket</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">Upay</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-3.5">
              Categories
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
              {SUBSCRIPTION_CATEGORIES.map((cat) => (
                <li key={cat._id}>
                  <Link href={`/category/${cat.slug}`} className="hover:text-[#0F172A] transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-3.5">
              Support &amp; Policies
            </h4>
            <div className="space-y-2 text-xs">
              <a href={phoneHref} className="flex items-center gap-2 hover:text-[#0F172A]">
                <Phone className="w-3.5 h-3.5" /> {contactInfo.phone}
              </a>
              <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-2 hover:text-[#0F172A]">
                <Mail className="w-3.5 h-3.5" /> {contactInfo.email}
              </a>
              <Link href="/contact" className="flex items-center gap-2 hover:text-[#0F172A]">
                <MessageCircle className="w-3.5 h-3.5" /> Live Support &amp; WhatsApp
              </Link>
            </div>
            <div className="flex gap-4 pt-2 text-xs text-slate-400">
              <Link href="/about" className="hover:text-[#0F172A]">About</Link>
              <Link href="/terms" className="hover:text-[#0F172A]">Terms</Link>
              <Link href="/privacy" className="hover:text-[#0F172A]">Privacy</Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} OFAER-SUBS. All rights reserved.</p>
          <p>Instant Digital Delivery across Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
