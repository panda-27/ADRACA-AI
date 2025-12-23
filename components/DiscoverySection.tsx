"use client";

import { motion } from "framer-motion";
import { TrendingUp, Shield, Sparkles, AlertTriangle } from "lucide-react";

const discoveries = [
    {
        title: "Predictive Analytics",
        description: "Harness AI-powered forecasting to anticipate market trends, customer behavior, and operational bottlenecks before they happen.",
        icon: TrendingUp,
        gradient: "from-neon-cyan/20 to-electric-purple/20",
        bgColor: "bg-gradient-to-br from-neon-cyan/10 to-transparent",
    },
    {
        title: "Automated Compliance",
        description: "Stay ahead of regulatory requirements with real-time monitoring and automated reporting across all jurisdictions.",
        icon: Shield,
        gradient: "from-electric-purple/20 to-neon-cyan/20",
        bgColor: "bg-gradient-to-br from-electric-purple/10 to-transparent",
    },
    {
        title: "Generative Design",
        description: "Transform ideas into production-ready designs using AI that understands your constraints and optimizes for efficiency.",
        icon: Sparkles,
        gradient: "from-neon-cyan/20 via-electric-purple/20 to-neon-cyan/20",
        bgColor: "bg-gradient-to-br from-neon-cyan/10 via-electric-purple/5 to-transparent",
    },
    {
        title: "Risk Engines",
        description: "Identify, quantify, and mitigate risks in real-time with advanced modeling that adapts to your unique operational landscape.",
        icon: AlertTriangle,
        gradient: "from-electric-purple/20 to-neon-cyan/20",
        bgColor: "bg-gradient-to-br from-electric-purple/10 to-transparent",
    },
];

export function DiscoverySection() {
    return (
        <section className="py-24 px-4 bg-obsidian relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric-purple/5 to-transparent"></div>

            <div className="container mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                            Discovery
                        </span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Unlock the potential of AI-driven intelligence across your enterprise
                    </p>
                </motion.div>

                {/* Discovery Cards Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {discoveries.map((discovery, index) => (
                        <motion.div
                            key={discovery.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`group relative p-8 rounded-2xl border border-gray-800 ${discovery.bgColor} hover:border-neon-cyan/50 transition-all duration-300`}
                        >
                            {/* Gradient overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${discovery.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                            <div className="relative z-10">
                                {/* Icon */}
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-neon-cyan to-electric-purple p-[2px] mb-6">
                                    <div className="w-full h-full rounded-xl bg-obsidian flex items-center justify-center">
                                        <discovery.icon className="w-7 h-7 text-neon-cyan" />
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-neon-cyan transition-colors">
                                    {discovery.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {discovery.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
