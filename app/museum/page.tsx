"use client";

import Timeline from "@/components/ui/Timeline";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function MuseumPage() {
    return (
        <main className="min-h-screen bg-twd-black text-white selection:bg-twd-red selection:text-white relative overflow-x-hidden">
            {/* Global Texture Overlay */}
            <div className="fixed inset-0 twd-texture z-50 pointer-events-none opacity-40 mix-blend-overlay" />

            <div className="fixed top-6 left-6 z-40">
                <Link href="/" className="glass-panel p-3 rounded-full hover:bg-white/10 transition-colors inline-flex items-center gap-2 group text-sm font-bold text-gray-400 hover:text-white">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    RETURN TO BASE
                </Link>
            </div>

            <div className="text-center pt-24 pb-8 space-y-4 px-4 relative z-10">
                <h1 className="font-display text-5xl md:text-7xl text-twd-red tracking-widest uppercase">
                    The Survival Log
                </h1>
                <p className="text-gray-500 font-mono text-sm max-w-xl mx-auto">
                    [ACCESS GRANTED: MINOU_ARCHIVE_V2] <br />
                    Tracking the signal from Day 0 to Present.
                </p>
            </div>

            <Timeline />
        </main>
    );
}
