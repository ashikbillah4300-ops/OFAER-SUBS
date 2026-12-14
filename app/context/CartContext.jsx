'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { SUBSCRIPTION_PRODUCTS } from '@/lib/subscriptionCatalog';

const CartContext = createContext();
const LOCAL_CART_KEY = 'offersub_local_cart_v1';

export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);

  const getSessionId = () => {
    if (typeof window === 'undefined') return null;
    let sessionId = localStorage.getItem('cartSessionId');
    if (!sessionId) {
      sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('cartSessionId', sessionId);
    }
    return sessionId;
  };

  const calculateAndSet = (items) => {
    const safeItems = Array.isArray(items) ? items : [];
    const total = safeItems.reduce((sum, item) => {
      const unitPrice =
        item.selectedPlan?.price ??
        item.product?.sellingPrice ??
        item.product?.price ??
        0;
      return sum + unitPrice * (item.quantity || 1);
    }, 0);
    setCart({ items: safeItems, total });
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(safeItems));
      } catch (e) {
        // ignore storage quota errors
      }
    }
  };

  const fetchCart = async () => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(LOCAL_CART_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            calculateAndSet(parsed);
            setLoading(false);
            return;
          }
        }
      }

      const sessionId = getSessionId();
      if (sessionId) {
        const res = await fetch(`/api/cart?sessionId=${sessionId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.cart?.items) {
            calculateAndSet(data.cart.items);
          }
        }
      }
    } catch (error) {
      // keep empty cart
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (productId, quantity = 1, options = {}) => {
    try {
      const { product: passedProduct, selectedPlan = null, deliveryAccount = '' } = options;
      const catalogProduct =
        passedProduct ||
        SUBSCRIPTION_PRODUCTS.find((p) => p._id === productId || p.slug === productId);

      if (!catalogProduct) {
        return { success: false, message: 'Subscription not found' };
      }

      const planId = selectedPlan?.id || 'default';
      const itemKey = `${catalogProduct._id || productId}__${planId}__${deliveryAccount.trim()}`;

      const currentItems = [...(cart.items || [])];
      const existingIndex = currentItems.findIndex(
        (i) => (i.itemKey || i.product?._id) === itemKey
      );

      if (existingIndex >= 0) {
        currentItems[existingIndex] = {
          ...currentItems[existingIndex],
          quantity: (currentItems[existingIndex].quantity || 1) + quantity,
        };
      } else {
        currentItems.push({
          itemKey,
          productId: catalogProduct._id || productId,
          product: catalogProduct,
          selectedPlan,
          deliveryAccount: deliveryAccount.trim(),
          quantity,
        });
      }

      calculateAndSet(currentItems);

      // Optional DB sync only if valid 24-hex ObjectId
      if (/^[a-f\d]{24}$/i.test(String(productId))) {
        const sessionId = getSessionId();
        fetch('/api/cart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId, quantity, sessionId }),
        }).catch(() => {});
      }

      return { success: true, message: 'Added to cart!' };
    } catch (error) {
      return { success: false, message: 'Failed to add to cart' };
    }
  };

  const updateQuantity = async (productIdOrKey, quantity) => {
    try {
      if (quantity <= 0) {
        return removeFromCart(productIdOrKey);
      }
      const currentItems = (cart.items || []).map((item) => {
        if ((item.itemKey || item.product?._id || item.productId) === productIdOrKey) {
          return { ...item, quantity };
        }
        return item;
      });
      calculateAndSet(currentItems);
    } catch (error) {
      // ignore
    }
  };

  const removeFromCart = async (productIdOrKey) => {
    try {
      const currentItems = (cart.items || []).filter(
        (item) => (item.itemKey || item.product?._id || item.productId) !== productIdOrKey
      );
      calculateAndSet(currentItems);
    } catch (error) {
      // ignore
    }
  };

  const clearCart = async () => {
    calculateAndSet([]);
    try {
      const sessionId = getSessionId();
      if (sessionId) {
        fetch(`/api/cart?sessionId=${sessionId}`, { method: 'DELETE' }).catch(() => {});
      }
    } catch (e) {
      // ignore
    }
  };

  const cartCount = (cart.items || []).reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        refetchCart: fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
