"use client";

import { motion } from "framer-motion";
import { Coffee, MapPin, HeartPulse, Camera } from "lucide-react";
import Link from "next/link";

export default function RelationshipWrapped() {
    return (
        <section className="py-20 px-6 max-w-6xl mx-auto space-y-16">

            {/* Header */}
            <div className="text-center space-y-2">
                <h2 className="font-display text-4xl text-twd-red">SURVIVAL STATS</h2>
                <p className="font-sans text-gray-500 uppercase tracking-widest text-sm">
                    CONFIDENTIAL RECORD [MINOU x RANOU]
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Caffeine Meter */}
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                        // Basic click feedback/sound
                        new AudioContext(); // Wake up context if needed
                        const audio = new Audio("/audio/pouring.mp3"); // Placeholder
                        // In real app, manage this via SoundManager or a hook
                        // But for now, just a simple log or simulated action
                        console.log("Coffee pouring...");
                    }}
                    className="glass-panel p-6 rounded-2xl relative overflow-hidden cursor-pointer"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                        <Coffee className="w-24 h-24 text-white" />
                    </div>
                    <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-3 text-cat-pink">
                            <Coffee className="w-6 h-6" />
                            <span className="font-bold tracking-wider">CAFFEINE METER</span>
                        </div>
                        <div className="text-5xl font-display text-white">ALOOOOT</div>
                        <p className="text-gray-400 text-sm">
                            Cups shared across borders and rooftops. Fuel for the late night talks.
                        </p>
                        <div className="w-full bg-white/10 h-2 rounded-full mt-4 overflow-hidden">
                            <div className="h-full bg-cat-pink w-[95%] animate-pulse" />
                        </div>
                    </div>
                </motion.div>

                {/* Long Distance Map */}
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-panel p-6 rounded-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                        <MapPin className="w-24 h-24 text-twd-red" />
                    </div>
                    <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-3 text-twd-red">
                            <HeartPulse className="w-6 h-6" />
                            <span className="font-bold tracking-wider">RANGE CHECK</span>
                        </div>
                        <div className="text-3xl font-display text-white">TUNISIA <span className="text-gray-500 mx-2">↔</span> EGYPT</div>
                        <p className="text-gray-400 text-sm">
                            Distance means nothing when someone means everything.
                        </p>

                        {/* Visual Line Visualization Placeholder */}
                        <div className="mt-6 flex items-center justify-between px-4">
                            <div className="w-3 h-3 bg-white rounded-full relative">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-500">TUN</div>
                            </div>
                            <div className="flex-1 h-[2px] bg-white/20 mx-2 relative">
                                <motion.div
                                    className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-twd-red rounded-full"
                                    animate={{ left: ["0%", "100%", "0%"] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                />
                            </div>
                            <div className="w-3 h-3 bg-white rounded-full relative">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-500">EGY</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Shared Lens - Carousel Placeholder */}
            <Link href="/museum" className="block">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                    className="glass-panel p-8 rounded-3xl text-center space-y-6 cursor-pointer group hover:bg-white/5 transition-colors"
                >
                    <div className="flex flex-col items-center">
                        <div className="p-4 bg-white/5 rounded-full mb-4 group-hover:bg-twd-red/20 transition-colors">
                            <Camera className="w-8 h-8 text-cat-pink group-hover:text-twd-red transition-colors" />
                        </div>
                        <h3 className="font-display text-3xl text-white">THE MEMORY MUSEUM</h3>
                        <p className="text-cat-pink font-medium">VIEW THE SURVIVAL TIMELINE</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50 group-hover:opacity-100 transition-opacity">
                        {/* Visual Preview */}
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-[3/4] bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                                <div className="w-full h-full bg-gradient-to-tr from-transparent to-cat-pink/10" />
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-gray-500 italic mt-4 group-hover:text-twd-red transition-colors">
                        *Click to access authorized archives*
                    </p>
                </motion.div>
            </Link>

        </section>
    );
}
