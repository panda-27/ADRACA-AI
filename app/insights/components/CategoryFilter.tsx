'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { ArticleCategory } from '@/types';
import { useState, useTransition } from 'react';
import { Loader2, Sparkles } from 'lucide-react';

const categories: Array<{ label: string; value: string; icon: string; gradient: string }> = [
    { label: 'All Insights', value: 'all', icon: '📚', gradient: 'from-gray-600 to-gray-800' },
    { label: 'AI & Automation', value: 'AI & Automation', icon: '🤖', gradient: 'from-neon-cyan to-blue-500' },
    { label: 'Enterprise Integration', value: 'Enterprise Integration', icon: '🔗', gradient: 'from-purple-500 to-pink-500' },
    { label: 'ROI & Analytics', value: 'ROI & Analytics', icon: '📊', gradient: 'from-green-500 to-emerald-500' },
    { label: 'Industry Spotlights', value: 'Industry Spotlights', icon: '🏭', gradient: 'from-orange-500 to-red-500' },
    { label: 'Technical Guides', value: 'Technical Guides', icon: '⚙️', gradient: 'from-indigo-500 to-violet-500' },
];

export function CategoryFilter({ currentCategory, basePath = '/insights' }: { currentCategory?: string; basePath?: string }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();
    const [clickedCategory, setClickedCategory] = useState<string | null>(null);

    const handleCategoryChange = (category: string) => {
        setClickedCategory(category);

        startTransition(() => {
            const params = new URLSearchParams(searchParams?.toString());

            if (category === 'all') {
                params.delete('category');
            } else {
                params.set('category', category);
            }

            const newUrl = `${basePath}?${params.toString()}`;

            // Use router.push with scroll: false for smoother transition
            router.push(newUrl, { scroll: false });
        });
    };

    const activeCategory = currentCategory || 'all';

    return (
        <div className="w-full max-w-6xl mx-auto">
            {/* Glass Panel Container */}
            <div className="glass-panel border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan/20 to-electric-purple/20 flex items-center justify-center border border-neon-cyan/30">
                            <Sparkles className="w-5 h-5 text-neon-cyan" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-white">Filter by Category</h3>
                            <p className="text-sm text-gray-400">Explore articles by topic</p>
                        </div>
                    </div>
                    {activeCategory !== 'all' && (
                        <button
                            onClick={() => handleCategoryChange('all')}
                            className="text-sm text-neon-cyan hover:text-white transition-colors"
                        >
                            Clear Filter
                        </button>
                    )}
                </div>

                {/* Category Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                    {categories.map((category, index) => {
                        const isActive = activeCategory === category.value;
                        const isLoading = isPending && clickedCategory === category.value;

                        return (
                            <button
                                key={category.value}
                                onClick={() => handleCategoryChange(category.value)}
                                disabled={isPending}
                                className={`group relative overflow-hidden rounded-xl p-4 transition-all duration-300 ${isActive
                                    ? 'bg-gradient-to-br from-white/10 to-white/5 border-2 border-neon-cyan shadow-lg shadow-neon-cyan/20 scale-105'
                                    : 'bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 hover:scale-105'
                                    } ${isPending && !isLoading ? 'opacity-50' : ''}`}
                                style={{
                                    animationDelay: `${index * 50}ms`
                                }}
                            >
                                {/* Gradient Background Effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 ${isActive ? 'opacity-20' : 'group-hover:opacity-10'} transition-opacity duration-300`}></div>

                                {/* Animated Border Glow */}
                                {isActive && (
                                    <div className="absolute inset-0 rounded-xl">
                                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-cyan via-electric-purple to-neon-cyan opacity-50 blur-sm animate-pulse"></div>
                                    </div>
                                )}

                                {/* Content */}
                                <div className="relative z-10 flex flex-col items-center gap-2">
                                    <span className="text-3xl">{category.icon}</span>
                                    <span className={`text-xs font-medium text-center leading-tight ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'
                                        } transition-colors`}>
                                        {category.label.replace(' & ', '\n& ')}
                                    </span>

                                    {/* Loading Spinner */}
                                    {isLoading && (
                                        <div className="absolute top-1 right-1">
                                            <Loader2 className="w-3 h-3 text-neon-cyan animate-spin" />
                                        </div>
                                    )}

                                    {/* Active Indicator */}
                                    {isActive && (
                                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full bg-neon-cyan animate-pulse"></div>
                                    )}
                                </div>

                                {/* Hover Shine Effect */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 via-transparent to-transparent"></div>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Active Category Display */}
                {activeCategory !== 'all' && (
                    <div className="mt-6 pt-6 border-t border-white/10">
                        <div className="flex items-center justify-center gap-2 text-sm">
                            <span className="text-gray-400">Showing</span>
                            <span className={`px-3 py-1 rounded-lg bg-gradient-to-r ${categories.find(c => c.value === activeCategory)?.gradient} text-white font-semibold`}>
                                {activeCategory}
                            </span>
                            <span className="text-gray-400">articles</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

