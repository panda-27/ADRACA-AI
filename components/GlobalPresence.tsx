"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

// Dynamically import Globe to avoid SSR issues
const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

// City data with enhanced properties
const cities = [
    { city: "New York", lat: 40.7128, lng: -74.0060, size: 1.2, color: "#00f0ff", population: "8.3M" },
    { city: "London", lat: 51.5074, lng: -0.1278, size: 1.0, color: "#00f0ff", population: "9.0M" },
    { city: "Singapore", lat: 1.3521, lng: 103.8198, size: 1.0, color: "#00f0ff", population: "5.7M" },
    { city: "Tokyo", lat: 35.6762, lng: 139.6503, size: 1.0, color: "#00f0ff", population: "14M" },
];

// Arc data with enhanced properties
const arcsData = [
    {
        startLat: 40.7128, startLng: -74.0060,
        endLat: 51.5074, endLng: -0.1278,
        color: ["#00f0ff", "#a855f7"]
    },
    {
        startLat: 40.7128, startLng: -74.0060,
        endLat: 1.3521, endLng: 103.8198,
        color: ["#00f0ff", "#a855f7"]
    },
    {
        startLat: 40.7128, startLng: -74.0060,
        endLat: 35.6762, endLng: 139.6503,
        color: ["#00f0ff", "#a855f7"]
    },
];

// Rings data for visual effect around cities
const ringsData = cities.map(city => ({
    lat: city.lat,
    lng: city.lng,
    maxR: 3,
    propagationSpeed: 2,
    repeatPeriod: 1000,
}));

export function GlobalPresence() {
    const globeEl = useRef<any>();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Hide loading after a short delay to allow globe to initialize
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (globeEl.current) {
            const globe = globeEl.current;

            // Wait a bit then configure
            setTimeout(() => {
                try {
                    // Auto-rotate
                    globe.controls().autoRotate = true;
                    globe.controls().autoRotateSpeed = 0.8;
                    globe.controls().enableZoom = true;

                    // Set initial view
                    globe.pointOfView({ lat: 20, lng: -30, altitude: 2.2 }, 1000);

                    // Custom globe material
                    const globeMaterial = globe.globeMaterial();
                    globeMaterial.bumpScale = 10;
                    globeMaterial.shininess = 0.8;
                } catch (error) {
                    console.error("Globe initialization error:", error);
                }
            }, 100);
        }
    }, []);

    return (
        <section className="py-24 px-4 bg-gradient-to-b from-obsidian via-gray-950 to-obsidian relative overflow-hidden">
            {/* Animated background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-electric-purple/5 via-transparent to-neon-cyan/5"></div>
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-electric-purple/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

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
                        <span className="bg-gradient-to-r from-neon-cyan via-electric-purple to-neon-cyan bg-clip-text text-transparent animate-gradient">
                            Global Presence
                        </span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Powering intelligent automation across continents in real-time
                    </p>
                </motion.div>

                {/* Globe Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-8 shadow-2xl shadow-neon-cyan/10 relative overflow-hidden">
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-electric-purple/5 rounded-3xl"></div>

                        {/* Loading state */}
                        {isLoading && (
                            <div className="absolute inset-0 flex items-center justify-center z-20 bg-gray-950/50 backdrop-blur-sm rounded-2xl">
                                <div className="text-center">
                                    <div className="w-16 h-16 border-4 border-neon-cyan border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                    <p className="text-neon-cyan font-semibold">Initializing Globe...</p>
                                </div>
                            </div>
                        )}

                        {/* Globe */}
                        <div className="h-[600px] rounded-2xl overflow-hidden relative">
                            <Globe
                                ref={globeEl}

                                // Globe appearance
                                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                                backgroundColor="rgba(0,0,0,0)"
                                backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"

                                // Atmosphere
                                atmosphereColor="#00f0ff"
                                atmosphereAltitude={0.2}

                                // Points (cities) with enhanced styling
                                pointsData={cities}
                                pointLat="lat"
                                pointLng="lng"
                                pointColor="color"
                                pointAltitude={0.02}
                                pointRadius={(d: any) => d.size}
                                pointLabel={(d: any) => `
                                    <div style="
                                        background: linear-gradient(135deg, rgba(0, 0, 0, 0.95), rgba(0, 240, 255, 0.1));
                                        padding: 12px 16px;
                                        border-radius: 12px;
                                        border: 2px solid #00f0ff;
                                        color: #00f0ff;
                                        font-weight: bold;
                                        font-size: 14px;
                                        box-shadow: 0 0 20px rgba(0, 240, 255, 0.5);
                                        backdrop-filter: blur(10px);
                                    ">
                                        <div style="font-size: 16px; margin-bottom: 4px;">${d.city}</div>
                                        <div style="font-size: 12px; color: #a855f7;">Population: ${d.population}</div>
                                    </div>
                                `}

                                // Rings around cities for pulse effect
                                ringsData={ringsData}
                                ringColor={() => "#00f0ff"}
                                ringMaxRadius="maxR"
                                ringPropagationSpeed="propagationSpeed"
                                ringRepeatPeriod="repeatPeriod"

                                // Arcs (data transfer) with enhanced animation
                                arcsData={arcsData}
                                arcStartLat="startLat"
                                arcStartLng="startLng"
                                arcEndLat="endLat"
                                arcEndLng="endLng"
                                arcColor={(d: any) => d.color}
                                arcDashLength={0.25}
                                arcDashGap={0.1}
                                arcDashAnimateTime={3000}
                                arcStroke={1}
                                arcAltitude={0.3}
                                arcAltitudeAutoScale={0.5}
                                arcsTransitionDuration={1000}
                            />
                        </div>

                        {/* Enhanced city legend with animations */}
                        <div className="mt-8 flex flex-wrap justify-center gap-4">
                            {cities.map((city, index) => (
                                <motion.div
                                    key={city.city}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="group flex items-center gap-3 px-5 py-3 bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-gray-700 rounded-xl hover:border-neon-cyan/50 transition-all duration-300 backdrop-blur-sm"
                                >
                                    <div className="relative">
                                        <div className="w-3 h-3 rounded-full bg-neon-cyan shadow-lg shadow-neon-cyan/50 animate-pulse"></div>
                                        <div className="absolute inset-0 w-3 h-3 rounded-full bg-neon-cyan animate-ping opacity-75"></div>
                                    </div>
                                    <div>
                                        <span className="text-sm font-semibold text-white group-hover:text-neon-cyan transition-colors">{city.city}</span>
                                        <div className="text-xs text-gray-500">{city.population}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Enhanced info text */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="mt-8 text-center"
                        >
                            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-neon-cyan/10 to-electric-purple/10 border border-neon-cyan/30 rounded-full">
                                <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></div>
                                <p className="text-sm text-gray-300">
                                    Live data synchronization • <span className="text-neon-cyan font-semibold">24/7 Global Operations</span>
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Stats cards */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 1 }}
                    className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12"
                >
                    <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-2xl border border-gray-800 p-6 text-center">
                        <div className="text-3xl font-bold bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent mb-2">
                            4
                        </div>
                        <div className="text-sm text-gray-400">Global Hubs</div>
                    </div>
                    <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-2xl border border-gray-800 p-6 text-center">
                        <div className="text-3xl font-bold bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent mb-2">
                            &lt;50ms
                        </div>
                        <div className="text-sm text-gray-400">Average Latency</div>
                    </div>
                    <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-2xl border border-gray-800 p-6 text-center">
                        <div className="text-3xl font-bold bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent mb-2">
                            99.99%
                        </div>
                        <div className="text-sm text-gray-400">Uptime SLA</div>
                    </div>
                </motion.div>
            </div>

            <style jsx global>{`
                @keyframes gradient {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                
                .animate-gradient {
                    background-size: 200% 200%;
                    animation: gradient 3s ease infinite;
                }
            `}</style>
        </section>
    );
}
