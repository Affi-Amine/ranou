"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import ValentineTicket from "./ValentineTicket";

export default function ProposalCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
    const [yesPressed, setYesPressed] = useState(false);

    // Smart No Logic
    const [noScale, setNoScale] = useState(1);
    const [noAttempts, setNoAttempts] = useState(0);
    const [noBroken, setNoBroken] = useState(false);

    // Scratch-off Logic
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Set canvas size
        const resize = () => {
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;

                if (!isRevealed) {
                    ctx.fillStyle = "#1a1a1a"; // Dark scratch layer
                    ctx.fillRect(0, 0, canvas.width, canvas.height);

                    ctx.font = "20px Inter, sans-serif";
                    ctx.fillStyle = "#333";
                    ctx.textAlign = "center";
                    ctx.textBaseline = "middle";
                    ctx.fillText("SCRATCH TO REVEAL", canvas.width / 2, canvas.height / 2);
                }
            }
        };

        resize();
        window.addEventListener("resize", resize);

        let isDrawing = false;

        const getPos = (e: MouseEvent | TouchEvent) => {
            const rect = canvas.getBoundingClientRect();
            const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
            const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
            return {
                x: clientX - rect.left,
                y: clientY - rect.top,
            };
        };

        const scratch = (e: MouseEvent | TouchEvent) => {
            if (!isDrawing) return;
            e.preventDefault();
            const { x, y } = getPos(e);

            ctx.globalCompositeOperation = "destination-out";
            ctx.beginPath();
            ctx.arc(x, y, 30, 0, Math.PI * 2);
            ctx.fill();

            // Simple check to see if enough is revealed could go here
        };

        const start = () => { isDrawing = true; };
        const end = () => { isDrawing = false; };

        canvas.addEventListener("mousedown", start);
        canvas.addEventListener("mousemove", scratch);
        canvas.addEventListener("mouseup", end);
        canvas.addEventListener("mouseleave", end);

        canvas.addEventListener("touchstart", start);
        canvas.addEventListener("touchmove", scratch);
        canvas.addEventListener("touchend", end);

        return () => {
            window.removeEventListener("resize", resize);
            canvas.removeEventListener("mousedown", start);
            canvas.removeEventListener("mousemove", scratch);
            canvas.removeEventListener("mouseup", end);
            canvas.removeEventListener("mouseleave", end);
            canvas.removeEventListener("touchstart", start);
            canvas.removeEventListener("touchmove", scratch);
            canvas.removeEventListener("touchend", end);
        };
    }, [isRevealed]);

    // Moving No Button Logic
    const handleNoInteraction = () => {
        if (noBroken) return;

        setNoAttempts(prev => prev + 1);

        // Scale down
        const newScale = Math.max(0, 1 - (noAttempts + 1) * 0.2);
        setNoScale(newScale);

        if (newScale === 0) {
            setNoBroken(true);
            return;
        }

        if (!containerRef.current) return;
        const maxX = containerRef.current.clientWidth - 100;
        const maxY = containerRef.current.clientHeight - 50;

        const newX = Math.random() * maxX - maxX / 2;
        const newY = Math.random() * maxY - maxY / 2;

        setNoBtnPosition({ x: newX, y: newY });
    };

    const handleYes = () => {
        setYesPressed(true);
        confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#730000', '#F8B4D9', '#FFFFFF']
        });

        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    };

    if (yesPressed) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-in fade-in zoom-in duration-1000">
                <ValentineTicket />
                <div className="text-center space-y-2">
                    <h1 className="font-display text-4xl text-white">MISSION CONFIRMED</h1>
                    <p className="font-sans text-gray-400">See you at 20:00 hours.</p>
                </div>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="relative w-full max-w-2xl mx-auto p-4 min-h-[600px] flex flex-col items-center justify-center">

            {/* Underlying Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-12 z-0 p-8 glass-panel rounded-3xl">
                <h2 className="font-display text-4xl text-white text-center leading-relaxed">
                    Ты женщина моей мечты. <br />
                    <span className="text-twd-red">Будешь ли ты моим Валентином?</span>
                </h2>

                <div className="flex items-center gap-8 relative w-full justify-center min-h-[80px]">
                    <button
                        onClick={handleYes}
                        className="bg-twd-red text-white font-bold py-4 px-12 rounded-full text-xl hover:bg-red-700 hover:scale-110 transition-all shadow-lg shadow-twd-red/50 z-20"
                    >
                        YES
                    </button>

                    {!noBroken ? (
                        <motion.button
                            animate={{ x: noBtnPosition.x, y: noBtnPosition.y, scale: noScale }}
                            onMouseEnter={handleNoInteraction}
                            onTouchStart={handleNoInteraction}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="bg-gray-800 text-gray-400 font-bold py-4 px-12 rounded-full text-xl hover:bg-gray-700 relative z-20"
                        >
                            NO
                        </motion.button>
                    ) : (
                        <div className="absolute right-0 text-twd-red font-mono text-xs animate-pulse">
                            ERROR: OPTION_DESTROYED
                        </div>
                    )}
                </div>
            </div>

            {/* Scratch Layer */}
            {!isRevealed && (
                <canvas
                    ref={canvasRef}
                    className={cn(
                        "absolute inset-0 w-full h-full cursor-crosshair rounded-3xl z-10 touch-none",
                    )}
                />
            )}

            {/* Reveal Button (Cheat code / Fallback) */}
            {!isRevealed && (
                <button
                    onClick={() => {
                        const canvas = canvasRef.current;
                        if (canvas) {
                            const ctx = canvas.getContext("2d");
                            ctx?.clearRect(0, 0, canvas.width, canvas.height);
                            setIsRevealed(true);
                        }
                    }}
                    className="absolute bottom-4 text-xs text-gray-600 hover:text-white transition-colors z-20"
                >
                    [ FORCE REVEAL ]
                </button>
            )}

        </div>
    );
}
