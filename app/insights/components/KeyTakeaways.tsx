'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Lightbulb } from 'lucide-react';

interface KeyTakeawaysProps {
    takeaways: string[];
}

export function KeyTakeaways({ takeaways }: KeyTakeawaysProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel rounded-2xl p-6 border border-gray-800"
        >
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan to-electric-purple flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Key Takeaways</h3>
            </div>

            <ul className="space-y-4">
                {takeaways.map((takeaway, index) => (
                    <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                    >
                        <CheckCircle2 className="w-5 h-5 text-neon-cyan flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 text-sm leading-relaxed">{takeaway}</span>
                    </motion.li>
                ))}
            </ul>
        </motion.div>
    );
}
