"use client";

import { motion } from "framer-motion";

const pricingPlans = [
    {
        name: "Starter",
        price: "$0",
        period: "/month",
        description: "Perfect for small teams",
        buttonText: "Get Started",
        features: [
            "3 AI Projects",
            "Basic AI Assistant",
            "Community Support",
        ],
        highlighted: false,
    },
    {
        name: "Professional",
        price: "$99",
        period: "/month",
        description: "Perfect for growing teams",
        buttonText: "Get Started",
        features: [
            "Unlimited Projects",
            "Advanced AI Models",
            "Priority Support",
            "API Access",
        ],
        highlighted: true,
    },
    {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "For large organizations",
        buttonText: "Contact Us",
        features: [
            "Unlimited Projects",
            "Custom AI Models",
            "Dedicated Support",
            "Custom Integrations",
            "SLA Guarantee",
        ],
        highlighted: false,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="relative w-full py-24 px-6">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                        Pricing plans
                    </h2>
                    <p className="mt-4 text-gray-400">
                        Choose the right plan for your needs.
                    </p>
                </motion.div>

                {/* Pricing Cards */}
                <div className="grid gap-6 md:grid-cols-3">
                    {pricingPlans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className={`group relative flex flex-col rounded-3xl border p-8 transition-all duration-300 ${plan.highlighted
                                    ? "bg-white/10 border-white/30 shadow-[0_8px_40px_rgba(255,255,255,0.1)]"
                                    : "bg-[#0b0b0f] border-white/10 hover:border-white/20"
                                }`}
                        >
                            {/* Plan Badge */}
                            <div className="mb-6">
                                <span
                                    className={`inline-block rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider ${plan.highlighted
                                            ? "bg-white text-black"
                                            : "bg-white/10 text-white border border-white/20"
                                        }`}
                                >
                                    {plan.name}
                                </span>
                            </div>

                            {/* Price */}
                            <div className="mb-4">
                                <span className="text-5xl font-bold text-white">
                                    {plan.price}
                                </span>
                                <span className="text-gray-400 text-lg">
                                    {plan.period}
                                </span>
                            </div>

                            {/* Description */}
                            <p className="text-gray-400 text-sm mb-6">
                                {plan.description}
                            </p>

                            {/* CTA Button */}
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full rounded-full py-3 font-medium transition-all duration-300 ${plan.highlighted
                                        ? "bg-white text-black hover:bg-gray-100"
                                        : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                                    }`}
                            >
                                {plan.buttonText}
                            </motion.button>

                            {/* Divider */}
                            <div className="my-8 h-px bg-white/10" />

                            {/* Features List */}
                            <ul className="space-y-4 flex-1">
                                {plan.features.map((feature, i) => (
                                    <li
                                        key={i}
                                        className="flex items-center gap-3 text-sm text-gray-300"
                                    >
                                        <svg
                                            className="w-5 h-5 text-white/60 flex-shrink-0"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
