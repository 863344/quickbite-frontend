"use client";

import { Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  onCartOpen: () => void;
}

export default function Header({ search, onSearchChange, cartCount, onCartOpen }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 w-full border-b border-zinc-200/50 bg-white/70 backdrop-blur-2xl transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="/" className="text-xl font-bold tracking-tight text-zinc-900 transition-opacity hover:opacity-80">
          QuickBite
        </a>

        <div className="flex items-center gap-3">
          <motion.div
            layout
            initial={false}
            animate={{
              width: searchOpen ? 240 : 40,
              backgroundColor: searchOpen ? "rgba(244, 244, 245, 1)" : "rgba(244, 244, 245, 0)",
            }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="flex h-10 items-center overflow-hidden rounded-full"
          >
            <button
              aria-label="Toggle search"
              onClick={() => {
                setSearchOpen((s) => !s);
                if (searchOpen) onSearchChange(""); // Clear search on close
              }}
              className="flex h-10 w-10 shrink-0 items-center justify-center text-zinc-900 transition-colors hover:bg-zinc-100 rounded-full"
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>
            
            <AnimatePresence>
              {searchOpen && (
                <motion.input
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  autoFocus
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search the menu..."
                  className="h-full w-full bg-transparent pr-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                />
              )}
            </AnimatePresence>
          </motion.div>

          <button
            aria-label="Open cart"
            onClick={onCartOpen}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-900 transition-transform hover:scale-105 active:scale-95"
          >
            <ShoppingBag size={18} className="transition-transform group-hover:-translate-y-0.5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-blue-600 px-1.5 text-[11px] font-bold text-white shadow-sm ring-2 ring-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  );
}