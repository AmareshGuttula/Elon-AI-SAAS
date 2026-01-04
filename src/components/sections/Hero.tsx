"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative h-screen w-full overflow-hidden px-6 text-center"
        >
            {/* Welcome text — clearly ABOVE glass ball (no touching) */}
            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-[210px] rounded-full border border-white/10 bg-white/5 px-2 py-1 text-sm text-zinc-400 backdrop-blur-sm">
                Welcome to the new era
            </div>

            {/* ELON AI — EXACT CENTER of glass ball */}
            <h1 className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-white to-white/50 bg-clip-text text-6xl font-bold tracking-tighter text-transparent sm:text-7xl md:text-9xl">
                ELON AI
            </h1>

            {/* Paragraph — CLOSE but clearly BELOW glass ball */}
            <p className="absolute left-1/2 top-1/2 z-10 max-w-lg -translate-x-1/2 translate-y-[170px] text-lg text-zinc-400 sm:text-xl md:max-w-2xl">
                Accelerating the world's transition to sustainable intelligence.
                Thinking beyond the limits of possibility.
            </p>

            {/* Buttons — fully visible, NOT cut off */}
            <motion.div
                className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 translate-y-[240px] gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
            >
                <button className="rounded-full bg-white px-8 py-3 font-medium text-black transition-transform hover:scale-105 active:scale-95">
                    Explore Vision
                </button>
                <button className="rounded-full border border-white/20 bg-black/50 px-8 py-3 font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10">
                    Learn More
                </button>
            </motion.div>

            {/* Glass ball — UNCHANGED */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 z-0 h-[300px] w-[500px] -translate-x-1/2 -translate-y-1/2 pointer-events-none sm:h-[400px] sm:w-[700px] md:h-[500px] md:w-[900px]"
            >
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-contain mix-blend-screen"
                >
                    <source src="/assets/glass-teaser.mp4" type="video/mp4" />
                </video>
            </motion.div>
        </section>
    );
}
