"use client";

import { useState, useOptimistic } from "react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { DollarSign, TrendingDown, Sparkles } from "lucide-react";

interface CalculatorInputs {
    dataVolume: number;
    manualHours: number;
    hourlyRate: number;
}

interface ChartDataPoint {
    month: string;
    withoutAI: number;
    withADRACA: number;
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-obsidian/95 border border-neon-cyan/30 rounded-lg p-4 backdrop-blur-sm">
                <p className="text-gray-300 font-semibold mb-2">{payload[0].payload.month}</p>
                <p className="text-red-400 mb-1">
                    Without AI: <span className="font-bold">${payload[0].value.toLocaleString()}</span>
                </p>
                <p className="text-neon-cyan">
                    With ADRACA: <span className="font-bold">${payload[1].value.toLocaleString()}</span>
                </p>
                <p className="text-electric-purple mt-2 text-sm">
                    Savings: <span className="font-bold">${(payload[0].value - payload[1].value).toLocaleString()}</span>
                </p>
            </div>
        );
    }
    return null;
};

export function RoiCalculator() {
    const [inputs, setInputs] = useState<CalculatorInputs>({
        dataVolume: 100,
        manualHours: 40,
        hourlyRate: 50,
    });

    // React 19 useOptimistic hook for instant UI updates
    const [optimisticInputs, setOptimisticInputs] = useOptimistic(inputs);

    const calculateROI = (data: CalculatorInputs): ChartDataPoint[] => {
        const { dataVolume, manualHours, hourlyRate } = data;

        // Constants for calculation
        const STORAGE_COST_PER_TB = 100; // Annual storage cost per TB
        const AI_BASE_COST = 5000; // Annual base AI platform cost
        const AI_PROCESSING_COST_PER_TB = 50; // AI processing cost per TB
        const EFFICIENCY_GAIN = 0.7; // 70% reduction in manual hours with AI

        const chartData: ChartDataPoint[] = [];

        for (let month = 1; month <= 12; month++) {
            // Cost without AI (cumulative)
            const manualCostPerMonth = (manualHours * hourlyRate * 4.33); // 4.33 weeks per month average
            const storageCostPerMonth = (dataVolume * STORAGE_COST_PER_TB) / 12;
            const withoutAICumulative = (manualCostPerMonth + storageCostPerMonth) * month;

            // Cost with ADRACA (cumulative)
            const aiBaseCostPerMonth = AI_BASE_COST / 12;
            const aiProcessingPerMonth = (dataVolume * AI_PROCESSING_COST_PER_TB) / 12;
            const reducedManualCostPerMonth = (manualHours * (1 - EFFICIENCY_GAIN) * hourlyRate * 4.33);
            const withADRACACumulative = (aiBaseCostPerMonth + aiProcessingPerMonth + reducedManualCostPerMonth) * month;

            chartData.push({
                month: `Month ${month}`,
                withoutAI: Math.round(withoutAICumulative),
                withADRACA: Math.round(withADRACACumulative),
            });
        }

        return chartData;
    };

    const handleSliderChange = (field: keyof CalculatorInputs, value: number) => {
        const newInputs = { ...inputs, [field]: value };

        // Optimistic update for instant feedback
        setOptimisticInputs(newInputs);

        // Actual state update
        setInputs(newInputs);
    };

    const chartData = calculateROI(optimisticInputs);
    const yearEndSavings = chartData[11].withoutAI - chartData[11].withADRACA;
    const savingsPercentage = ((yearEndSavings / chartData[11].withoutAI) * 100).toFixed(1);

    return (
        <section className="py-24 px-4 bg-gradient-to-b from-obsidian via-obsidian/95 to-obsidian relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-electric-purple/5"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-purple/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                            ROI Calculator
                        </span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        See how much you can save by automating with ADRACA
                    </p>
                </motion.div>

                {/* Calculator Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-3xl border border-gray-800 p-8 md:p-12">
                        {/* Savings Summary */}
                        <div className="grid md:grid-cols-3 gap-6 mb-12">
                            <div className="bg-gradient-to-br from-neon-cyan/10 to-transparent border border-neon-cyan/30 rounded-2xl p-6">
                                <div className="flex items-center gap-3 mb-2">
                                    <DollarSign className="w-6 h-6 text-neon-cyan" />
                                    <h3 className="text-gray-400 text-sm font-medium">Annual Savings</h3>
                                </div>
                                <p className="text-3xl font-bold text-neon-cyan">
                                    ${yearEndSavings.toLocaleString()}
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-electric-purple/10 to-transparent border border-electric-purple/30 rounded-2xl p-6">
                                <div className="flex items-center gap-3 mb-2">
                                    <TrendingDown className="w-6 h-6 text-electric-purple" />
                                    <h3 className="text-gray-400 text-sm font-medium">Cost Reduction</h3>
                                </div>
                                <p className="text-3xl font-bold text-electric-purple">
                                    {savingsPercentage}%
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-neon-cyan/10 via-electric-purple/10 to-transparent border border-neon-cyan/20 rounded-2xl p-6">
                                <div className="flex items-center gap-3 mb-2">
                                    <Sparkles className="w-6 h-6 text-neon-cyan" />
                                    <h3 className="text-gray-400 text-sm font-medium">ROI Timeline</h3>
                                </div>
                                <p className="text-3xl font-bold bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                                    12 Months
                                </p>
                            </div>
                        </div>

                        {/* Input Sliders */}
                        <div className="grid md:grid-cols-3 gap-8 mb-12">
                            {/* Data Volume Slider */}
                            <div>
                                <label className="block text-gray-300 font-medium mb-3">
                                    Data Volume (TB)
                                </label>
                                <div className="flex items-center gap-4">
                                    <input
                                        type="range"
                                        min="1"
                                        max="1000"
                                        value={optimisticInputs.dataVolume}
                                        onChange={(e) => handleSliderChange('dataVolume', parseInt(e.target.value))}
                                        className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-thumb"
                                    />
                                    <span className="text-neon-cyan font-bold text-xl min-w-[80px] text-right">
                                        {optimisticInputs.dataVolume} TB
                                    </span>
                                </div>
                            </div>

                            {/* Manual Hours Slider */}
                            <div>
                                <label className="block text-gray-300 font-medium mb-3">
                                    Manual Hours/Week
                                </label>
                                <div className="flex items-center gap-4">
                                    <input
                                        type="range"
                                        min="1"
                                        max="200"
                                        value={optimisticInputs.manualHours}
                                        onChange={(e) => handleSliderChange('manualHours', parseInt(e.target.value))}
                                        className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-thumb"
                                    />
                                    <span className="text-neon-cyan font-bold text-xl min-w-[80px] text-right">
                                        {optimisticInputs.manualHours} hrs
                                    </span>
                                </div>
                            </div>

                            {/* Hourly Rate Slider */}
                            <div>
                                <label className="block text-gray-300 font-medium mb-3">
                                    Avg Hourly Rate ($)
                                </label>
                                <div className="flex items-center gap-4">
                                    <input
                                        type="range"
                                        min="10"
                                        max="500"
                                        value={optimisticInputs.hourlyRate}
                                        onChange={(e) => handleSliderChange('hourlyRate', parseInt(e.target.value))}
                                        className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-thumb"
                                    />
                                    <span className="text-neon-cyan font-bold text-xl min-w-[80px] text-right">
                                        ${optimisticInputs.hourlyRate}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Chart */}
                        <div className="bg-obsidian/50 rounded-2xl p-6 border border-gray-800">
                            <h3 className="text-xl font-bold text-gray-200 mb-6">Cost Comparison Over 12 Months</h3>
                            <ResponsiveContainer width="100%" height={400}>
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorWithoutAI" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorWithADRACA" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#00f0ff" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                    <XAxis
                                        dataKey="month"
                                        stroke="#9ca3af"
                                        style={{ fontSize: '12px' }}
                                    />
                                    <YAxis
                                        stroke="#9ca3af"
                                        style={{ fontSize: '12px' }}
                                        tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend
                                        wrapperStyle={{ paddingTop: '20px' }}
                                        iconType="line"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="withoutAI"
                                        name="Cost Without AI"
                                        stroke="#ef4444"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorWithoutAI)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="withADRACA"
                                        name="Cost With ADRACA"
                                        stroke="#00f0ff"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorWithADRACA)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </motion.div>
            </div>

            <style jsx>{`
                .slider-thumb::-webkit-slider-thumb {
                    appearance: none;
                    width: 20px;
                    height: 20px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #00f0ff, #a855f7);
                    cursor: pointer;
                    box-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
                    transition: all 0.2s;
                }
                
                .slider-thumb::-webkit-slider-thumb:hover {
                    transform: scale(1.2);
                    box-shadow: 0 0 20px rgba(0, 240, 255, 0.8);
                }
                
                .slider-thumb::-moz-range-thumb {
                    width: 20px;
                    height: 20px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #00f0ff, #a855f7);
                    cursor: pointer;
                    border: none;
                    box-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
                    transition: all 0.2s;
                }
                
                .slider-thumb::-moz-range-thumb:hover {
                    transform: scale(1.2);
                    box-shadow: 0 0 20px rgba(0, 240, 255, 0.8);
                }
            `}</style>
        </section>
    );
}
