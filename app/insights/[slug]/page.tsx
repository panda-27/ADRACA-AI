import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getRelatedArticles } from '@/lib/mock-data';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { KeyTakeaways } from '../components/KeyTakeaways';
import { RelatedArticles } from '../components/RelatedArticles';
import { ShareButtons } from '../components/ShareButtons';
import { Clock, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface ArticlePageProps {
    params: {
        slug: string;
    };
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
    const article = getArticleBySlug(params.slug);

    if (!article) {
        return {
            title: 'Article Not Found',
        };
    }

    return {
        title: article.title,
        description: article.excerpt,
        openGraph: {
            title: article.title,
            description: article.excerpt,
            images: [article.coverImage],
            type: 'article',
            publishedTime: article.publishedAt,
            authors: [article.author.name],
            tags: article.tags,
        },
        twitter: {
            card: 'summary_large_image',
            title: article.title,
            description: article.excerpt,
            images: [article.coverImage],
        },
    };
}

export default function ArticlePage({ params }: ArticlePageProps) {
    const article = getArticleBySlug(params.slug);

    if (!article) {
        notFound();
    }

    const relatedArticles = getRelatedArticles(params.slug, article.category);
    const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="min-h-screen bg-obsidian">
            {/* Back Button */}
            <div className="border-b border-white/10">
                <div className="container mx-auto px-4 py-6">
                    <Link
                        href="/insights"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Insights
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Content */}
                    <article className="lg:col-span-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-neon-cyan to-electric-purple text-white">
                                    {article.category}
                                </span>
                                {article.featured && (
                                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30">
                                        Featured
                                    </span>
                                )}
                            </div>

                            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                                {article.title}
                            </h1>

                            <p className="text-xl text-gray-400 mb-8">{article.excerpt}</p>

                            {/* Metadata Bar */}
                            <div className="flex items-center justify-between py-6 border-y border-gray-800">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-cyan to-electric-purple flex items-center justify-center text-sm font-bold text-white">
                                        {article.author.name.split(' ').map((n) => n[0]).join('')}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-white">{article.author.name}</p>
                                        <p className="text-sm text-gray-500">{article.author.role}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 text-sm text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        <span>{formattedDate}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4" />
                                        <span>{article.readTime} min read</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Article Content */}
                        <MarkdownRenderer content={article.content} />

                        {/* Tags */}
                        <div className="mt-12 pt-8 border-t border-gray-800">
                            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                                Tags
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {article.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-4 py-2 rounded-lg bg-white/5 text-gray-400 text-sm hover:bg-white/10 transition-colors"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Share Buttons */}
                        <ShareButtons title={article.title} />

                        {/* Author Bio */}
                        <div className="mt-12 glass-panel rounded-2xl p-8 border border-gray-800">
                            <div className="flex items-start gap-6">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-cyan to-electric-purple flex items-center justify-center text-2xl font-bold text-white flex-shrink-0">
                                    {article.author.name.split(' ').map((n) => n[0]).join('')}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{article.author.name}</h3>
                                    <p className="text-neon-cyan text-sm mb-3">{article.author.role}</p>
                                    <p className="text-gray-400">{article.author.bio}</p>
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* Sidebar */}
                    <aside className="lg:col-span-4">
                        <div className="sticky top-24 space-y-8">
                            {/* Key Takeaways */}
                            <KeyTakeaways takeaways={article.keyTakeaways} />
                        </div>
                    </aside>
                </div>

                {/* Related Articles */}
                {relatedArticles.length > 0 && (
                    <div className="mt-16">
                        <RelatedArticles articles={relatedArticles} />
                    </div>
                )}
            </div>
        </div>
    );
}
