"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import { getProducts, createOrder } from "@/lib/api";
import { CartItem, Product } from "@/lib/types";

const CART_STORAGE_KEY = "quickbite_cart";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setError("Network disconnected. Awaiting backend uplink."))
      .finally(() => setLoading(false));

    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
      try { setCart(JSON.parse(saved)); } catch { /* ignore corrupt cart data */ }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [products]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, category, search]);

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function increment(productId: number) {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decrement(productId: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  async function handleCheckout(name: string, room: string) {
    setIsSubmitting(true);
    try {
      const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      await createOrder(name, total); // Matches the rewritten API signature
      setOrderPlaced(true);
      setCart([]);
      setTimeout(() => {
        setCartOpen(false);
        setOrderPlaced(false);
      }, 2200);
    } catch {
      setError("Order transmission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="min-h-screen selection:bg-blue-200">
      <Header
        search={search}
        onSearchChange={setSearch}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />
      
      <Hero />

      {!loading && categories.length > 0 && (
        <div className="sticky top-20 z-30 mb-8 flex justify-center backdrop-blur-xl">
          <CategoryFilter
            categories={categories}
            active={category}
            onChange={setCategory}
          />
        </div>
      )}

      <section className="mx-auto max-w-7xl px-6 pb-32">
        {loading && (
          <div className="flex h-40 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-200 border-t-blue-600" />
          </div>
        )}

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-8 text-center font-semibold text-red-500">
            {error}
          </motion.div>
        )}

        {!loading && filteredProducts.length === 0 && !error && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16 text-center text-lg font-medium text-zinc-400">
            No items found matching your criteria.
          </motion.p>
        )}

        <motion.div layout className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onIncrement={increment}
        onDecrement={decrement}
        onCheckout={handleCheckout}
        isSubmitting={isSubmitting}
        orderPlaced={orderPlaced}
      />
    </main>
  );
}