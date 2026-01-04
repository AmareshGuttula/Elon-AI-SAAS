"use client";

import { motion } from "framer-motion";

const technologies = [
    {
        title: "Neural Networks",
        description: "Advanced architectures inspired by the human brain, capable of learning complex patterns.",
        image: "/images/elon/5.png",
    },
    {
        title: "Quantum Computing",
        description: "Harnessing quantum mechanics to process information at unimaginable speeds.",
        image: "/images/elon/6.png",
    },
    {
        title: "Robotics",
        description: "Autonomous physical agents designed to assist humans in complex tasks.",
        image: "/images/elon/7.png",
    },
    {
        title: "Sustainable Energy",
        description: "AI-optimized power systems for a greener, more efficient planet.",
        image: "/images/elon/8.png",
    },
];

export default function Technology() {
    return (
        <section id="technology" className="relative w-full py-24 px-6">
            <div className="mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl">
                        Core Technologies
                    </h2>
                    <p className="mt-4 text-zinc-400">
                        The pillars of our innovation engine.
                    </p>
                </motion.div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {technologies.map((tech, index) => (
                        <motion.div
                            key={tech.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="group relative aspect-[4/5] rounded-2xl border border-white/10 bg-[#0b0b0f] overflow-hidden transition-colors hover:border-white/20"
                        >
                            {/* Background Image - Fills the card */}
                            <div className="absolute inset-0">
                                <img
                                    src={tech.image}
                                    alt={tech.title}
                                    className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-80 transition-opacity duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-[#0b0b0f]/70 to-transparent" />
                            </div>

                            {/* Content - Positioned at bottom */}
                            <div className="absolute bottom-0 left-0 right-0 z-10 p-5">
                                <h3 className="mb-1 text-lg font-bold text-white group-hover:text-gray-200 transition-colors">
                                    {tech.title}
                                </h3>
                                <p className="text-xs leading-relaxed text-zinc-400 group-hover:text-zinc-300">
                                    {tech.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
