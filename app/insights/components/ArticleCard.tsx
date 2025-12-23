'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Article } from '@/types';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

interface ArticleCardProps {
    article: Article;
    index: number;
}

const categoryColors: Record<string, string> = {
    'AI & Automation': 'from-neon-cyan to-blue-400',
    'Enterprise Integration': 'from-electric-purple to-pink-500',
    'ROI & Analytics': 'from-green-400 to-emerald-500',
    'Industry Spotlights': 'from-orange-400 to-red-500',
    'Technical Guides': 'from-cyan-400 to-blue-600',
};

export function ArticleCard({ article, index }: ArticleCardProps) {
    const formattedDate = format(new Date(article.publishedAt), 'MMM dd, yyyy');
    const colorGradient = categoryColors[article.category] || 'from-neon-cyan to-electric-purple';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group"
        >
            <Link href={`/insights/${article.slug}`}>
                <div className="h-full glass-panel rounded-2xl p-6 border border-gray-800 hover:border-neon-cyan/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-neon-cyan/10">
                    {/* Category Badge */}
                    <div className="flex items-center justify-between mb-4">
                        <span
                            className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r ${colorGradient} text-white`}
                        >
                            {article.category}
                        </span>
                        {article.featured && (
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30">
                                Featured
                            </span>
                        )}
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors">
                        {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-400 mb-6 line-clamp-3">{article.excerpt}</p>

                    {/* Metadata */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                        <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            <span>{formattedDate}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            <span>{article.readTime} min read</span>
                        </div>
                    </div>

                    {/* Author */}
                    <div className="flex items-center justify-between pt-6 border-t border-gray-800">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan to-electric-purple flex items-center justify-center text-sm font-bold text-white">
                                {article.author.name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-white">{article.author.name}</p>
                                <p className="text-xs text-gray-500">{article.author.role}</p>
                            </div>
                        </div>

                        {/* Read More Arrow */}
                        <ArrowRight className="w-5 h-5 text-neon-cyan group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
