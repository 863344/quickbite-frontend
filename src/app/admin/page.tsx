"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { getOrders, updateOrderStatus } from "@/lib/api";
import { Order, OrderStatus } from "@/lib/types";

const STATUS_FLOW: OrderStatus[] = [
  "pending",
  "preparing",
  "ready",
  "completed",
];

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: "bg-amber-100 text-amber-700",
  preparing: "bg-blue-100 text-blue-700",
  ready: "bg-emerald-100 text-emerald-700",
  completed: "bg-black/5 text-[#86868b]",
  cancelled: "bg-red-100 text-red-600",
};

function nextStatus(status: OrderStatus): OrderStatus | null {
  const idx = STATUS_FLOW.indexOf(status);
  if (idx === -1 || idx === STATUS_FLOW.length - 1) return null;
  return STATUS_FLOW[idx + 1];
}

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      const data = await getOrders();
      data.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      setOrders(data);
      setError(null);
    } catch {
      setError("Couldn't load orders. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 8000);
    return () => clearInterval(interval);
  }, [fetchOrders]);

  async function advanceStatus(order: Order) {
    const next = nextStatus(order.status);
    if (!next) return;
    setUpdatingId(order.id);
    try {
      await updateOrderStatus(order.id, next);
      setOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, status: next } : o))
      );
    } catch {
      setError("Couldn't update that order's status.");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#fbfbfd] px-5 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#1d1d1f]">
              Orders
            </h1>
            <p className="text-sm text-[#86868b]">
              Live view of incoming QuickBite orders
            </p>
          </div>
          <button
            onClick={fetchOrders}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.04] transition hover:bg-black/[0.08]"
            aria-label="Refresh orders"
          >
            <RefreshCw size={15} />
          </button>
        </div>

        {loading && (
          <p className="py-16 text-center text-sm text-[#86868b]">
            Loading orders…
          </p>
        )}

        {error && (
          <p className="mb-4 text-center text-sm text-red-500">{error}</p>
        )}

        {!loading && orders.length === 0 && !error && (
          <p className="py-16 text-center text-sm text-[#86868b]">
            No orders yet.
          </p>
        )}

        <div className="flex flex-col gap-3">
          <AnimatePresence>
            {orders.map((order) => {
              const next = nextStatus(order.status);
              return (
                <motion.div
                  key={order.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[15px] font-semibold text-[#1d1d1f]">
                        #{order.id} · {order.customer_name}
                        {order.customer_room && (
                          <span className="font-normal text-[#86868b]">
                            {" "}
                            · {order.customer_room}
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#86868b]">
                        {new Date(order.created_at).toLocaleString()}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-[12px] font-medium capitalize ${STATUS_STYLES[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <ul className="mt-3 flex flex-col gap-1 border-t border-black/5 pt-3">
                    {order.items?.map((item) => (
                      <li
                        key={item.id}
                        className="flex justify-between text-[13px] text-[#1d1d1f]"
                      >
                        <span>
                          {item.quantity}× {item.product_name}
                        </span>
                        <span className="text-[#86868b]">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[14px] font-semibold text-[#1d1d1f]">
                      ₹{order.total.toFixed(2)}
                    </span>
                    {next && (
                      <button
                        onClick={() => advanceStatus(order)}
                        disabled={updatingId === order.id}
                        className="rounded-full bg-[#0071e3] px-4 py-1.5 text-[13px] font-medium text-white transition hover:bg-[#0077ed] disabled:opacity-60"
                      >
                        {updatingId === order.id
                          ? "Updating…"
                          : `Mark as ${next}`}
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

// NOTE: this dashboard calls PATCH /api/orders/:id/status on the backend.
// If your index.js doesn't have that route yet, add something like:
//
// app.patch('/api/orders/:id/status', async (req, res) => {
//   const { status } = req.body;
//   const result = await pool.query(
//     'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
//     [status, req.params.id]
//   );
//   res.json(result.rows[0]);
// });
//
// And make sure GET /api/orders returns each order's items joined in
// (an `items` array per order, as shaped in lib/types.ts).