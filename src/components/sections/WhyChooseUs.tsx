"use client";

import { motion, useInView, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";

export default function WhyChooseUs() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [150, -150]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

    // Enhanced animation variants
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            }
        }
    };

    const cardVariants: Variants = {
        hidden: {
            opacity: 0,
            y: 60,
            scale: 0.9,
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 20,
                duration: 0.8,
            }
        }
    };

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden bg-transparent py-24 px-6"
        >
            {/* Animated background elements */}
            <motion.div
                className="absolute top-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                    opacity: [0.1, 0.2, 0.1],
                    scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <motion.div
                className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                    opacity: [0.1, 0.2, 0.1],
                    scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header Section */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: -30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        <span className="text-sm font-medium text-white tracking-wide uppercase">
                            Innovation
                        </span>
                    </motion.div>

                    <motion.h2
                        className="text-5xl md:text-6xl font-bold text-white mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        Why visionaries choose{" "}
                        <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                            ELON AI
                        </span>
                    </motion.h2>

                    <motion.p
                        className="text-lg text-gray-400 max-w-2xl mx-auto"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        Revolutionary intelligence and unparalleled innovation that
                        set the standard for the future of AI technology.
                    </motion.p>
                </motion.div>

                {/* Cards Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {/* Large Feature Card - Left (spans 2 rows on desktop) - WITH 2.PNG IMAGE */}
                    <motion.div
                        variants={cardVariants}
                        whileHover={{
                            scale: 1.02,
                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
                            transition: { duration: 0.3 }
                        }}
                        className="group relative overflow-hidden rounded-3xl bg-[#0b0b0f] border border-white/10 lg:row-span-2 shadow-[0_8px_30px_rgb(0,0,0,0.6)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.9)] transition-shadow duration-300"
                    >
                        {/* Background Image - 2.png fills the card */}
                        <div className="absolute inset-0">
                            <img
                                src="/images/elon/2.png"
                                alt="Elon Vision"
                                className="w-full h-full object-cover grayscale opacity-40"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-[#0b0b0f]/80 to-transparent" />
                        </div>

                        <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                            {/* Decorative floating icon */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="mb-6"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shadow-lg backdrop-blur-sm">
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                            </motion.div>

                            <motion.h3
                                className="text-xl font-bold text-white mb-3"
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: 0.8 }}
                            >
                                Built by visionary engineers to deliver{" "}
                                <span className="text-gray-300">limitless intelligence</span>{" "}
                                and unmatched computational power.
                            </motion.h3>

                            <motion.button
                                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-medium shadow-lg group-hover:shadow-xl transition-all duration-300 w-fit"
                                whileHover={{ scale: 1.05, x: 5 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Explore Innovation
                                <motion.svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </motion.svg>
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* Trust Card - Top Right */}
                    <motion.div
                        variants={cardVariants}
                        whileHover={{
                            scale: 1.02,
                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
                            transition: { duration: 0.3 }
                        }}
                        className="group relative overflow-hidden rounded-3xl bg-[#0b0b0f] border border-white/10 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.6)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.9)] transition-shadow duration-300"
                    >
                        <motion.div
                            className="w-full h-28 mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden"
                            style={{ y: y1 }}
                        >
                            <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
                            </svg>
                        </motion.div>

                        <motion.h4
                            className="text-lg font-bold text-white mb-2"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 1 }}
                        >
                            Trusted by{" "}
                            <span className="text-gray-300">
                                innovators
                            </span>
                        </motion.h4>
                        <p className="text-gray-400 text-sm">
                            Leading tech pioneers worldwide trust our AI infrastructure.
                        </p>
                    </motion.div>

                    {/* Statistics Card - Middle Right - NO GLOW EFFECTS */}
                    <motion.div
                        variants={cardVariants}
                        whileHover={{
                            scale: 1.02,
                            transition: { duration: 0.3 }
                        }}
                        className="group relative overflow-hidden rounded-3xl bg-[#0b0b0f] border border-white/10 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.6)] transition-shadow duration-300"
                    >
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="mb-4"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                </svg>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={isInView ? { scale: 1 } : {}}
                            transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                        >
                            <h3 className="text-4xl font-bold text-white mb-2">98%</h3>
                            <p className="text-gray-300 text-sm font-medium leading-relaxed">
                                Innovation acceleration rate across enterprise deployments
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Portrait Card - Bottom Right (Elon Musk 1.png) - SMALLER SIZE */}
                    <motion.div
                        variants={cardVariants}
                        whileHover={{
                            scale: 1.02,
                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
                            transition: { duration: 0.3 }
                        }}
                        className="group relative overflow-hidden rounded-3xl bg-[#0b0b0f] border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.6)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.9)] transition-shadow duration-300 lg:col-span-2"
                    >
                        <div className="flex flex-col md:flex-row items-center gap-5 p-5">
                            {/* Portrait Image - SMALLER */}
                            <motion.div
                                className="relative flex-shrink-0"
                                style={{ y: y2 }}
                            >
                                <div className="relative w-36 aspect-[3/4] rounded-xl overflow-hidden shadow-lg ring-1 ring-white/10 bg-black">
                                    <img
                                        src="/images/elon/1.png"
                                        alt="Elon Musk"
                                        className="w-full h-full object-contain grayscale p-2"
                                    />
                                    {/* Gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                </div>
                                {/* Floating badge - SMALLER */}
                                <motion.div
                                    className="absolute -top-1.5 -right-1.5 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg"
                                    animate={{
                                        rotate: [0, 10, -10, 0],
                                        scale: [1, 1.1, 1]
                                    }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </motion.div>
                            </motion.div>

                            {/* Text Content - SMALLER TEXT */}
                            <div className="flex-1">
                                <motion.h4
                                    className="text-lg font-bold text-white mb-2"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: 1.3 }}
                                >
                                    Transforms ambitious vision and{" "}
                                    <span className="text-gray-300">
                                        redefines possibilities
                                    </span>{" "}
                                    through cutting-edge AI innovation.
                                </motion.h4>
                                <motion.p
                                    className="text-gray-400 text-sm"
                                    initial={{ opacity: 0 }}
                                    animate={isInView ? { opacity: 1 } : {}}
                                    transition={{ delay: 1.5 }}
                                >
                                    Pioneering the future with revolutionary technology and boundless innovation.
                                </motion.p>
                            </div>
                        </div>

                        {/* Hover glow */}
                        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-500" />
                    </motion.div>
                </motion.div>
            </div>

            {/* Parallax decorative lines */}
            <motion.div
                className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                style={{ opacity, scaleX: scrollYProgress }}
            />
            <motion.div
                className="absolute bottom-1/4 right-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                style={{ opacity, scaleX: scrollYProgress }}
            />
        </section>
    );
}
