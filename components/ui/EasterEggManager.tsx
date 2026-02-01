"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { usePathname } from "next/navigation";

const KONAMI_CODE = [
    "ArrowUp", "ArrowUp",
    "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight",
    "ArrowLeft", "ArrowRight",
    "b", "a"
];

export default function EasterEggManager() {
    const [inputSequence, setInputSequence] = useState<string[]>([]);
    const pathname = usePathname();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            setInputSequence((prev) => {
                const next = [...prev, e.key];
                // Keep only last N keys
                if (next.length > KONAMI_CODE.length) {
                    next.shift();
                }
                return next;
            });
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    useEffect(() => {
        const isMatch = KONAMI_CODE.every((key, index) => key === inputSequence[index]);
        if (isMatch && inputSequence.length === KONAMI_CODE.length) {
            triggerKonamiEffect();
            setInputSequence([]); // Reset
        }
    }, [inputSequence]);

    const triggerKonamiEffect = () => {
        // 1. Confetti
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        // 2. Alert/Toast
        alert("CHEAT CODE ACTIVATED: UNLIMITED LOVE MODE ENABLED ❤️");

        // 3. Audio (Simulated)
        // const audio = new Audio("/audio/achievement.mp3");
        // audio.play().catch(e => console.log("Audio play failed", e));
    };

    return null; // Logic only component
}
