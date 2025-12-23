'use client';

import { Check, Download, CreditCard } from 'lucide-react';
import { currentPlan, usageMeters, invoices } from '../data/mock-portal-data';

export function BillingUsage() {
    return (
        <div className="space-y-6">
            {/* Current Plan */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{currentPlan.name} Plan</h3>
                        <p className="text-gray-400">
                            ${currentPlan.price} <span className="text-sm">/ {currentPlan.billingCycle}</span>
                        </p>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan text-neon-cyan text-sm font-medium hover:from-neon-cyan/30 hover:to-electric-purple/30 transition-all">
                        Upgrade Plan
                    </button>
                </div>

                <div className="space-y-3">
                    {currentPlan.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                                <Check className="w-3 h-3 text-green-400" />
                            </div>
                            <span className="text-gray-300">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Usage Meters */}
            <div>
                <h3 className="text-lg font-semibold text-white mb-4">Usage & Limits</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {usageMeters.map((meter, index) => (
                        <div key={index} className="glass-panel rounded-xl p-6 border border-white/10">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-white font-medium">{meter.name}</h4>
                                <span className="text-sm text-gray-400">
                                    {typeof meter.current === 'number' && meter.current > 1000
                                        ? meter.current.toLocaleString()
                                        : meter.current} / {meter.limit.toLocaleString()} {meter.unit}
                                </span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all ${getUsageColor((meter.current / meter.limit) * 100)}`}
                                    style={{ width: `${Math.min((meter.current / meter.limit) * 100, 100)}%` }}
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                                {((meter.current / meter.limit) * 100).toFixed(1)}% used
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Invoice History */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">Invoice History</h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Invoice</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Date</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Amount</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Status</th>
                                <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoices.map((invoice) => (
                                <tr key={invoice.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="py-4 px-4 text-white font-mono text-sm">{invoice.id}</td>
                                    <td className="py-4 px-4 text-gray-300">{invoice.date}</td>
                                    <td className="py-4 px-4 text-white font-semibold">${invoice.amount}</td>
                                    <td className="py-4 px-4">
                                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/50">
                                            {invoice.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4 text-right">
                                        <button className="text-neon-cyan hover:text-white transition-colors flex items-center gap-2 ml-auto">
                                            <Download className="w-4 h-4" />
                                            Download
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function getUsageColor(percentage: number) {
    if (percentage >= 90) return 'bg-gradient-to-r from-red-500 to-orange-500';
    if (percentage >= 70) return 'bg-gradient-to-r from-yellow-500 to-orange-500';
    return 'bg-gradient-to-r from-neon-cyan to-blue-500';
}
