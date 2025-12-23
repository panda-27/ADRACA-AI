'use client';

import { useState, useOptimistic } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export function NewsletterStrip() {
    const [email, setEmail] = useState('');
    const [serverState, setServerState] = useState<{ subscribed: boolean }>({ subscribed: false });
    const [optimisticState, addOptimistic] = useOptimistic(
        serverState,
        (state) => ({ subscribed: true })
    );

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Optimistically update UI
        addOptimistic();

        // Simulate server action
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Update actual state
        setServerState({ subscribed: true });
        setEmail('');
    };

    return (
        <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-r from-gray-900 via-obsidian to-gray-900">
            {/* Data Stream Background */}
            <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="data-stream" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                            <path
                                d="M10 10 L90 10 M10 30 L90 30 M10 50 L90 50 M10 70 L90 70 M10 90 L90 90"
                                stroke="url(#gradient)"
                                strokeWidth="1"
                                fill="none"
                                opacity="0.5"
                            />
                        </pattern>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#00f0ff" />
                            <stop offset="100%" stopColor="#a855f7" />
                        </linearGradient>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#data-stream)" />
                </svg>
            </div>

            <div className="container mx-auto px-4 py-16 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <div className="glass-panel rounded-2xl p-8 md:p-12 border border-gray-800 text-center">
                        {optimisticState.subscribed ? (
                            <div className="py-8">
                                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                                </div>
                                <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                                    You're In!
                                </h3>
                                <p className="text-gray-400">
                                    Check your inbox for a confirmation email. Welcome to the community of 10,000+ enterprise leaders.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="mb-8">
                                    <div className="inline-block px-4 py-1.5 rounded-full bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30 text-sm font-semibold mb-4">
                                        Join 10,000+ Enterprise Leaders
                                    </div>
                                    <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                                        Intelligence Delivered Weekly
                                    </h3>
                                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                                        Get the latest insights on AI automation, enterprise integration, and industry trends delivered to your inbox every Thursday.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                                    <div className="flex gap-3">
                                        <div className="relative flex-1">
                                            <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="you@company.com"
                                                required
                                                className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/50 transition-all"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="px-8 py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-electric-purple text-white font-semibold hover:shadow-lg hover:shadow-neon-cyan/25 transition-all whitespace-nowrap"
                                        >
                                            Subscribe
                                        </button>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-4">
                                        No spam, unsubscribe anytime. We respect your privacy.
                                    </p>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
