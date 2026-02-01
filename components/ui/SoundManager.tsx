"use client";

import { useEffect, useRef, useState } from "react";
import { Disc, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

export default function SoundManager() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);

    useEffect(() => {
        // Attempt autoplay on mount (muted)
        if (audioRef.current) {
            audioRef.current.volume = 0.5;
            audioRef.current.play().catch(() => {
                // Autoplay failed (expected if not muted interactions)
                console.log("Autoplay blocked, waiting for interaction");
            });
        }

        const handleInteraction = () => {
            if (audioRef.current && isMuted) {
                // User interacted, we can maybe unmute or ensure playing? 
                // Actually, strict browsers require explicit action to unmute context.
                // We'll leave it to the toggle button for explicit unmute.
            }
        };

        window.addEventListener("click", handleInteraction);
        return () => window.removeEventListener("click", handleInteraction);
    }, [isMuted]);

    const toggleSound = () => {
        if (!audioRef.current) return;

        if (isMuted) {
            audioRef.current.muted = false;
            audioRef.current.play();
            setIsMuted(false);
            setIsPlaying(true);
        } else {
            audioRef.current.muted = true;
            setIsMuted(true);
        }
    };

    return (
        <div className="fixed bottom-4 left-4 z-50 flex items-center gap-3">
            {/* Vinyl Record Animation */}
            <motion.div
                animate={{ rotate: isPlaying && !isMuted ? 360 : 0 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="relative w-12 h-12 rounded-full border-2 border-white/10 bg-black/80 flex items-center justify-center overflow-hidden"
            >
                <div className="absolute inset-0 bg-[repeating-radial-gradient(#333, #333 2px, #111 3px, #111 4px)] rounded-full opacity-50" />
                <div className="w-4 h-4 rounded-full bg-twd-red z-10" />
                <Disc className="w-full h-full text-white/20 absolute" />
            </motion.div>

            <button
                onClick={toggleSound}
                className="glass-panel p-3 rounded-full hover:bg-white/10 transition-colors text-twd-red"
            >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>

            <audio
                ref={audioRef}
                src="/audio/innerbloom.mp3" // Placeholder
                loop
                muted={true} // Start muted
                onError={(e) => {
                    console.error("Audio failed to load:", e);
                    setIsPlaying(false);
                    // Optional: Visual indicator that audio is missing
                }}
            />
        </div>
    );
}
