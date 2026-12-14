"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import {
  ShoppingBag,
  Search,
  User,
  Menu,
  X,
  LogOut,
  Home,
  LayoutGrid,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import CartDrawer from "./CartDrawer";
import { useCategories } from "../context/CategoryContext";

export default function Navbar() {
  const { cartCount, cart, loading, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user, loading: authLoading, logout } = useAuth();
  const { isSidebarOpen, toggleSidebar } = useCategories();
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    if (cartOpen || isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [cartOpen, isSidebarOpen]);

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Catalog" },
    { href: "/category/streaming-ott", label: "Streaming" },
    { href: "/category/ai-tools", label: "AI Tools" },
    { href: "/category/design-editing", label: "Design" },
    { href: "/category/music-audio", label: "Music" },
    { href: "/category/vpn-security", label: "Security" },
    { href: "/category/gaming-topup", label: "Gaming" },
  ];

  return (
    <>
      {/* ── Subtle Top Bar ─────────────────────────────────────────── */}
      <div className="bg-[#0F172A] text-slate-200 text-[11px] py-1.5 px-4 text-center font-medium tracking-wide">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>
            Verified Digital Subscriptions in Bangladesh • Instant Delivery • bKash, Nagad &amp; Rocket
          </span>
        </span>
      </div>

      {/* ── Desktop Classy White Header (ProductHubBD Style) ───────── */}
      <header className="hidden md:block sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex items-center justify-between h-[68px] gap-6">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
              <div className="w-9 h-9 rounded-xl bg-[#0F172A] text-white flex items-center justify-center font-bold text-sm tracking-tight group-hover:bg-slate-800 transition-colors">
                OS
              </div>
              <div className="leading-tight">
                <span className="block text-[15px] font-bold tracking-tight text-[#0F172A]">
                  OFAER-SUBS
                </span>
                <span className="block text-[10px] text-slate-500 font-medium tracking-wider uppercase">
                  Digital Subscriptions
                </span>
              </div>
            </Link>

            {/* Clean Navigation Links */}
            <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 rounded-lg text-[13px] font-medium text-slate-600 hover:text-[#0F172A] hover:bg-slate-100/80 transition-colors whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions: Search + Account + Cart */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <form action="/search" method="GET" className="relative hidden lg:flex items-center">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  name="q"
                  placeholder="Search Netflix, ChatGPT..."
                  className="w-48 xl:w-56 h-9 pl-8 pr-3 text-xs rounded-full bg-slate-100/80 border border-slate-200/80 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:bg-white focus:border-slate-400 transition-all"
                />
              </form>

              <Link
                href="/orders"
                className="px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 hover:text-[#0F172A] hover:bg-slate-100 transition-colors"
              >
                Track Order
              </Link>

              {!authLoading &&
                (user ? (
                  <div className="flex items-center gap-1.5">
                    <Link
                      href="/profile"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>{user.name?.split(" ")[0] || "Account"}</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="p-2 rounded-full border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-200 transition-colors"
                      title="Logout"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Sign in</span>
                  </Link>
                ))}

              <button
                onClick={() => setCartOpen(true)}
                className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold transition-colors shadow-sm"
                title="Cart"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Cart</span>
                {cartCount > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Top Bar ──────────────────────────────────────────── */}
      <div className="md:hidden sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={toggleSidebar}
            className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Category Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#0F172A] text-white flex items-center justify-center font-bold text-xs">
              OS
            </div>
            <span className="text-sm font-bold tracking-tight text-[#0F172A]">
              OFAER-SUBS
            </span>
          </Link>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Search"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#0F172A] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="px-4 pb-3">
            <form action="/search" method="GET" className="relative flex">
              <input
                type="text"
                name="q"
                placeholder="Search Netflix, ChatGPT, Canva..."
                className="w-full h-9 pl-3.5 pr-16 text-xs rounded-xl bg-slate-100 border border-slate-200 text-[#0F172A] focus:outline-none focus:bg-white"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-1 top-1 h-7 px-3 rounded-lg text-[11px] font-semibold text-white bg-[#0F172A]"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {/* ── Mobile Bottom Navigation Bar ────────────────────────────── */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="flex items-center justify-around py-2 px-1 max-w-md mx-auto">
          <Link href="/" className="flex flex-col items-center flex-1 py-1 text-slate-600 hover:text-[#0F172A]">
            <Home className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link href="/shop" className="flex flex-col items-center flex-1 py-1 text-slate-600 hover:text-[#0F172A]">
            <LayoutGrid className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-medium">Catalog</span>
          </Link>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex flex-col items-center flex-1 py-1 text-slate-600 hover:text-[#0F172A]"
            aria-label="Open Cart"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 mb-0.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-[#0F172A] text-white text-[9px] rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">Cart</span>
          </button>
          <Link href="/orders" className="flex flex-col items-center flex-1 py-1 text-slate-600 hover:text-[#0F172A]">
            <PackageCheck className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-medium">Orders</span>
          </Link>
          <Link
            href={user ? "/profile" : "/login"}
            className="flex flex-col items-center flex-1 py-1 text-slate-600 hover:text-[#0F172A]"
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-medium">{user ? "Profile" : "Sign in"}</span>
          </Link>
        </div>
      </div>

      <CartDrawer
        key={`cart-${cartCount}`}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        loading={loading}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
    </>
  );
}
