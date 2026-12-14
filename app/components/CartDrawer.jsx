'use client';

import Link from 'next/link';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, loading, updateQuantity, removeFromCart, clearCart }) {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 transition-opacity duration-300 bg-slate-900/40 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-md z-50 shadow-2xl flex flex-col bg-white border-l border-slate-200">
        <div className="flex items-center justify-between p-5 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#0F172A] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-base font-bold text-[#0F172A]">Your Cart</h2>
            {cart?.items?.length > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold text-white bg-[#0F172A]">
                {cart.items.length}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 bg-[#FAFAFA]">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-48 gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-200 border-t-[#0F172A]" />
              <p className="text-xs font-medium text-slate-500">Loading cart…</p>
            </div>
          ) : !cart?.items || cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-56 gap-3 text-center">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-slate-600" />
              </div>
              <p className="font-bold text-sm text-[#0F172A]">Your cart is empty</p>
              <p className="text-xs text-slate-500">Select a subscription plan to get started.</p>
              <Link
                href="/shop"
                onClick={onClose}
                className="mt-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.items.map((item, index) => {
                const key = item.itemKey || item.product?._id || item.productId || index;
                const unitPrice =
                  item.selectedPlan?.price ?? item.product?.sellingPrice ?? item.product?.price ?? 0;
                const theme = item.product?.brandTheme;
                const img = item.product?.featuredImage || item.product?.images?.[0];

                return (
                  <div
                    key={key}
                    className="flex gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/90"
                  >
                    {theme ? (
                      <div className={`w-16 h-16 rounded-xl flex-shrink-0 bg-gradient-to-br ${theme.bg} flex items-center justify-center text-white font-extrabold text-sm`}>
                        {theme.monogram}
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
                        <img src={img || 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=300&q=80'} alt={item.product?.name || 'Plan'} className="w-full h-full object-cover" />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#0F172A] truncate">
                        {item.product?.name || 'Subscription'}
                      </p>
                      {item.selectedPlan?.name && (
                        <p className="text-[11px] font-medium text-slate-600 truncate">
                          {item.selectedPlan.name}
                        </p>
                      )}
                      {item.deliveryAccount && (
                        <p className="text-[10px] text-slate-400 truncate">
                          Account: {item.deliveryAccount}
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-bold text-[#0F172A]">
                          ৳{(unitPrice * (item.quantity || 1)).toLocaleString()}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => updateQuantity(key, (item.quantity || 1) - 1)}
                            className="w-6 h-6 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-5 text-center">{item.quantity || 1}</span>
                          <button
                            onClick={() => updateQuantity(key, (item.quantity || 1) + 1)}
                            className="w-6 h-6 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => removeFromCart(key)}
                            className="p-1 text-slate-400 hover:text-red-600 ml-1"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cart?.items?.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Subtotal (Digital Delivery: ৳0)</span>
              <span className="text-lg font-bold text-[#0F172A]">
                ৳{(cart.total || 0).toLocaleString()}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={clearCart}
                className="px-4 py-3 rounded-full text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Clear
              </button>
              <Link
                href="/checkout"
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-full text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800 flex items-center justify-center gap-2 transition-colors"
              >
                <span>Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
