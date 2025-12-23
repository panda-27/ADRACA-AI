import { Loader2 } from 'lucide-react';

export default function Loading() {
    return (
        <div className="min-h-screen bg-obsidian">
            {/* Hero Section Skeleton */}
            <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-gray-900 to-obsidian">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-10 left-10 w-96 h-96 bg-neon-cyan/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-electric-purple/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                <div className="container mx-auto px-4 py-20 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        {/* Icon Skeleton */}
                        <div className="w-20 h-20 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center mb-6 mx-auto animate-pulse">
                            <div className="w-10 h-10 bg-white/10 rounded-lg"></div>
                        </div>

                        {/* Title Skeleton */}
                        <div className="h-16 bg-white/5 rounded-xl mb-6 max-w-2xl mx-auto animate-pulse"></div>

                        {/* Description Skeleton */}
                        <div className="h-8 bg-white/5 rounded-lg mb-8 max-w-xl mx-auto animate-pulse"></div>

                        {/* Category Filter Skeleton */}
                        <div className="w-full max-w-6xl mx-auto">
                            <div className="glass-panel border border-white/10 rounded-2xl p-6 backdrop-blur-xl animate-pulse">
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                                    {[...Array(6)].map((_, i) => (
                                        <div key={i} className="h-28 bg-white/5 rounded-xl"></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Articles Grid Skeleton */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    {/* Loading Indicator */}
                    <div className="flex items-center justify-center mb-12">
                        <div className="flex items-center gap-3 text-neon-cyan">
                            <Loader2 className="w-6 h-6 animate-spin" />
                            <span className="text-lg font-medium">Loading articles...</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="glass-panel border border-white/10 rounded-2xl p-6 animate-pulse">
                                <div className="h-48 bg-white/5 rounded-xl mb-4"></div>
                                <div className="h-6 bg-white/5 rounded-lg mb-3"></div>
                                <div className="h-4 bg-white/5 rounded-lg mb-2"></div>
                                <div className="h-4 bg-white/5 rounded-lg w-2/3"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
