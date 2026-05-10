"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="mx-auto max-w-4xl text-center"
    >
      <h1 className="mx-auto max-w-4xl bg-gradient-to-br from-slate-950 via-teal-900 to-violet-900 bg-clip-text font-serif text-6xl font-semibold tracking-normal text-transparent sm:text-7xl lg:text-8xl">
        Stress Detection
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
        Enter a paragraph and receive a calm, real-time signal from a fine-tuned
        MPNet encoder, handcrafted text features, and an XGBoost classifier.
      </p>
    </motion.section>
  );
}
