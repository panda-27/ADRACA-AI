'use client';

import { useState } from 'react';
import { Key, Copy, Eye, EyeOff, RefreshCw, BarChart, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { apiKeys, apiUsageData, rateLimits } from '../data/mock-portal-data';

export function APIIntegrationHub() {
    const [visibleKeys, setVisibleKeys] = useState<Record<number, boolean>>({});
    const [copiedKey, setCopiedKey] = useState<number | null>(null);

    const toggleKeyVisibility = (id: number) => {
        setVisibleKeys(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const copyKey = (id: number, key: string) => {
        navigator.clipboard.writeText(key);
        setCopiedKey(id);
        setTimeout(() => setCopiedKey(null), 2000);
    };

    const maskKey = (key: string) => {
        return key.slice(0, 12) + '••••••••••••••••••';
    };

    return (
        <div className="space-y-6">
            {/* API Keys */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-lg font-semibold text-white">API Keys</h3>
                        <p className="text-sm text-gray-400 mt-1">Manage your authentication keys</p>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan text-neon-cyan text-sm font-medium hover:from-neon-cyan/30 hover:to-electric-purple/30 transition-all flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        Generate New Key
                    </button>
                </div>

                <div className="space-y-4">
                    {apiKeys.map((apiKey) => (
                        <div key={apiKey.id} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h4 className="text-white font-medium">{apiKey.name}</h4>
                                    <p className="text-xs text-gray-500 mt-1">Created {apiKey.created} • Last used {apiKey.lastUsed}</p>
                                </div>
                                <span className="text-xs text-neon-cyan bg-neon-cyan/20 px-2 py-1 rounded">
                                    {apiKey.calls.toLocaleString()} calls
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <code className="flex-1 px-4 py-2 bg-black/30 rounded-lg text-sm text-gray-300 font-mono">
                                    {visibleKeys[apiKey.id] ? apiKey.key : maskKey(apiKey.key)}
                                </code>
                                <button
                                    onClick={() => toggleKeyVisibility(apiKey.id)}
                                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                                >
                                    {visibleKeys[apiKey.id] ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                                </button>
                                <button
                                    onClick={() => copyKey(apiKey.id, apiKey.key)}
                                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                                >
                                    <Copy className={`w-4 h-4 ${copiedKey === apiKey.id ? 'text-green-400' : 'text-gray-400'}`} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Rate Limits */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">Rate Limits</h3>
                <div className="space-y-4">
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-400">Current Usage</span>
                            <span className="text-sm font-semibold text-white">
                                {rateLimits.current.toLocaleString()} / {rateLimits.limit.toLocaleString()} requests
                            </span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-neon-cyan to-electric-purple rounded-full transition-all"
                                style={{ width: `${(rateLimits.current / rateLimits.limit) * 100}%` }}
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Resets in {rateLimits.resetIn}</p>
                    </div>
                </div>
            </div>

            {/* Usage Analytics */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">API Usage Trends</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={apiUsageData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="date" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }}
                            labelStyle={{ color: '#f3f4f6' }}
                        />
                        <Line type="monotone" dataKey="calls" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4' }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
