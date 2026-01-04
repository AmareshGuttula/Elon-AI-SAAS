"use client";

import { motion } from "framer-motion";

const showcaseItems = [
    {
        title: "Space Exploration",
        description: "Interplanetary civilization visuals",
        image: "/images/elon/1.png",
        accent: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]",
    },
    {
        title: "Autonomous Future",
        description: "Self-driving AI concepts",
        image: "/images/elon/2.png",
        accent: "group-hover:shadow-[0_0_30px_rgba(0,255,255,0.3)]",
    },
    {
        title: "Sustainable Energy",
        description: "Powering the new world",
        image: "/images/elon/3.png",
        accent: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]",
    },
    {
        title: "Advanced Robotics",
        description: "Humanoid assistance",
        image: "/images/elon/4.png",
        accent: "group-hover:shadow-[0_0_30px_rgba(148,163,184,0.4)]",
    },
    {
        title: "Neural Interface",
        description: "Direct brain communication",
        image: "/images/elon/5.png",
        accent: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]",
    },
    {
        title: "Cyber Security",
        description: "AI-driven encryption",
        image: "/images/elon/6.png",
        accent: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]",
    },
    {
        title: "Global Connectivity",
        description: "Neural satellite networks",
        image: "/images/elon/7.png",
        accent: "group-hover:shadow-[0_0_30px_rgba(0,255,255,0.3)]",
    },
    {
        title: "Smart Infrastructure",
        description: "Self-maintaining cities",
        image: "/images/elon/8.png",
        accent: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]",
    },
    {
        title: "Deep Learning",
        description: "Infinite cognitive growth",
        image: "/images/elon/9.png",
        accent: "group-hover:shadow-[0_0_30px_rgba(148,163,184,0.4)]",
    },
    {
        title: "Quantum Computing",
        description: "Processing beyond limits",
        image: "/images/elon/10.png",
        accent: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]",
    },
];

// Duplicate for seamless loop
const marqueeItems = [...showcaseItems, ...showcaseItems, ...showcaseItems];

export default function Showcase() {
    return (
        <section className="relative w-full overflow-hidden bg-black py-24 text-center">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-black to-black opacity-50" />

            <div className="relative z-10 mb-16 px-6">
                <h2 className="bg-gradient-to-b from-white to-white/50 bg-clip-text text-4xl font-bold tracking-tighter text-transparent sm:text-5xl md:text-6xl">
                    Create Intelligence Beyond Limits
                </h2>
                <p className="mt-4 text-lg text-zinc-400">
                    Turn visionary Elon-inspired ideas into high-quality AI visuals in seconds.
                </p>
                <button className="mt-8 rounded-full bg-white px-8 py-3 font-medium text-black transition-transform hover:scale-105 active:scale-95">
                    Generate Intelligence &rarr;
                </button>
            </div>

            {/* Marquee Container */}
            <div className="relative flex w-full">
                <div className="absolute left-0 top-0 z-20 h-full w-24 bg-gradient-to-r from-black to-transparent" />
                <div className="absolute right-0 top-0 z-20 h-full w-24 bg-gradient-to-l from-black to-transparent" />

                <motion.div
                    className="flex gap-8 px-4"
                    animate={{ x: ["0%", "-33.333%"] }} // Move 1/3 since we tripled the items
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30, // Adjust speed here
                    }}
                >
                    {marqueeItems.map((item, index) => (
                        <div
                            key={index}
                            className={`group relative flex h-[400px] w-[300px] flex-none shrink-0 cursor-pointer flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-6 transition-all duration-300 hover:scale-105 ${item.accent}`}
                            style={{
                                transform: "perspective(1000px) rotateY(10deg)", // Fixed tilt as requested "slightly tilted"
                            }}
                        >
                            {/* Background Image */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 h-full w-full object-cover"
                            />

                            {/* Dark/Blue-tinted Overlay for Readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-blue-900/10 opacity-80" />

                            {/* Glow Effect on Hover */}
                            <div className="absolute inset-0 bg-blue-500/0 transition-colors duration-300 group-hover:bg-blue-500/10" />

                            <div className="relative z-10">
                                <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                                <div className="h-1 w-12 bg-blue-500/50 mb-2 rounded-full" />
                                <p className="text-sm text-zinc-400">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
