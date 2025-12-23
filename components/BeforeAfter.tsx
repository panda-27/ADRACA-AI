"use client";

import { motion } from "framer-motion";
import {
    ReactCompareSlider,
    ReactCompareSliderImage,
    ReactCompareSliderHandle,
} from "react-compare-slider";
import { MessySpreadsheet } from "./MessySpreadsheet";
import { CleanDashboard } from "./CleanDashboard";
import { ArrowLeftRight } from "lucide-react";

export function BeforeAfter() {
    return (
        <section className="py-24 px-4 bg-gradient-to-b from-obsidian via-obsidian/95 to-obsidian relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-electric-purple/5 via-transparent to-neon-cyan/5"></div>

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
                            The Transformation
                        </span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        From manual chaos to AI-powered clarity
                    </p>
                </motion.div>

                {/* Comparison Slider */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-3xl border border-gray-800 p-4 md:p-8">
                        {/* Labels */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-lg">
                                <p className="text-sm font-semibold text-red-400">Before: Manual Process</p>
                            </div>
                            <div className="px-4 py-2 bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan/50 rounded-lg">
                                <p className="text-sm font-semibold bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                                    After: ADRACA AI
                                </p>
                            </div>
                        </div>

                        {/* Slider Container */}
                        <div className="relative rounded-2xl overflow-hidden border border-gray-700 shadow-2xl">
                            <ReactCompareSlider
                                itemOne={
                                    <div className="w-full h-[500px] md:h-[600px]">
                                        <MessySpreadsheet />
                                    </div>
                                }
                                itemTwo={
                                    <div className="w-full h-[500px] md:h-[600px]">
                                        <CleanDashboard />
                                    </div>
                                }
                                position={50}
                                handle={
                                    <ReactCompareSliderHandle
                                        buttonStyle={{
                                            backdropFilter: "blur(10px)",
                                            backgroundColor: "rgba(0, 240, 255, 0.2)",
                                            border: "2px solid #00f0ff",
                                            borderRadius: "50%",
                                            width: "48px",
                                            height: "48px",
                                            boxShadow: "0 0 30px rgba(0, 240, 255, 0.6), 0 0 60px rgba(0, 240, 255, 0.3)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            transition: "all 0.3s ease",
                                        }}
                                        linesStyle={{
                                            background: "linear-gradient(to bottom, #00f0ff, #a855f7)",
                                            width: "3px",
                                            boxShadow: "0 0 10px rgba(0, 240, 255, 0.5)",
                                        }}
                                    >
                                        <div className="flex items-center justify-center w-full h-full">
                                            <ArrowLeftRight className="w-6 h-6 text-neon-cyan" strokeWidth={3} />
                                        </div>
                                    </ReactCompareSliderHandle>
                                }
                                style={{
                                    width: "100%",
                                    height: "100%",
                                }}
                            />
                        </div>

                        {/* Instructions */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-400">
                                <ArrowLeftRight className="w-4 h-4 inline mr-2 text-neon-cyan" />
                                Drag the slider to compare
                            </p>
                        </div>

                        {/* Feature Highlights */}
                        <div className="grid md:grid-cols-2 gap-4 mt-8">
                            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                                <h4 className="text-sm font-bold text-red-400 mb-2">Manual Process Issues</h4>
                                <ul className="space-y-1 text-xs text-gray-400">
                                    <li>❌ Formula errors and broken references</li>
                                    <li>❌ Inconsistent formatting</li>
                                    <li>❌ Manual calculations required</li>
                                    <li>❌ No real-time insights</li>
                                    <li>❌ Error-prone data entry</li>
                                </ul>
                            </div>

                            <div className="bg-gradient-to-br from-neon-cyan/10 to-electric-purple/10 border border-neon-cyan/30 rounded-xl p-4">
                                <h4 className="text-sm font-bold text-neon-cyan mb-2">ADRACA AI Benefits</h4>
                                <ul className="space-y-1 text-xs text-gray-400">
                                    <li>✅ Automated data processing</li>
                                    <li>✅ Real-time analytics and insights</li>
                                    <li>✅ Professional visualizations</li>
                                    <li>✅ AI-powered forecasting</li>
                                    <li>✅ Zero manual errors</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <style jsx global>{`
                /* Enhance handle on hover */
                .react-compare-slider-handle:hover button {
                    transform: scale(1.1);
                    box-shadow: 0 0 40px rgba(0, 240, 255, 0.8), 0 0 80px rgba(0, 240, 255, 0.4) !important;
                }
                
                /* Smooth transition */
                .react-compare-slider-handle button {
                    transition: all 0.3s ease;
                }
                
                /* Cursor styling */
                .react-compare-slider {
                    cursor: ew-resize;
                }
            `}</style>
        </section>
    );
}
