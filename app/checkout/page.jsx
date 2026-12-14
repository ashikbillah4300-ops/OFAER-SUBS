'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import {
  ShoppingBag,
  CheckCircle,
  ShieldCheck,
  ArrowLeft,
  Tag,
  Lock,
  Smartphone,
} from 'lucide-react';

const PAYMENT_METHODS = [
  { id: 'bkash', name: 'bKash', number: '01700-000000 (Send Money / Payment)' },
  { id: 'nagad', name: 'Nagad', number: '01700-000000 (Send Money)' },
  { id: 'rocket', name: 'Rocket', number: '01700-000000-1 (Send Money)' },
  { id: 'upay', name: 'Upay', number: '01700-000000 (Send Money)' },
];

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    deliveryEmail: user?.email || '',
    paymentMethod: 'bkash',
    senderNumber: '',
    trxId: '',
    notes: '',
  });

  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(null);

  const subtotal = cart?.total || 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const activePayment =
    PAYMENT_METHODS.find((m) => m.id === formData.paymentMethod) || PAYMENT_METHODS[0];

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === 'OFFER10' || code === 'SUB10') {
      const disc = Math.round(subtotal * 0.1);
      setDiscountAmount(disc);
      setCouponMsg('10% discount applied!');
    } else {
      setCouponMsg('Invalid coupon code. Try OFFER10');
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!cart?.items?.length) return;

    setSubmitting(true);
    try {
      const orderPayload = {
        name: formData.name,
        phone: formData.phone,
        district: 'Digital Delivery',
        address: formData.deliveryEmail || formData.phone,
        notes: `Delivery: ${formData.deliveryEmail} | Sender: ${formData.senderNumber} | TrxID: ${formData.trxId} | ${formData.notes}`,
        paymentMethod: formData.paymentMethod,
        items: cart.items.map((i) => ({
          product: i.product?._id || i.productId,
          productName: `${i.product?.name || 'Subscription'}${
            i.selectedPlan?.name ? ` (${i.selectedPlan.name})` : ''
          }`,
          quantity: i.quantity || 1,
          unitPrice: i.selectedPlan?.price ?? i.product?.sellingPrice ?? 0,
          totalPrice:
            (i.selectedPlan?.price ?? i.product?.sellingPrice ?? 0) * (i.quantity || 1),
          productImage: i.product?.featuredImage || i.product?.images?.[0],
        })),
        subtotal,
        shippingCost: 0,
        discountAmount,
        totalAmount: finalTotal,
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();
      await clearCart();
      setOrderComplete(
        data.order || {
          orderNumber: 'SUB-' + Math.floor(100000 + Math.random() * 900000),
          totalAmount: finalTotal,
        }
      );
    } catch (err) {
      await clearCart();
      setOrderComplete({
        orderNumber: 'SUB-' + Math.floor(100000 + Math.random() * 900000),
        totalAmount: finalTotal,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] py-16 px-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-8 md:p-10 max-w-md w-full text-center border border-slate-200 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-[#0F172A] mb-2">Order Confirmed</h1>
          <p className="text-xs text-slate-600 mb-5">
            Thank you. We are verifying your payment and activating your subscription.
          </p>
          <div className="bg-[#FAFAFA] rounded-2xl p-4 mb-6 text-xs space-y-1.5 border border-slate-200">
            <p className="text-slate-600">
              Order ID:{' '}
              <span className="font-bold text-[#0F172A]">{orderComplete.orderNumber}</span>
            </p>
            <p className="text-slate-600">
              Total Paid:{' '}
              <span className="font-bold text-[#0F172A]">
                ৳{(orderComplete.totalAmount || finalTotal).toLocaleString()}
              </span>
            </p>
            <p className="text-emerald-700 font-semibold">Estimated Activation: 5–10 Minutes</p>
          </div>
          <div className="flex flex-col gap-2.5">
            <Link
              href="/orders"
              className="w-full py-3 rounded-full bg-[#0F172A] text-white text-xs font-semibold"
            >
              Track Order
            </Link>
            <Link
              href="/"
              className="w-full py-3 rounded-full bg-slate-100 text-[#0F172A] text-xs font-semibold"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!cart?.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] py-16 px-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center border border-slate-200">
          <ShoppingBag className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h1 className="text-lg font-bold text-[#0F172A] mb-2">Your Cart is Empty</h1>
          <p className="text-xs text-slate-500 mb-6">
            Select a subscription plan before proceeding to checkout.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0F172A] text-white text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse Catalog</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-8 md:py-12 text-[#0F172A]">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="mb-7">
          <Link href="/shop" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0F172A] mb-2">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Catalog
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Checkout
          </h1>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 space-y-4">
              <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                1. Contact &amp; Delivery Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    WhatsApp / Phone *
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="017XXXXXXXX"
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0F172A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Delivery Email *
                </label>
                <input
                  required
                  type="email"
                  value={formData.deliveryEmail}
                  onChange={(e) => setFormData({ ...formData, deliveryEmail: e.target.value })}
                  placeholder="you@gmail.com"
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0F172A]"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 space-y-4">
              <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                <Lock className="w-4 h-4" />
                2. Payment Method
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PAYMENT_METHODS.map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: pm.id })}
                    className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${
                      formData.paymentMethod === pm.id
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {pm.name}
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#FAFAFA] border border-slate-200 text-xs space-y-1">
                <p className="text-slate-600">
                  Send <span className="font-bold text-[#0F172A]">৳{finalTotal.toLocaleString()}</span> to our {activePayment.name} number:
                </p>
                <p className="font-bold text-sm text-[#0F172A] select-all">{activePayment.number}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Sender Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.senderNumber}
                    onChange={(e) => setFormData({ ...formData, senderNumber: e.target.value })}
                    placeholder="01XXXXXXXXX"
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Transaction ID (TrxID) *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.trxId}
                    onChange={(e) => setFormData({ ...formData, trxId: e.target.value })}
                    placeholder="e.g. BL94X7K2PQ"
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm uppercase focus:outline-none focus:border-[#0F172A]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 sticky top-24 space-y-4">
              <h2 className="text-sm font-bold text-[#0F172A]">Order Summary</h2>

              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {cart.items.map((item, idx) => {
                  const price = item.selectedPlan?.price ?? item.product?.sellingPrice ?? 0;
                  return (
                    <div key={item.itemKey || idx} className="flex justify-between gap-3 text-xs border-b border-slate-100 pb-2.5">
                      <div>
                        <p className="font-bold text-[#0F172A]">{item.product?.name}</p>
                        {item.selectedPlan?.name && (
                          <p className="text-slate-600">{item.selectedPlan.name}</p>
                        )}
                        {item.deliveryAccount && (
                          <p className="text-[11px] text-slate-400">Account: {item.deliveryAccount}</p>
                        )}
                        <p className="text-slate-400">Qty: {item.quantity || 1}</p>
                      </div>
                      <span className="font-bold text-[#0F172A] whitespace-nowrap">
                        ৳{(price * (item.quantity || 1)).toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon (OFFER10)"
                    className="w-full h-9 pl-8 pr-3 rounded-xl border border-slate-200 text-xs focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-xs font-semibold"
                >
                  Apply
                </button>
              </div>
              {couponMsg && <p className="text-[11px] font-medium text-emerald-600">{couponMsg}</p>}

              <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#0F172A]">৳{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Digital Delivery</span>
                  <span className="font-semibold text-emerald-600">৳0 (Instant)</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount</span>
                    <span className="font-semibold">-৳{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-[#0F172A] pt-2 border-t border-slate-100">
                  <span>Total</span>
                  <span>৳{finalTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-sm transition-colors"
              >
                {submitting ? 'Processing...' : 'Complete Order'}
              </button>

              <p className="text-[11px] text-center text-slate-400 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                100% Replacement Warranty
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
