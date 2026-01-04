"use client";

import { motion } from "framer-motion";

export default function CTA() {
    return (
        <section id="cta" className="relative flex min-h-[60vh] w-full flex-col items-center justify-center border-t border-white/10 bg-black py-24 px-6 text-center">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-3xl"
            >
                <span className="mb-6 inline-block font-mono text-sm text-green-500">
                    &gt; SYSTEM_READY
                </span>
                <h2 className="mb-8 text-4xl font-bold tracking-tighter text-white sm:text-6xl">
                    Join the Intelligence Revolution
                </h2>
                <p className="mb-12 text-lg text-zinc-400">
                    Be part of the future. Access our beta program and shape the development of artificial general intelligence.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative overflow-hidden rounded-full bg-white px-8 py-4 text-lg font-bold text-black transition-colors hover:bg-zinc-200"
                >
                    <span className="relative z-10">Initialize Sequence</span>
                    <div className="absolute inset-0 z-0 bg-blue-500 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-50" />
                </motion.button>
            </motion.div>

            <footer className="absolute bottom-6 text-xs text-zinc-600">
                &copy; {new Date().getFullYear()} Elon AI. All rights reserved.
            </footer>
        </section>
    );
}
