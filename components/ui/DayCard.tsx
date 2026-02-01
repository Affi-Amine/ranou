"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Lock, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface DayCardProps {
    day: number;
    isUnlocked: boolean;
    content: string;
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
    isProposal?: boolean;
}

export default function DayCard({
    day,
    isUnlocked,
    content,
    isOpen,
    onOpen,
    onClose,
    isProposal = false,
}: DayCardProps) {
    return (
        <>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={isUnlocked ? onOpen : undefined}
                className={cn(
                    "relative aspect-square rounded-xl flex items-center justify-center border transition-all duration-300",
                    isUnlocked
                        ? "border-twd-red/50 bg-twd-red/10 hover:bg-twd-red/20 cursor-pointer shadow-[0_0_15px_rgba(115,0,0,0.3)]"
                        : "border-white/5 bg-black/40 cursor-not-allowed grayscale opacity-70"
                )}
            >
                {isUnlocked ? (
                    <div className="text-twd-red font-display text-4xl">{day}</div>
                ) : (
                    <Lock className="text-gray-600 w-6 h-6" />
                )}

                {/* Blood splatter effect for unlocked days */}
                {isUnlocked && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 opacity-60 pointer-events-none">
                        <svg viewBox="0 0 100 100" fill="#730000">
                            <path d="M40 0 C50 10, 60 0, 70 10 C60 20, 80 30, 70 40 C60 50, 50 40, 40 50 C30 40, 20 50, 10 40 C20 30, 10 20, 20 10 C30 0, 40 10, 40 0 Z" />
                        </svg>
                    </div>
                )}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />

                        <motion.div
                            layoutId={`day-${day}`}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a] shadow-2xl"
                        >
                            {/* Hot pink accent for 'Black Cat' interior energy */}
                            <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-twd-red/10 via-transparent to-cat-pink/5" />

                            <div className="p-8 text-center space-y-6 relative z-10">
                                <div className="flex justify-center">
                                    <Heart className="w-12 h-12 text-twd-red animate-pulse" fill="#730000" />
                                </div>

                                <h2 className="font-display text-4xl text-white">Day {day}</h2>

                                <div className="py-8">
                                    <p className="font-sans text-xl md:text-2xl italic text-gray-200 leading-relaxed font-light">
                                        "{content}"
                                    </p>
                                </div>

                                {isProposal && (
                                    <button
                                        onClick={() => window.dispatchEvent(new CustomEvent("enter-proposal"))}
                                        className="mt-6 w-full p-4 rounded-lg bg-twd-red hover:bg-red-700 text-white font-bold tracking-widest uppercase transition-colors shadow-lg shadow-twd-red/30 animate-pulse"
                                    >
                                        ENTER THE FINAL CHAPTER
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
