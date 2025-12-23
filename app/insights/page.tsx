import { Suspense } from 'react';
import { getFilteredArticles, whitepapers, events } from '@/lib/mock-data';
import { CategoryFilter } from './components/CategoryFilter';
import { ArticleCard } from './components/ArticleCard';
import { WhitepaperGate } from './components/WhitepaperGate';
import { NewsletterStrip } from './components/NewsletterStrip';
import { WebinarTimeline } from './components/WebinarTimeline';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';

export default async function InsightsPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>;
}) {
    const params = await searchParams;
    const articles = getFilteredArticles(params.category);

    return (
        <div className="min-h-screen bg-obsidian">
            {/* Hero Section */}
            <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-gray-900 to-obsidian">
                {/* Animated Background */}
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-10 left-10 w-96 h-96 bg-neon-cyan/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-electric-purple/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                <div className="container mx-auto px-4 py-24 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-neon-cyan via-white to-electric-purple bg-clip-text text-transparent">
                            Intelligence Transmitted
                        </h1>
                        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                            Insights from the frontlines of enterprise AI automation. Technical deep-dives, industry analysis, and proven strategies.
                        </p>

                        {/* Category Filter */}
                        <Suspense fallback={<div className="h-12" />}>
                            <CategoryFilter currentCategory={params.category} />
                        </Suspense>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <div className="w-6 h-10 border-2 border-neon-cyan/50 rounded-full flex items-start justify-center p-2">
                        <div className="w-1 h-3 bg-neon-cyan rounded-full animate-bounce"></div>
                    </div>
                </div>
            </section>

            {/* Article Feed */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.map((article, index) => (
                            <ArticleCard key={article.id} article={article} index={index} />
                        ))}
                    </div>

                    {articles.length === 0 && (
                        <div className="text-center py-16">
                            <p className="text-gray-500 text-lg">No articles found in this category.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Whitepapers Section */}
            <section className="py-16 border-t border-white/10">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                            Premium Whitepapers
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            In-depth research, technical guides, and industry reports. Unlock with your work email.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {whitepapers.map((whitepaper, index) => (
                            <WhitepaperGate key={whitepaper.id} whitepaper={whitepaper} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Strip */}
            <NewsletterStrip />

            {/* Events Calendar */}
            <section className="py-16 border-t border-white/10">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                            Upcoming Events
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Join live demos, webinars, and roundtables with ADRACA experts and industry leaders.
                        </p>
                    </div>

                    <WebinarTimeline events={events} />
                </div>
            </section>
        </div>
    );
}
