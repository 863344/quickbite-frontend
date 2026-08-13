"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Product } from "@/lib/types";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imgSrc, setImgSrc] = useState(product.image_url);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-zinc-900/80 p-3 shadow-[0_8px_30px_rgb(0,0,0,0.5)] border border-zinc-800/80 transition-colors hover:border-zinc-700"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-zinc-950">
        <img
          src={imgSrc}
          alt={product.name}
          onError={() => setImgSrc("https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80")}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        
        {/* Category Pill Tag */}
        <div className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-300 backdrop-blur-md border border-white/10">
          {product.category}
        </div>

        {product.is_available === false && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md">
            <span className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-bold text-white shadow-xl border border-zinc-700">
              Sold Out
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between px-3 pt-5 pb-2">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-bold tracking-tight text-white">
              {product.name}
            </h3>
            <span className="whitespace-nowrap text-lg font-extrabold text-blue-400">
              ₹{Number(product.price).toFixed(2)}
            </span>
          </div>
          <p className="mt-2 line-clamp-2 text-sm font-medium leading-relaxed text-zinc-400">
            {product.description}
          </p>
        </div>

        <button
          onClick={() => onAdd(product)}
          disabled={product.is_available === false}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 py-3 text-sm font-bold text-white transition-all hover:bg-blue-500 active:scale-95 disabled:pointer-events-none disabled:bg-zinc-800 disabled:text-zinc-600 shadow-lg shadow-blue-600/20"
        >
          <Plus size={16} strokeWidth={3} />
          Add to Order
        </button>
      </div>
    </motion.div>
  );
}