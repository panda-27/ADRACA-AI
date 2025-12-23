"use client";

import { useParams, useRouter } from "next/navigation";
import { Code2, BookOpen, Wrench, TestTube, Activity, Users, ArrowLeft, Sparkles } from "lucide-react";

const platformItems = [
    {
        slug: "api-docs",
        label: "API Documentation",
        icon: Code2,
        color: "from-neon-cyan to-blue-500",
        bgColor: "from-neon-cyan/10 to-blue-500/10",
        iconColor: "text-neon-cyan",
        tagline: "Complete API reference and guides",
        description: "Explore comprehensive documentation for all ADRACA APIs with interactive examples and best practices."
    },
    {
        slug: "sdks",
        label: "SDKs & Libraries",
        icon: BookOpen,
        color: "from-purple-500 to-pink-500",
        bgColor: "from-purple-500/10 to-pink-500/10",
        iconColor: "text-purple-400",
        tagline: "Client libraries for every platform",
        description: "Get started quickly with our official SDKs for Python, JavaScript, Java, Ruby, Go, and more."
    },
    {
        slug: "dev-tools",
        label: "Developer Tools",
        icon: Wrench,
        color: "from-orange-500 to-red-500",
        bgColor: "from-orange-500/10 to-red-500/10",
        iconColor: "text-orange-400",
        tagline: "Build, test, and debug with ease",
        description: "Powerful debugging tools, API testing utilities, and development workflows to accelerate your integration."
    },
    {
        slug: "sandbox",
        label: "Sandbox Environment",
        icon: TestTube,
        color: "from-green-500 to-emerald-500",
        bgColor: "from-green-500/10 to-emerald-500/10",
        iconColor: "text-green-400",
        tagline: "Test before you go live",
        description: "Experiment with ADRACA in a safe, isolated environment with sample data and no-cost testing."
    },
    {
        slug: "status",
        label: "System Status",
        icon: Activity,
        color: "from-blue-500 to-cyan-500",
        bgColor: "from-blue-500/10 to-cyan-500/10",
        iconColor: "text-blue-400",
        tagline: "Real-time platform health",
        description: "Monitor ADRACA's uptime, performance metrics, and service status across all regions."
    },
    {
        slug: "guides",
        label: "Integration Guides",
        icon: Users,
        color: "from-indigo-500 to-violet-500",
        bgColor: "from-indigo-500/10 to-violet-500/10",
        iconColor: "text-indigo-400",
        tagline: "Step-by-step integration tutorials",
        description: "Follow detailed guides to integrate ADRACA with your existing systems and workflows."
    },
];

export default function PlatformPage() {
    const params = useParams();
    const router = useRouter();
    const itemSlug = params.item as string;

    const platformItem = platformItems.find(item => item.slug === itemSlug);

    if (!platformItem) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex items-center justify-center p-4">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Page Not Found</h1>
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

    const Icon = platformItem.icon;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black relative overflow-hidden">
            {/* Animated Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute top-20 -left-40 w-96 h-96 bg-gradient-to-r ${platformItem.color} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob`}></div>
                <div className={`absolute top-40 -right-40 w-96 h-96 bg-gradient-to-r ${platformItem.color} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000`}></div>
                <div className={`absolute -bottom-40 left-1/2 w-96 h-96 bg-gradient-to-r ${platformItem.color} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000`}></div>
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
                            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${platformItem.bgColor} backdrop-blur-xl border border-white/10 flex items-center justify-center mb-6 relative group`}>
                                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${platformItem.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity`}></div>
                                <Icon className={`w-10 h-10 ${platformItem.iconColor} relative z-10`} />
                            </div>

                            <h1 className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${platformItem.color} bg-clip-text text-transparent mb-4`}>
                                {platformItem.label}
                            </h1>

                            <p className="text-xl md:text-2xl text-gray-400 mb-2">
                                {platformItem.tagline}
                            </p>

                            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-8"></div>
                        </div>

                        {/* Description Card */}
                        <div className="relative">
                            <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${platformItem.bgColor} backdrop-blur-xl border border-white/10 p-8 group`}>
                                <div className={`absolute inset-0 bg-gradient-to-r ${platformItem.color} opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500`}></div>

                                <div className="relative z-10 text-center">
                                    <div className="flex justify-center mb-4">
                                        <Sparkles className={`w-12 h-12 ${platformItem.iconColor} animate-pulse`} />
                                    </div>

                                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                                        Coming Soon
                                    </h2>

                                    <p className="text-gray-300 text-base md:text-lg mb-6 max-w-2xl mx-auto leading-relaxed">
                                        {platformItem.description}
                                    </p>

                                    <p className="text-gray-400 text-sm">
                                        We're working hard to bring you this feature. Stay tuned for updates!
                                    </p>

                                    {/* Decorative Elements */}
                                    <div className="flex items-center justify-center gap-2 mt-6">
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${platformItem.color} animate-pulse`}></div>
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${platformItem.color} animate-pulse animation-delay-200`}></div>
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${platformItem.color} animate-pulse animation-delay-400`}></div>
                                    </div>

                                    {/* CTA Button */}
                                    <button
                                        onClick={() => router.push('/')}
                                        className={`mt-8 relative px-8 py-3 rounded-xl bg-gradient-to-r ${platformItem.bgColor} border border-white/20 text-white font-semibold hover:border-white/40 transition-all group/btn overflow-hidden`}
                                    >
                                        <span className={`absolute inset-0 bg-gradient-to-r ${platformItem.color} opacity-0 group-hover/btn:opacity-20 transition-opacity`}></span>
                                        <span className="relative flex items-center gap-2">
                                            <Icon className="w-4 h-4" />
                                            Explore Platform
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
                                Explore other platform features or return to discover more about ADRACA
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
