"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Product } from "@/types/storefront";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  quantity: number;
}

export interface CompletedOrder {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  deliveryZone: "dhaka" | "outside";
  address: string;
  note?: string;
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: "cod";
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isDrawerOpen: boolean;
  isHydrated: boolean;
  cartJerkTrigger: number;
  lastOrder: CompletedOrder | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, quantity?: number, openAfterAdd?: boolean) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  saveCompletedOrder: (order: CompletedOrder) => void;
}

const CART_STORAGE_KEY = "ghoroya_swad_cart_v1";
const ORDER_STORAGE_KEY = "ghoroya_swad_last_order_v1";

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [cartJerkTrigger, setCartJerkTrigger] = useState(0);
  const [lastOrder, setLastOrder] = useState<CompletedOrder | null>(null);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setItems(parsed);
      }

      const savedOrder = window.localStorage.getItem(ORDER_STORAGE_KEY);
      if (savedOrder) {
        setLastOrder(JSON.parse(savedOrder));
      }
    } catch {
      // Ignore corrupted storage
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist cart changes
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, isHydrated]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (product: Product, quantity = 1, openAfterAdd = true) => {
      const safeQty = Math.max(1, Math.floor(quantity));
      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === product.id
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + safeQty,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            unit: product.unit,
            image: product.image,
            quantity: safeQty,
          },
        ];
      });

      if (openAfterAdd) {
        const isDesktop =
          typeof window !== "undefined" &&
          window.matchMedia("(min-width: 768px)").matches;

        if (isDesktop) {
          setIsDrawerOpen(true);
        } else {
          // On mobile: keep browsing uninterrupted and jerk the header bag icon
          setCartJerkTrigger((prev) => prev + 1);
        }
      }
    },
    []
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const saveCompletedOrder = useCallback((order: CompletedOrder) => {
    setLastOrder(order);
    try {
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      isDrawerOpen,
      isHydrated,
      cartJerkTrigger,
      lastOrder,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      saveCompletedOrder,
    }),
    [
      items,
      totalItems,
      subtotal,
      isDrawerOpen,
      isHydrated,
      cartJerkTrigger,
      lastOrder,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      saveCompletedOrder,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside a CartProvider");
  }
  return ctx;
}
