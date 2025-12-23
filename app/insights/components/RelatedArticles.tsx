'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Article } from '@/types';
import { ArrowRight, Clock } from 'lucide-react';

interface RelatedArticlesProps {
    articles: Article[];
}

export function RelatedArticles({ articles }: RelatedArticlesProps) {
    if (articles.length === 0) return null;

    return (
        <section className="border-t border-gray-800 pt-16">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                Related Articles
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {articles.map((article, index) => (
                    <motion.div
                        key={article.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Link href={`/insights/${article.slug}`}>
                            <div className="h-full glass-panel rounded-xl p-6 border border-gray-800 hover:border-neon-cyan/50 transition-all duration-300 hover:-translate-y-1 group">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-neon-cyan/20 text-neon-cyan mb-4">
                                    {article.category}
                                </span>

                                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors line-clamp-2">
                                    {article.title}
                                </h3>

                                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{article.excerpt}</p>

                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-1.5 text-gray-500">
                                        <Clock className="w-4 h-4" />
                                        <span>{article.readTime} min</span>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-neon-cyan group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
