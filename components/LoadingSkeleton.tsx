"use client";

import { motion } from "framer-motion";

export function LoadingSkeleton({ variant = "default" }: { variant?: "default" | "globe" | "calculator" }) {
    if (variant === "globe") {
        return (
            <section className="py-24 px-4 bg-gradient-to-b from-obsidian via-gray-950 to-obsidian relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-electric-purple/5 via-transparent to-neon-cyan/5"></div>

                <div className="container mx-auto relative z-10">
                    {/* Header skeleton */}
                    <div className="text-center mb-16">
                        <div className="h-16 w-96 mx-auto bg-gradient-to-r from-gray-800 to-gray-700 rounded-lg animate-pulse mb-4"></div>
                        <div className="h-6 w-128 mx-auto bg-gray-800 rounded animate-pulse"></div>
                    </div>

                    {/* Globe skeleton */}
                    <div className="max-w-6xl mx-auto">
                        <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-3xl border border-gray-800 p-8">
                            <div className="h-[600px] rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center relative overflow-hidden">
                                {/* Animated shimmer effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-cyan/10 to-transparent animate-shimmer"></div>

                                {/* Center circle for globe */}
                                <div className="w-96 h-96 rounded-full bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-4 border-gray-700 flex items-center justify-center">
                                    <div className="text-neon-cyan text-lg font-semibold animate-pulse">Loading Globe...</div>
                                </div>
                            </div>

                            {/* City legend skeleton */}
                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="h-14 w-32 bg-gray-800 rounded-xl animate-pulse"></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <style jsx>{`
                    @keyframes shimmer {
                        0% { transform: translateX(-100%); }
                        100% { transform: translateX(100%); }
                    }
                    .animate-shimmer {
                        animation: shimmer 2s infinite;
                    }
                `}</style>
            </section>
        );
    }

    if (variant === "calculator") {
        return (
            <section className="py-24 px-4 bg-gradient-to-b from-obsidian to-obsidian/95 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-electric-purple/5"></div>

                <div className="container mx-auto relative z-10">
                    {/* Header skeleton */}
                    <div className="text-center mb-16">
                        <div className="h-16 w-96 mx-auto bg-gradient-to-r from-gray-800 to-gray-700 rounded-lg animate-pulse mb-4"></div>
                        <div className="h-6 w-128 mx-auto bg-gray-800 rounded animate-pulse"></div>
                    </div>

                    {/* Calculator skeleton */}
                    <div className="max-w-6xl mx-auto">
                        <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-3xl border border-gray-800 p-8">
                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Left side - controls */}
                                <div className="space-y-8">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="space-y-3">
                                            <div className="h-5 w-40 bg-gray-800 rounded animate-pulse"></div>
                                            <div className="h-12 bg-gray-800/50 rounded-lg animate-pulse"></div>
                                        </div>
                                    ))}
                                </div>

                                {/* Right side - chart */}
                                <div className="h-80 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl flex items-center justify-center relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-cyan/10 to-transparent animate-shimmer"></div>
                                    <div className="text-neon-cyan text-lg font-semibold animate-pulse">Loading Chart...</div>
                                </div>
                            </div>

                            {/* Stats skeleton */}
                            <div className="grid grid-cols-3 gap-4 mt-8">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="h-24 bg-gray-800/50 rounded-xl animate-pulse"></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <style jsx>{`
                    @keyframes shimmer {
                        0% { transform: translateX(-100%); }
                        100% { transform: translateX(100%); }
                    }
                    .animate-shimmer {
                        animation: shimmer 2s infinite;
                    }
                `}</style>
            </section>
        );
    }

    // Default skeleton
    return (
        <div className="py-24 px-4">
            <div className="container mx-auto">
                <div className="h-96 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl flex items-center justify-center animate-pulse">
                    <div className="text-neon-cyan text-lg font-semibold">Loading...</div>
                </div>
            </div>
        </div>
    );
}
