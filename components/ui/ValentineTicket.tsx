"use client";

import { motion } from "framer-motion";
import { QrCode, Ticket } from "lucide-react";

export default function ValentineTicket() {
    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="relative max-w-sm mx-auto bg-[#eaddcf] text-black rounded-xl overflow-hidden shadow-2xl skew-x-1"
        >
            {/* Ripped Edge Effect Top */}
            <div className="absolute top-0 left-0 w-full h-4 bg-twd-black" style={{ clipPath: "polygon(0% 0%, 5% 100%, 10% 0%, 15% 100%, 20% 0%, 25% 100%, 30% 0%, 35% 100%, 40% 0%, 45% 100%, 50% 0%, 55% 100%, 60% 0%, 65% 100%, 70% 0%, 75% 100%, 80% 0%, 85% 100%, 90% 0%, 95% 100%, 100% 0%)" }}></div>

            <div className="p-8 pt-12 space-y-6 border-b-2 border-dashed border-gray-400">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="font-display text-3xl text-twd-red tracking-widest">SURVIVAL PASS</h2>
                        <p className="font-mono text-xs text-gray-600">CLASS: PRIORITY CLASS ALPHA</p>
                    </div>
                    <Ticket className="w-8 h-8 text-twd-red" />
                </div>

                <div className="space-y-4 font-mono text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-500">MISSION</span>
                        <span className="font-bold">VALENTINE'S DINNER</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">OPERATIVE</span>
                        <span className="font-bold">RANOU</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">DATE</span>
                        <span className="font-bold">FEB 14, 2026</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">TIME</span>
                        <span className="font-bold">20:00 HOURS</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">LOCATION</span>
                        <span className="font-bold bg-black text-white px-1">[REDACTED]</span>
                    </div>
                </div>
            </div>

            <div className="p-6 flex items-center justify-between bg-[#d8cbbd]">
                <div className="text-xs font-mono text-gray-600 space-y-1">
                    <p>AUTH: MINOU_SIG_V1</p>
                    <p>ID: 8392-LOVE-99</p>
                </div>
                <QrCode className="w-12 h-12 opacity-80" />
            </div>

        </motion.div>
    );
}
