'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useActionState } from 'react';
import { Whitepaper } from '@/types';
import { Lock, LockOpen, Download, Loader2, FileText } from 'lucide-react';

interface WhitepaperGateProps {
    whitepaper: Whitepaper;
    index: number;
}

export function WhitepaperGate({ whitepaper, index }: WhitepaperGateProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isUnlocked, setIsUnlocked] = useState(false);

    const handleSubmit = async (prevState: any, formData: FormData) => {
        // Simulate server action
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const email = formData.get('email') as string;
        if (email && email.includes('@')) {
            setIsUnlocked(true);
            return { success: true, message: 'Whitepaper unlocked!' };
        }

        return { success: false, message: 'Please enter a valid work email' };
    };

    const [state, formAction, isPending] = useActionState(handleSubmit, { success: false, message: '' });

    return (
        <>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.15, duration: 0.4 }}
                className="glass-panel rounded-2xl p-6 border border-gray-800 hover:border-electric-purple/50 transition-all duration-300 group relative overflow-hidden"
            >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-electric-purple/5 to-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative z-10">
                    {/* Lock Icon */}
                    <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isUnlocked
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-electric-purple/20 text-electric-purple'
                            }`}>
                            {isUnlocked ? <LockOpen className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
                        </div>

                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-electric-purple/20 text-electric-purple border border-electric-purple/30">
                            Premium
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-electric-purple transition-colors">
                        {whitepaper.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                        {whitepaper.description}
                    </p>

                    {/* Metadata */}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-6">
                        <div className="flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5" />
                            <span>{whitepaper.pageCount} pages</span>
                        </div>
                        <span>•</span>
                        <span>{whitepaper.category}</span>
                    </div>

                    {/* CTA Button */}
                    {isUnlocked ? (
                        <a
                            href={whitepaper.fileUrl}
                            download
                            className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-green-500/25 transition-all flex items-center justify-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            Download PDF
                        </a>
                    ) : (
                        <button
                            onClick={() => setIsDialogOpen(true)}
                            className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-electric-purple to-pink-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-electric-purple/25 transition-all"
                        >
                            Unlock with Work Email
                        </button>
                    )}
                </div>
            </motion.div>

            {/* Dialog */}
            {isDialogOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full max-w-md bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-8 shadow-2xl shadow-electric-purple/20"
                    >
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 rounded-full bg-electric-purple/20 flex items-center justify-center mx-auto mb-4">
                                {isUnlocked ? <LockOpen className="w-8 h-8 text-green-400" /> : <Lock className="w-8 h-8 text-electric-purple" />}
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">{whitepaper.title}</h2>
                            <p className="text-gray-400 text-sm">Enter your work email to unlock this whitepaper</p>
                        </div>

                        {state.success ? (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                                    <LockOpen className="w-8 h-8 text-green-400" />
                                </div>
                                <p className="text-green-400 font-semibold mb-4">Whitepaper Unlocked!</p>
                                <button
                                    onClick={() => {
                                        setIsDialogOpen(false);
                                    }}
                                    className="px-6 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        ) : (
                            <form action={formAction} className="space-y-4">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                        Work Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        placeholder="you@company.com"
                                        className="w-full px-4 py-3 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:border-electric-purple focus:outline-none focus:ring-2 focus:ring-electric-purple/50"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                                        Company Name
                                    </label>
                                    <input
                                        type="text"
                                        id="company"
                                        name="company"
                                        required
                                        placeholder="Acme Corp"
                                        className="w-full px-4 py-3 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:border-electric-purple focus:outline-none focus:ring-2 focus:ring-electric-purple/50"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-2">
                                        Role
                                    </label>
                                    <select
                                        id="role"
                                        name="role"
                                        required
                                        className="w-full px-4 py-3 rounded-lg bg-gray-800/50 border border-gray-700 text-white focus:border-electric-purple focus:outline-none focus:ring-2 focus:ring-electric-purple/50"
                                    >
                                        <option value="">Select your role</option>
                                        <option value="executive">Executive / C-Level</option>
                                        <option value="engineering">Engineering / IT</option>
                                        <option value="operations">Operations</option>
                                        <option value="product">Product Management</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                {state.message && !state.success && (
                                    <p className="text-red-400 text-sm">{state.message}</p>
                                )}

                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setIsDialogOpen(false)}
                                        className="flex-1 px-6 py-3 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition-colors"
                                        disabled={isPending}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isPending}
                                        className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-electric-purple to-pink-500 text-white font-semibold hover:shadow-lg hover:shadow-electric-purple/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                    >
                                        {isPending ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                Unlocking...
                                            </>
                                        ) : (
                                            'Unlock Now'
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </motion.div>
                </div>
            )}
        </>
    );
}
