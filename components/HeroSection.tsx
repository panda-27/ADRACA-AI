"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

const industries = ["Healthcare", "Finance", "Manufacturing"];

export function HeroSection() {
    const [industryIndex, setIndustryIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const buttonRef = useRef<HTMLDivElement>(null);

    // Typewriter effect
    useEffect(() => {
        const currentIndustry = industries[industryIndex];
        const typingSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && displayText === currentIndustry) {
            // Finished typing, wait before deleting
            const timeout = setTimeout(() => setIsDeleting(true), 2000);
            return () => clearTimeout(timeout);
        }

        if (isDeleting && displayText === "") {
            // Finished deleting, move to next industry
            setIsDeleting(false);
            setIndustryIndex((prev) => (prev + 1) % industries.length);
            return;
        }

        const timeout = setTimeout(() => {
            setDisplayText((prev) => {
                if (isDeleting) {
                    return currentIndustry.substring(0, prev.length - 1);
                } else {
                    return currentIndustry.substring(0, prev.length + 1);
                }
            });
        }, typingSpeed);

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, industryIndex]);

    // Magnetic button effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const buttonX = useSpring(mouseX, { stiffness: 300, damping: 30 });
    const buttonY = useSpring(mouseY, { stiffness: 300, damping: 30 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!buttonRef.current) return;

        const rect = buttonRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

        // Magnetic effect within 100px
        if (distance < 100) {
            mouseX.set(distanceX * 0.3);
            mouseY.set(distanceY * 0.3);
        } else {
            mouseX.set(0);
            mouseY.set(0);
        }
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Video Background */}
            <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            >
                <source
                    src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-futuristic-blocks-33982-large.mp4"
                    type="video/mp4"
                />
            </video>

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/70 to-obsidian"></div>

            {/* Content */}
            <div className="relative h-full flex items-center justify-center px-4">
                <div className="container mx-auto text-center">
                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-7xl md:text-8xl lg:text-9xl font-bold mb-6 leading-tight"
                        style={{ fontSize: "clamp(3rem, 10vw, 6rem)" }}
                    >
                        <span className="bg-gradient-to-r from-neon-cyan via-electric-purple to-neon-cyan bg-clip-text text-transparent">
                            ADRACA
                        </span>
                    </motion.h1>

                    {/* Typewriter Tagline */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-12 h-16 flex items-center justify-center"
                    >
                        <span className="text-gray-300">The Intelligence Engine for </span>
                        <span className="ml-2 text-neon-cyan min-w-[280px] text-left">
                            {displayText}
                            <span className="animate-pulse">|</span>
                        </span>
                    </motion.div>

                    {/* CTA Button with Magnetic Effect */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="flex justify-center"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        <div ref={buttonRef} className="inline-block">
                            <motion.button
                                style={{ x: buttonX, y: buttonY }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-8 py-4 bg-gradient-to-r from-neon-cyan to-electric-purple rounded-full text-lg font-semibold text-obsidian overflow-hidden transition-all duration-300"
                            >
                                {/* Hover glow effect */}
                                <span className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></span>

                                <span className="relative flex items-center gap-2">
                                    Explore Platform
                                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                </span>
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* Scroll Indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1.2 }}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2"
                    >
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-6 h-10 rounded-full border-2 border-gray-400 flex items-start justify-center p-2"
                        >
                            <motion.div className="w-1.5 h-1.5 bg-neon-cyan rounded-full"></motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
