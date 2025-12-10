import { createContext, useContext, useMemo, useState } from 'react';
import { products } from '../data/products';
import type { Address, CartItem, Product } from '../types';

type PaymentMethod = 'UPI' | 'Card' | 'COD' | 'Wallet';

interface ShopContextValue {
  catalog: Product[];
  cart: CartItem[];
  wishlist: string[];
  addToCart: (productId: string, size: CartItem['size'], color: CartItem['color']) => void;
  updateQuantity: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  subtotal: number;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
}

const ShopContext = createContext<ShopContextValue | null>(null);

export const ShopProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const addToCart = (productId: string, size: CartItem['size'], color: CartItem['color']) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { productId, size, color, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  };

  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? acc + product.price * item.quantity : acc;
    }, 0);
  }, [cart]);

  const addresses: Address[] = [
    {
      id: 'addr-1',
      label: 'Home',
      name: 'Yuvraj Singh',
      phone: '+91 93114 69223',
      line1: '17 Stark Street, Sector 62',
      city: 'Gurugram',
      state: 'Haryana',
      pin: '122001',
      isDefault: true,
    },
  ];

  const paymentMethods: PaymentMethod[] = ['UPI', 'Card', 'COD', 'Wallet'];

  const value: ShopContextValue = {
    catalog: products,
    cart,
    wishlist,
    addToCart,
    updateQuantity,
    removeFromCart,
    toggleWishlist,
    subtotal,
    addresses,
    paymentMethods,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShop = () => {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
};

