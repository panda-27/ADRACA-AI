"use client";

import { useParams, useRouter } from "next/navigation";
import {
    Heart, ShoppingCart, Factory, Truck, DollarSign, Radio,
    Package, GraduationCap, Film, Zap, Building2, Shield,
    Plane, Brain, Scale, ArrowLeft, Sparkles
} from "lucide-react";

const solutionCategories = [
    { slug: "healthcare", label: "Healthcare & Life Sciences", icon: Heart, color: "from-red-500 to-pink-500", bgColor: "from-red-500/10 to-pink-500/10", iconColor: "text-red-400" },
    { slug: "retail", label: "Retail & E-commerce", icon: ShoppingCart, color: "from-blue-500 to-cyan-500", bgColor: "from-blue-500/10 to-cyan-500/10", iconColor: "text-blue-400" },
    { slug: "manufacturing", label: "Manufacturing", icon: Factory, color: "from-orange-500 to-amber-500", bgColor: "from-orange-500/10 to-amber-500/10", iconColor: "text-orange-400" },
    { slug: "supply-chain", label: "Supply Chain & Logistics", icon: Truck, color: "from-green-500 to-emerald-500", bgColor: "from-green-500/10 to-emerald-500/10", iconColor: "text-green-400" },
    { slug: "financial", label: "Financial Services", icon: DollarSign, color: "from-yellow-500 to-amber-500", bgColor: "from-yellow-500/10 to-amber-500/10", iconColor: "text-yellow-400" },
    { slug: "telecom", label: "Telecom", icon: Radio, color: "from-purple-500 to-violet-500", bgColor: "from-purple-500/10 to-violet-500/10", iconColor: "text-purple-400" },
    { slug: "consumer-goods", label: "Consumer Goods", icon: Package, color: "from-pink-500 to-rose-500", bgColor: "from-pink-500/10 to-rose-500/10", iconColor: "text-pink-400" },
    { slug: "education", label: "Education", icon: GraduationCap, color: "from-indigo-500 to-blue-500", bgColor: "from-indigo-500/10 to-blue-500/10", iconColor: "text-indigo-400" },
    { slug: "media", label: "Media & Entertainment", icon: Film, color: "from-fuchsia-500 to-purple-500", bgColor: "from-fuchsia-500/10 to-purple-500/10", iconColor: "text-fuchsia-400" },
    { slug: "energy", label: "Energy & Utilities", icon: Zap, color: "from-yellow-500 to-orange-500", bgColor: "from-yellow-500/10 to-orange-500/10", iconColor: "text-yellow-400" },
    { slug: "real-estate", label: "Real Estate & Construction", icon: Building2, color: "from-slate-500 to-gray-500", bgColor: "from-slate-500/10 to-gray-500/10", iconColor: "text-slate-400" },
    { slug: "government", label: "Government & Defense", icon: Shield, color: "from-blue-600 to-indigo-600", bgColor: "from-blue-600/10 to-indigo-600/10", iconColor: "text-blue-500" },
    { slug: "transportation", label: "Transportation", icon: Plane, color: "from-sky-500 to-cyan-500", bgColor: "from-sky-500/10 to-cyan-500/10", iconColor: "text-sky-400" },
    { slug: "responsible-ai", label: "Responsible AI", icon: Brain, color: "from-neon-cyan to-electric-purple", bgColor: "from-neon-cyan/10 to-electric-purple/10", iconColor: "text-neon-cyan" },
    { slug: "legal", label: "Legal", icon: Scale, color: "from-amber-600 to-orange-600", bgColor: "from-amber-600/10 to-orange-600/10", iconColor: "text-amber-500" },
];

export default function SolutionPage() {
    const params = useParams();
    const router = useRouter();
    const category = params.category as string;

    const solution = solutionCategories.find(s => s.slug === category);

    if (!solution) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex items-center justify-center p-4">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Solution Not Found</h1>
                    <button
                        onClick={() => router.push('/')}
                        className="px-6 py-3 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan/50 text-neon-cyan hover:from-neon-cyan/30 hover:to-electric-purple/30 transition-all"
                    >
                        Return Home
                    </button>
                </div>
            </div>
        );
    }

    const Icon = solution.icon;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black relative overflow-hidden">
            {/* Animated Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute top-20 -left-40 w-96 h-96 bg-gradient-to-r ${solution.color} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob`}></div>
                <div className={`absolute top-40 -right-40 w-96 h-96 bg-gradient-to-r ${solution.color} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000`}></div>
                <div className={`absolute -bottom-40 left-1/2 w-96 h-96 bg-gradient-to-r ${solution.color} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000`}></div>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 py-20">
                {/* Breadcrumb */}
                <button
                    onClick={() => router.push('/')}
                    className="flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors mb-8 group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm">Back to Home</span>
                </button>

                {/* Main Content Card */}
                <div className="max-w-4xl mx-auto">
                    <div className="glass-panel border border-white/10 rounded-3xl p-8 md:p-12">
                        {/* Icon and Title */}
                        <div className="flex flex-col items-center text-center mb-8">
                            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${solution.bgColor} backdrop-blur-xl border border-white/10 flex items-center justify-center mb-6 relative group`}>
                                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${solution.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity`}></div>
                                <Icon className={`w-10 h-10 ${solution.iconColor} relative z-10`} />
                            </div>

                            <h1 className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${solution.color} bg-clip-text text-transparent mb-4`}>
                                {solution.label}
                            </h1>

                            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-8"></div>
                        </div>

                        {/* Add Use Cases Message */}
                        <div className="relative">
                            {/* Glassmorphism Card */}
                            <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${solution.bgColor} backdrop-blur-xl border border-white/10 p-8 group`}>
                                {/* Animated Border Glow */}
                                <div className={`absolute inset-0 bg-gradient-to-r ${solution.color} opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500`}></div>

                                {/* Content */}
                                <div className="relative z-10 text-center">
                                    <div className="flex justify-center mb-4">
                                        <Sparkles className={`w-12 h-12 ${solution.iconColor} animate-pulse`} />
                                    </div>

                                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                                        Add Use Cases
                                    </h2>

                                    <p className="text-gray-400 text-sm md:text-base mb-6 max-w-md mx-auto">
                                        This section is ready for you to add industry-specific use cases and solutions.
                                    </p>

                                    {/* Decorative Elements */}
                                    <div className="flex items-center justify-center gap-2 mb-6">
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${solution.color} animate-pulse`}></div>
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${solution.color} animate-pulse animation-delay-200`}></div>
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${solution.color} animate-pulse animation-delay-400`}></div>
                                    </div>

                                    {/* CTA Button */}
                                    <button
                                        className={`relative px-8 py-3 rounded-xl bg-gradient-to-r ${solution.bgColor} border border-white/20 text-white font-semibold hover:border-white/40 transition-all group/btn overflow-hidden`}
                                    >
                                        <span className={`absolute inset-0 bg-gradient-to-r ${solution.color} opacity-0 group-hover/btn:opacity-20 transition-opacity`}></span>
                                        <span className="relative flex items-center gap-2">
                                            <Sparkles className="w-4 h-4" />
                                            Coming Soon
                                        </span>
                                    </button>
                                </div>

                                {/* Background Pattern */}
                                <div className="absolute inset-0 opacity-5">
                                    <div className="absolute inset-0" style={{
                                        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                                        backgroundSize: '40px 40px'
                                    }}></div>
                                </div>
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="mt-8 text-center">
                            <p className="text-sm text-gray-500">
                                Explore other industry solutions or return to discover more about ADRACA
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
