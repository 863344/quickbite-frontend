"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { CartItem } from "@/lib/types";

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onIncrement: (productId: number) => void;
  onDecrement: (productId: number) => void;
  onCheckout: (name: string, room: string) => Promise<void>;
  isSubmitting: boolean;
  orderPlaced: boolean;
}

export default function CartDrawer({ open, items, onClose, onIncrement, onDecrement, onCheckout, isSubmitting, orderPlaced }: CartDrawerProps) {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-zinc-900/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%", borderTopLeftRadius: "100%" }}
            animate={{ x: 0, borderTopLeftRadius: "0%" }}
            exit={{ x: "100%", borderTopLeftRadius: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-100 px-6 py-5">
              <h2 className="text-xl font-bold tracking-tight text-zinc-900">Your Order</h2>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-900"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                {orderPlaced ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center"
                  >
                    <CheckCircle2 size={64} className="text-blue-600" />
                    <div>
                      <p className="text-2xl font-bold text-zinc-900">Order Confirmed</p>
                      <p className="mt-2 text-sm font-medium text-zinc-500">
                        {name}, your order will be ready shortly.
                      </p>
                    </div>
                  </motion.div>
                ) : items.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex h-full flex-col items-center justify-center gap-2"
                  >
                    <ShoppingBag size={48} className="text-zinc-200" />
                    <p className="text-sm font-medium text-zinc-500">Your cart is empty.</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="cart-items"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex h-full flex-col"
                  >
                    <ul className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
                      <AnimatePresence>
                        {items.map((item) => (
                          <motion.li
                            key={item.product.id}
                            layout
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20, scale: 0.9 }}
                            className="flex items-center gap-4"
                          >
                            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-zinc-100">
                              <img src={item.product.image_url} alt="" className="h-full w-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="truncate font-semibold text-zinc-900">{item.product.name}</p>
                              <p className="text-sm font-bold text-blue-600">₹{Number(item.product.price).toFixed(2)}</p>
                            </div>
                            <div className="flex items-center gap-3 rounded-full bg-zinc-100 px-1 py-1">
                              <button onClick={() => onDecrement(item.product.id)} className="rounded-full bg-white p-1.5 text-zinc-900 shadow-sm hover:scale-105 active:scale-95 transition-all">
                                <Minus size={14} strokeWidth={3} />
                              </button>
                              <span className="w-4 text-center text-sm font-bold">{item.quantity}</span>
                              <button onClick={() => onIncrement(item.product.id)} className="rounded-full bg-white p-1.5 text-zinc-900 shadow-sm hover:scale-105 active:scale-95 transition-all">
                                <Plus size={14} strokeWidth={3} />
                              </button>
                            </div>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>

                    <div className="border-t border-zinc-100 bg-zinc-50 px-6 py-6">
                      <div className="mb-6 space-y-3">
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name (Required)"
                          className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                        <input
                          value={room}
                          onChange={(e) => setRoom(e.target.value)}
                          placeholder="Classroom / Desk Number (Optional)"
                          className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                      </div>
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-lg font-bold text-zinc-900">Total</span>
                        <span className="text-2xl font-black text-zinc-900">₹{total.toFixed(2)}</span>
                      </div>
                      <button
                        disabled={!name.trim() || isSubmitting}
                        onClick={() => onCheckout(name.trim(), room.trim())}
                        className="relative w-full overflow-hidden rounded-xl bg-blue-600 py-4 text-sm font-bold text-white transition-all hover:bg-blue-700 active:scale-95 disabled:pointer-events-none disabled:bg-zinc-200 disabled:text-zinc-400"
                      >
                        {isSubmitting ? (
                          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="mx-auto h-5 w-5 rounded-full border-2 border-white/20 border-t-white" />
                        ) : (
                          "Place Order"
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}