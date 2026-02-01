"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock } from "lucide-react";
import { cn } from "@/lib/utils";
import { TRIVIA_ANSWERS } from "@/lib/data";

interface QuestGateProps {
    onUnlock: () => void;
}

export default function QuestGate({ onUnlock }: QuestGateProps) {
    const [q1, setQ1] = useState("");
    const [q2, setQ2] = useState("");
    const [error, setError] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const isQ1Correct = q1.trim() === TRIVIA_ANSWERS.q1;
        const isQ2Correct = TRIVIA_ANSWERS.q2.some((ans) =>
            q2.toLowerCase().trim().includes(ans)
        );

        if (isQ1Correct && isQ2Correct) {
            onUnlock();
        } else {
            setError(true);
            setTimeout(() => setError(false), 500); // Reset for animation
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-md"
            >
                <motion.div
                    animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                    transition={{ duration: 0.4 }}
                    className="glass-panel p-8 rounded-2xl space-y-6"
                >
                    <div className="text-center space-y-2">
                        <div className="flex justify-center mb-4">
                            <div className="p-4 rounded-full bg-white/5 border border-white/10">
                                <Lock className="w-8 h-8 text-twd-red" />
                            </div>
                        </div>
                        <h1 className="font-display text-3xl tracking-widest text-twd-red">
                            PROVE IT'S YOU
                        </h1>
                        <p className="text-sm text-gray-400 font-sans">
                            Answer the questions to enter user [MINOU] memory bank.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gray-500">
                                Security Question 1
                            </label>
                            <input
                                type="text"
                                placeholder="Hotel Ramzi stars?"
                                value={q1}
                                onChange={(e) => setQ1(e.target.value)}
                                className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-twd-red transition-colors"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gray-500">
                                Security Question 2
                            </label>
                            <input
                                type="text"
                                placeholder="Properties we are buying?"
                                value={q2}
                                onChange={(e) => setQ2(e.target.value)}
                                className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-twd-red transition-colors"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-twd-red/80 hover:bg-twd-red text-white font-bold py-3 mt-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                            <Unlock size={18} />
                            AUTHENTICATE
                        </button>
                    </form>
                </motion.div>
            </motion.div>
        </div>
    );
}
