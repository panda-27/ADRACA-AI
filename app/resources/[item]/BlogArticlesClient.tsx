'use client';

import { useState } from 'react';
import { FileText, ArrowLeft, Layers, Sparkles, Network, TrendingUp, Factory, Code2 } from 'lucide-react';
import { articles } from '@/lib/mock-data';
import { ArticleCard } from '@/app/insights/components/ArticleCard';
import Link from 'next/link';

const categories = [
    { label: 'All Insights', value: 'all', Icon: Layers, gradient: 'from-gray-600 to-gray-800' },
    { label: 'AI & Automation', value: 'AI & Automation', Icon: Sparkles, gradient: 'from-neon-cyan to-blue-500' },
    { label: 'Enterprise Integration', value: 'Enterprise Integration', Icon: Network, gradient: 'from-purple-500 to-pink-500' },
    { label: 'ROI & Analytics', value: 'ROI & Analytics', Icon: TrendingUp, gradient: 'from-green-500 to-emerald-500' },
    { label: 'Industry Spotlights', value: 'Industry Spotlights', Icon: Factory, gradient: 'from-orange-500 to-red-500' },
    { label: 'Technical Guides', value: 'Technical Guides', Icon: Code2, gradient: 'from-indigo-500 to-violet-500' },
];

export function BlogArticlesClient() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [isTransitioning, setIsTransitioning] = useState(false);

    const handleCategoryChange = (category: string) => {
        setIsTransitioning(true);
        setTimeout(() => {
            setActiveCategory(category);
            setIsTransitioning(false);
        }, 150); // Brief transition for smooth feeling
    };

    const filteredArticles = activeCategory === 'all'
        ? articles
        : articles.filter(article => article.category === activeCategory);

    return (
        <>
            {/* Category Filter - Client Side */}
            <div className="w-full max-w-6xl mx-auto mb-8">
                <div className="glass-panel border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan/20 to-electric-purple/20 flex items-center justify-center border border-neon-cyan/30">
                                <FileText className="w-5 h-5 text-neon-cyan" />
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

                            return (
                                <button
                                    key={category.value}
                                    onClick={() => handleCategoryChange(category.value)}
                                    className={`group relative overflow-hidden rounded-xl p-4 transition-all duration-300 ${isActive
                                        ? 'bg-gradient-to-br from-white/10 to-white/5 border-2 border-neon-cyan shadow-lg shadow-neon-cyan/20 scale-105'
                                        : 'bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 hover:scale-105'
                                        }`}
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
                                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center ${isActive ? 'shadow-lg shadow-neon-cyan/30' : ''
                                            } transition-all`}>
                                            <category.Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-white/80'
                                                } transition-colors`} />
                                        </div>
                                        <span className={`text-xs font-medium text-center leading-tight ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'
                                            } transition-colors`}>
                                            {category.label.replace(' & ', '\n& ')}
                                        </span>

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

            {/* Articles Grid with Smooth Transition */}
            <section className="py-8">
                <div className="container mx-auto px-4">
                    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-opacity duration-150 ${isTransitioning ? 'opacity-50' : 'opacity-100'
                        }`}>
                        {filteredArticles.map((article, index) => (
                            <ArticleCard key={article.id} article={article} index={index} />
                        ))}
                    </div>

                    {filteredArticles.length === 0 && (
                        <div className="text-center py-16">
                            <p className="text-gray-500 text-lg">No articles found in this category.</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
