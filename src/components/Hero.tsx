"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-32 min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
      {/* LEFT: TEXT BLOCK */}
      <div className="max-w-xl space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold leading-snug"
        >
           Hi, I&apos;m Pavan.
          <br />
          I craft stunning, fast, out-of-the-box websites.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-xl text-gray-300"
        >
          Front-End Developer specializing in Next.js, Tailwind, animations, and
          world-class design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4"
        >
          <button className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition">
            Let’s Talk
          </button>
          <button className="px-6 py-3 rounded-full border border-white text-white font-semibold hover:bg-white hover:text-black transition">
            View Work
          </button>
        </motion.div>
      </div>

      {/* RIGHT: IMAGE BLOCK with Gradient Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="mt-12 md:mt-0 relative"
      >
        <div className="relative w-48 h-48 md:w-80 md:h-80">
          {/* Subtle Gradient Blob */}
          <div className="absolute -inset-4 rounded-full bg-purple-600 opacity-30 blur-2xl -z-10"></div>

          <Image
            src="/profile.jpg"
            alt="Pavan"
            fill
            className="rounded-full object-cover border-4 border-white shadow-2xl"
          />
        </div>
      </motion.div>
    </section>
  );
}
