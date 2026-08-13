"use client";

import { motion } from "framer-motion";

const words = ["Order.", "Skip the line.", "Eat sooner."];

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden pt-32 pb-20 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="mb-6 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-400 shadow-sm backdrop-blur-md"
      >
        Campus Canteen
      </motion.div>

      <h1 className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-4 text-6xl font-extrabold tracking-tighter text-white md:text-8xl drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
              delay: i * 0.15,
            }}
          >
            {word}
          </motion.span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        className="mt-8 max-w-xl text-xl font-medium leading-relaxed text-zinc-300"
      >
        Browse today's menu, build your order, and pick it up without waiting in line.
      </motion.p>
    </section>
  );
}