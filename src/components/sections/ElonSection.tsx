"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ElonSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);

    return (
        <section
            id="elon"
            ref={ref}
            className="relative flex min-h-screen w-full items-center justify-center overflow-hidden py-24"
        >
            {/* Background Parallax Layer */}
            <motion.div
                style={{ y, opacity }}
                className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800/30 via-black to-black"
            />

            <div className="relative z-10 max-w-5xl px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <h2 className="mb-12 text-5xl font-bold tracking-tighter text-white sm:text-7xl md:text-8xl">
                        "I think it is possible for ordinary people to choose to be <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">extraordinary</span>."
                    </h2>
                    <p className="text-xl italic text-zinc-500 sm:text-2xl">
                        - Elon Musk
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
