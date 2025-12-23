import { Suspense } from 'react';
import { FileText, Video, Calendar, MessageSquare, Users, BookOpen, ArrowLeft, Sparkles } from "lucide-react";
import { getFilteredArticles, whitepapers, events } from "@/lib/mock-data";
import { ArticleCard } from "@/app/insights/components/ArticleCard";
import { WhitepaperGate } from "@/app/insights/components/WhitepaperGate";
import { WebinarTimeline } from "@/app/insights/components/WebinarTimeline";
import { CategoryFilter } from "@/app/insights/components/CategoryFilter";
import { BlogArticlesClient } from "./BlogArticlesClient";
import Link from "next/link";

const resourceItems = [
    {
        slug: "blog",
        label: "Blog & Articles",
        icon: FileText,
        color: "from-blue-500 to-cyan-500",
        bgColor: "from-blue-500/10 to-cyan-500/10",
        iconColor: "text-blue-400",
        tagline: "Latest insights and updates",
        description: "Explore our collection of articles covering AI automation, enterprise integration, industry insights, and technical guides.",
        hasContent: true,
        contentType: "articles"
    },
    {
        slug: "case-studies",
        label: "Case Studies",
        icon: Users,
        color: "from-green-500 to-emerald-500",
        bgColor: "from-green-500/10 to-emerald-500/10",
        iconColor: "text-green-400",
        tagline: "Real-world success stories",
        description: "Discover how leading enterprises are transforming their operations with ADRACA's AI-powered automation platform.",
        hasContent: false,
        contentType: "placeholder"
    },
    {
        slug: "whitepapers",
        label: "Whitepapers",
        icon: BookOpen,
        color: "from-purple-500 to-violet-500",
        bgColor: "from-purple-500/10 to-violet-500/10",
        iconColor: "text-purple-400",
        tagline: "In-depth research and analysis",
        description: "Access comprehensive technical guides, industry reports, and research papers on enterprise AI automation.",
        hasContent: true,
        contentType: "whitepapers"
    },
    {
        slug: "videos",
        label: "Video Library",
        icon: Video,
        color: "from-red-500 to-pink-500",
        bgColor: "from-red-500/10 to-pink-500/10",
        iconColor: "text-red-400",
        tagline: "Tutorials and product demos",
        description: "Watch step-by-step tutorials, product demonstrations, and expert talks on AI automation and integration.",
        hasContent: false,
        contentType: "placeholder"
    },
    {
        slug: "events",
        label: "Webinars & Events",
        icon: Calendar,
        color: "from-orange-500 to-amber-500",
        bgColor: "from-orange-500/10 to-amber-500/10",
        iconColor: "text-orange-400",
        tagline: "Live sessions and workshops",
        description: "Join live webinars, demos, and roundtables with ADRACA experts and industry leaders.",
        hasContent: true,
        contentType: "events"
    },
    {
        slug: "community",
        label: "Community",
        icon: MessageSquare,
        color: "from-neon-cyan to-electric-purple",
        bgColor: "from-neon-cyan/10 to-electric-purple/10",
        iconColor: "text-neon-cyan",
        tagline: "Connect with developers and experts",
        description: "Join our thriving community of developers, engineers, and AI enthusiasts building the future of enterprise automation.",
        hasContent: false,
        contentType: "placeholder"
    },
];

export default async function ResourcePage({
    params,
    searchParams,
}: {
    params: Promise<{ item: string }>;
    searchParams: Promise<{ category?: string }>;
}) {
    const { item: itemSlug } = await params;
    const { category } = await searchParams;
    const resourceItem = resourceItems.find(item => item.slug === itemSlug);

    if (!resourceItem) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex items-center justify-center p-4">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Page Not Found</h1>
                    <Link
                        href="/"
                        className="px-6 py-3 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan/50 text-neon-cyan hover:from-neon-cyan/30 hover:to-electric-purple/30 transition-all inline-block"
                    >
                        Return Home
                    </Link>
                </div>
            </div>
        );
    }

    const Icon = resourceItem.icon;

    // Render content based on type
    if (resourceItem.hasContent && resourceItem.contentType === "articles") {
        return (
            <div className="min-h-screen bg-obsidian">
                {/* Hero Section */}
                <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-gray-900 to-obsidian">
                    {/* Animated Background */}
                    <div className="absolute inset-0 opacity-30">
                        <div className={`absolute top-10 left-10 w-96 h-96 bg-gradient-to-r ${resourceItem.color} opacity-20 rounded-full blur-3xl animate-pulse`}></div>
                        <div className={`absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r ${resourceItem.color} opacity-20 rounded-full blur-3xl animate-pulse delay-1000`}></div>
                    </div>

                    <div className="container mx-auto px-4 py-20 relative z-10">
                        {/* Breadcrumb */}
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors mb-8 group inline-flex"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            <span className="text-sm">Back to Home</span>
                        </Link>

                        <div className="max-w-4xl mx-auto text-center">
                            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${resourceItem.bgColor} backdrop-blur-xl border border-white/10 flex items-center justify-center mb-6 mx-auto`}>
                                <Icon className={`w-10 h-10 ${resourceItem.iconColor}`} />
                            </div>

                            <h1 className={`text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r ${resourceItem.color} bg-clip-text text-transparent`}>
                                {resourceItem.label}
                            </h1>
                            <p className="text-xl text-gray-400 mb-8">
                                {resourceItem.description}
                            </p>
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                        <div className="w-6 h-10 border-2 border-neon-cyan/50 rounded-full flex items-start justify-center p-2">
                            <div className="w-1 h-3 bg-neon-cyan rounded-full animate-bounce"></div>
                        </div>
                    </div>
                </section>

                {/* Client-Side Filter & Articles - Instant, No Refresh! */}
                <div className="py-8">
                    <BlogArticlesClient />
                </div>
            </div>
        );
    }

    if (resourceItem.hasContent && resourceItem.contentType === "whitepapers") {
        return (
            <div className="min-h-screen bg-obsidian">
                {/* Hero Section */}
                <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-gray-900 to-obsidian">
                    <div className="absolute inset-0 opacity-30">
                        <div className={`absolute top-10 left-10 w-96 h-96 bg-gradient-to-r ${resourceItem.color} opacity-20 rounded-full blur-3xl animate-pulse`}></div>
                        <div className={`absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r ${resourceItem.color} opacity-20 rounded-full blur-3xl animate-pulse delay-1000`}></div>
                    </div>

                    <div className="container mx-auto px-4 py-20 relative z-10">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors mb-8 group inline-flex"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            <span className="text-sm">Back to Home</span>
                        </Link>

                        <div className="max-w-4xl mx-auto text-center">
                            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${resourceItem.bgColor} backdrop-blur-xl border border-white/10 flex items-center justify-center mb-6 mx-auto`}>
                                <Icon className={`w-10 h-10 ${resourceItem.iconColor}`} />
                            </div>

                            <h1 className={`text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r ${resourceItem.color} bg-clip-text text-transparent`}>
                                Premium Whitepapers
                            </h1>
                            <p className="text-xl text-gray-400 mb-8">
                                {resourceItem.description}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Whitepapers Grid */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            {whitepapers.map((whitepaper, index) => (
                                <WhitepaperGate key={whitepaper.id} whitepaper={whitepaper} index={index} />
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        );
    }

    if (resourceItem.hasContent && resourceItem.contentType === "events") {
        return (
            <div className="min-h-screen bg-obsidian">
                {/* Hero Section */}
                <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-gray-900 to-obsidian">
                    <div className="absolute inset-0 opacity-30">
                        <div className={`absolute top-10 left-10 w-96 h-96 bg-gradient-to-r ${resourceItem.color} opacity-20 rounded-full blur-3xl animate-pulse`}></div>
                        <div className={`absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r ${resourceItem.color} opacity-20 rounded-full blur-3xl animate-pulse delay-1000`}></div>
                    </div>

                    <div className="container mx-auto px-4 py-20 relative z-10">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors mb-8 group inline-flex"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            <span className="text-sm">Back to Home</span>
                        </Link>

                        <div className="max-w-4xl mx-auto text-center">
                            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${resourceItem.bgColor} backdrop-blur-xl border border-white/10 flex items-center justify-center mb-6 mx-auto`}>
                                <Icon className={`w-10 h-10 ${resourceItem.iconColor}`} />
                            </div>

                            <h1 className={`text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r ${resourceItem.color} bg-clip-text text-transparent`}>
                                Upcoming Events
                            </h1>
                            <p className="text-xl text-gray-400 mb-8">
                                {resourceItem.description}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Events Timeline */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <WebinarTimeline events={events} />
                    </div>
                </section>
            </div>
        );
    }

    // Placeholder for Case Studies, Video Library, and Community
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black relative overflow-hidden">
            {/* Animated Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute top-20 -left-40 w-96 h-96 bg-gradient-to-r ${resourceItem.color} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob`}></div>
                <div className={`absolute top-40 -right-40 w-96 h-96 bg-gradient-to-r ${resourceItem.color} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000`}></div>
                <div className={`absolute -bottom-40 left-1/2 w-96 h-96 bg-gradient-to-r ${resourceItem.color} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000`}></div>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 py-20">
                {/* Breadcrumb */}
                <Link
                    href="/"
                    className="flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors mb-8 group inline-flex"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm">Back to Home</span>
                </Link>

                {/* Main Content Card */}
                <div className="max-w-4xl mx-auto">
                    <div className="glass-panel border border-white/10 rounded-3xl p-8 md:p-12">
                        {/* Icon and Title */}
                        <div className="flex flex-col items-center text-center mb-8">
                            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${resourceItem.bgColor} backdrop-blur-xl border border-white/10 flex items-center justify-center mb-6 relative group`}>
                                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${resourceItem.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity`}></div>
                                <Icon className={`w-10 h-10 ${resourceItem.iconColor} relative z-10`} />
                            </div>

                            <h1 className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${resourceItem.color} bg-clip-text text-transparent mb-4`}>
                                {resourceItem.label}
                            </h1>

                            <p className="text-xl md:text-2xl text-gray-400 mb-2">
                                {resourceItem.tagline}
                            </p>

                            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-8"></div>
                        </div>

                        {/* Description Card */}
                        <div className="relative">
                            <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${resourceItem.bgColor} backdrop-blur-xl border border-white/10 p-8 group`}>
                                <div className={`absolute inset-0 bg-gradient-to-r ${resourceItem.color} opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500`}></div>

                                <div className="relative z-10 text-center">
                                    <div className="flex justify-center mb-4">
                                        <Sparkles className={`w-12 h-12 ${resourceItem.iconColor} animate-pulse`} />
                                    </div>

                                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                                        Coming Soon
                                    </h2>

                                    <p className="text-gray-300 text-base md:text-lg mb-6 max-w-2xl mx-auto leading-relaxed">
                                        {resourceItem.description}
                                    </p>

                                    <p className="text-gray-400 text-sm">
                                        We're working hard to bring you this resource. Stay tuned for updates!
                                    </p>

                                    {/* Decorative Elements */}
                                    <div className="flex items-center justify-center gap-2 mt-6">
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${resourceItem.color} animate-pulse`}></div>
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${resourceItem.color} animate-pulse animation-delay-200`}></div>
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${resourceItem.color} animate-pulse animation-delay-400`}></div>
                                    </div>

                                    {/* CTA Button */}
                                    <Link
                                        href="/insights"
                                        className={`mt-8 relative px-8 py-3 rounded-xl bg-gradient-to-r ${resourceItem.bgColor} border border-white/20 text-white font-semibold hover:border-white/40 transition-all group/btn overflow-hidden inline-flex items-center gap-2`}
                                    >
                                        <span className={`absolute inset-0 bg-gradient-to-r ${resourceItem.color} opacity-0 group-hover/btn:opacity-20 transition-opacity`}></span>
                                        <FileText className="w-4 h-4 relative" />
                                        <span className="relative">Explore Insights Instead</span>
                                    </Link>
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
                                Explore other resources or return to discover more about ADRACA
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
