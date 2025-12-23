import { TrendingUp, DollarSign, Users, Target, BarChart3, CheckCircle } from "lucide-react";

export function CleanDashboard() {
    return (
        <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 p-6 overflow-hidden">
            {/* Dashboard Header */}
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-white mb-1">Q4 Sales Dashboard</h3>
                    <p className="text-xs text-gray-400">Real-time AI Analytics</p>
                </div>
                <div className="px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-lg">
                    <p className="text-xs text-green-400 font-semibold flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Live
                    </p>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-4 gap-2 mb-4">
                {/* Total Revenue */}
                <div className="bg-gradient-to-br from-neon-cyan/20 to-transparent border border-neon-cyan/30 rounded-lg p-2">
                    <div className="flex items-center gap-1 mb-1">
                        <DollarSign className="w-3 h-3 text-neon-cyan" />
                        <p className="text-[8px] text-gray-400">Total Revenue</p>
                    </div>
                    <p className="text-sm font-bold text-white">$883K</p>
                    <p className="text-[7px] text-green-400">↑ 10.5%</p>
                </div>

                {/* Growth Rate */}
                <div className="bg-gradient-to-br from-electric-purple/20 to-transparent border border-electric-purple/30 rounded-lg p-2">
                    <div className="flex items-center gap-1 mb-1">
                        <TrendingUp className="w-3 h-3 text-electric-purple" />
                        <p className="text-[8px] text-gray-400">Growth Rate</p>
                    </div>
                    <p className="text-sm font-bold text-white">10.5%</p>
                    <p className="text-[7px] text-green-400">↑ 2.3%</p>
                </div>

                {/* Regions */}
                <div className="bg-gradient-to-br from-neon-cyan/20 to-transparent border border-neon-cyan/30 rounded-lg p-2">
                    <div className="flex items-center gap-1 mb-1">
                        <Target className="w-3 h-3 text-neon-cyan" />
                        <p className="text-[8px] text-gray-400">Active Regions</p>
                    </div>
                    <p className="text-sm font-bold text-white">4</p>
                    <p className="text-[7px] text-gray-400">All performing</p>
                </div>

                {/* Customers */}
                <div className="bg-gradient-to-br from-electric-purple/20 to-transparent border border-electric-purple/30 rounded-lg p-2">
                    <div className="flex items-center gap-1 mb-1">
                        <Users className="w-3 h-3 text-electric-purple" />
                        <p className="text-[8px] text-gray-400">Customers</p>
                    </div>
                    <p className="text-sm font-bold text-white">1,247</p>
                    <p className="text-[7px] text-green-400">↑ 156</p>
                </div>
            </div>

            {/* Regional Performance */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3 mb-3">
                <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="w-3 h-3 text-neon-cyan" />
                    <h4 className="text-xs font-bold text-white">Regional Performance</h4>
                </div>

                <div className="space-y-2">
                    {/* North */}
                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-[8px] text-gray-300">North</span>
                            <span className="text-[8px] text-neon-cyan font-semibold">$197K</span>
                        </div>
                        <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-neon-cyan to-electric-purple rounded-full" style={{ width: '75%' }}></div>
                        </div>
                    </div>

                    {/* East */}
                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-[8px] text-gray-300">East</span>
                            <span className="text-[8px] text-neon-cyan font-semibold">$282K</span>
                        </div>
                        <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-neon-cyan to-electric-purple rounded-full" style={{ width: '100%' }}></div>
                        </div>
                    </div>

                    {/* West */}
                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-[8px] text-gray-300">West</span>
                            <span className="text-[8px] text-neon-cyan font-semibold">$241K</span>
                        </div>
                        <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-neon-cyan to-electric-purple rounded-full" style={{ width: '85%' }}></div>
                        </div>
                    </div>

                    {/* South */}
                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-[8px] text-gray-300">South</span>
                            <span className="text-[8px] text-neon-cyan font-semibold">$163K</span>
                        </div>
                        <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-neon-cyan to-electric-purple rounded-full" style={{ width: '60%' }}></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Insights */}
            <div className="bg-gradient-to-br from-electric-purple/20 to-transparent border border-electric-purple/30 rounded-lg p-3">
                <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-electric-purple" />
                    AI Insights
                </h4>
                <div className="space-y-1.5">
                    <div className="flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full bg-neon-cyan mt-1"></div>
                        <p className="text-[8px] text-gray-300 leading-tight">East region showing strongest performance with 8.3% growth</p>
                    </div>
                    <div className="flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full bg-green-400 mt-1"></div>
                        <p className="text-[8px] text-gray-300 leading-tight">Overall revenue up 10.5% YoY - exceeding target by 3%</p>
                    </div>
                    <div className="flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full bg-electric-purple mt-1"></div>
                        <p className="text-[8px] text-gray-300 leading-tight">Q1 forecast: $235K based on current trends</p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="mt-3 pt-2 border-t border-gray-700">
                <p className="text-[7px] text-gray-500">Last updated: Just now • Auto-refresh enabled</p>
            </div>
        </div>
    );
}
