"use client";

import { motion } from "framer-motion";

export default function Mission() {
    return (
        <section id="mission" className="relative flex min-h-[50vh] w-full items-center justify-center py-20 px-6">
            <div className="max-w-4xl text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl font-bold leading-tight tracking-tighter bg-gradient-to-r from-gray-200 via-white to-gray-400 bg-clip-text text-transparent sm:text-5xl md:text-6xl"
                >
                    Our mission is to ensure that artificial intelligence benefits <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">all of humanity</span>.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-8 text-lg text-zinc-400 md:text-xl"
                >
                    We are creating safe, explainable, and trustworthy AI systems that solve the world&#39;s most complex problems.
                </motion.p>
            </div>
        </section>
    );
}
