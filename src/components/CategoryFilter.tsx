"use client";

import { motion } from "framer-motion";

interface CategoryFilterProps {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({ categories, active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex rounded-full bg-zinc-100/80 p-1 shadow-sm backdrop-blur-md border border-zinc-200/50">
      {["All", ...categories].map((category) => {
        const isActive = active === category;
        return (
          <button
            key={category}
            onClick={() => onChange(category)}
            className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200 ${
              isActive ? "text-zinc-900" : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeCategory"
                className="absolute inset-0 rounded-full bg-white shadow-sm"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        );
      })}
    </div>
  );
}