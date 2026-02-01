"use client";

import { useState } from "react";
import { RUSSIAN_SENTENCES } from "@/lib/data";
import { isDayUnlocked } from "@/lib/time";
import DayCard from "./DayCard";
import { motion } from "framer-motion";

export default function DailyMap() {
    const [selectedDay, setSelectedDay] = useState<number | null>(null);

    return (
        <div className="max-w-4xl mx-auto p-6 relative">
            {/* Parallax Background Elements */}
            <motion.div
                animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 left-0 w-64 h-64 bg-twd-red/20 blur-[100px] pointer-events-none"
            />
            <motion.div
                animate={{ y: [0, 30, 0], opacity: [0.05, 0.2, 0.05] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-0 right-0 w-96 h-96 bg-cat-pink/10 blur-[120px] pointer-events-none"
            />

            <div className="text-center mb-12 space-y-4 relative z-10">
                <h1 className="font-display text-5xl md:text-7xl text-white tracking-widest uppercase shadow-twd-red drop-shadow-[0_2px_4px_rgba(115,0,0,0.8)]">
                    The Walking Red
                </h1>
                <p className="text-gray-400 font-sans tracking-wide">
                    SURVIVE THE DISTANCE. UNLOCK THE LOVE.
                </p>
            </div>

            <motion.div
                className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.1 }}
            >
                {RUSSIAN_SENTENCES.map((item) => {
                    const unlocked = isDayUnlocked(item.day);

                    return (
                        <DayCard
                            key={item.day}
                            day={item.day}
                            isUnlocked={unlocked}
                            content={item.text}
                            isOpen={selectedDay === item.day}
                            onOpen={() => setSelectedDay(item.day)}
                            onClose={() => setSelectedDay(null)}
                            isProposal={item.day === 14}
                        />
                    );
                })}
            </motion.div>
        </div>
    );
}
