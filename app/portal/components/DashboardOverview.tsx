'use client';

import { BarChart3, TrendingUp, DollarSign, Activity, Rocket, AlertCircle, Database, UserPlus, Zap } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dashboardMetrics, recentActivity, apiUsageData } from '../data/mock-portal-data';

const iconMap: Record<string, any> = {
    Rocket,
    Zap,
    AlertCircle,
    Database,
    UserPlus,
};

export function DashboardOverview() {
    return (
        <div className="space-y-6">
            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                    title="Active Projects"
                    value={dashboardMetrics.activeProjects}
                    icon={BarChart3}
                    gradient="from-neon-cyan to-blue-500"
                    suffix=""
                />
                <MetricCard
                    title="API Calls"
                    value={dashboardMetrics.apiCalls.toLocaleString()}
                    icon={TrendingUp}
                    gradient="from-purple-500 to-pink-500"
                    suffix=""
                />
                <MetricCard
                    title="Cost Savings"
                    value={`$${(dashboardMetrics.costSavings / 1000).toFixed(0)}K`}
                    icon={DollarSign}
                    gradient="from-green-500 to-emerald-500"
                    suffix=""
                />
                <MetricCard
                    title="Uptime"
                    value={dashboardMetrics.uptime}
                    icon={Activity}
                    gradient="from-orange-500 to-red-500"
                    suffix="%"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* API Usage Chart */}
                <div className="glass-panel rounded-2xl p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">API Usage (Last 7 Days)</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={apiUsageData}>
                            <defs>
                                <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="date" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }}
                                labelStyle={{ color: '#f3f4f6' }}
                            />
                            <Area type="monotone" dataKey="calls" stroke="#06b6d4" fillOpacity={1} fill="url(#colorCalls)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Response Time Chart */}
                <div className="glass-panel rounded-2xl p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Response Time (ms)</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={apiUsageData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="date" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }}
                                labelStyle={{ color: '#f3f4f6' }}
                            />
                            <Line type="monotone" dataKey="responseTime" stroke="#a855f7" strokeWidth={2} dot={{ fill: '#a855f7' }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
                <div className="space-y-4">
                    {recentActivity.map((activity) => {
                        const Icon = iconMap[activity.icon];
                        return (
                            <div key={activity.id} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all group">
                                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${getActivityGradient(activity.type)} flex items-center justify-center flex-shrink-0`}>
                                    <Icon className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-white font-medium">{activity.message}</p>
                                    {activity.details && (
                                        <p className="text-sm text-gray-400">{activity.details}</p>
                                    )}
                                    {activity.project && (
                                        <p className="text-sm text-neon-cyan">{activity.project}</p>
                                    )}
                                </div>
                                <span className="text-xs text-gray-500 flex-shrink-0">{activity.time}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function MetricCard({ title, value, icon: Icon, gradient, suffix }: any) {
    return (
        <div className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all group">
            <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-2">{title}</h3>
            <p className="text-3xl font-bold text-white">
                {value}{suffix}
            </p>
        </div>
    );
}

function getActivityGradient(type: string) {
    const gradients: Record<string, string> = {
        deploy: 'from-neon-cyan to-blue-500',
        api: 'from-purple-500 to-pink-500',
        alert: 'from-orange-500 to-red-500',
        success: 'from-green-500 to-emerald-500',
        team: 'from-indigo-500 to-violet-500',
    };
    return gradients[type] || 'from-gray-600 to-gray-800';
}
