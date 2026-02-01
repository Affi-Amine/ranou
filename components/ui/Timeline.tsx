"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_DATA, MemoryNode } from "@/lib/timeline_data";
import { cn } from "@/lib/utils";
import { Circle, Heart, Crosshair } from "lucide-react";

export default function Timeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <div ref={containerRef} className="relative min-h-screen py-20 px-4 max-w-4xl mx-auto">
            {/* Central Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 md:-translate-x-1/2 rounded-full overflow-hidden">
                <motion.div
                    style={{ scaleY: scrollYProgress }}
                    className="absolute top-0 w-full bg-gradient-to-b from-twd-red via-cat-pink to-twd-red origin-top"
                />
            </div>

            <div className="space-y-24 md:space-y-32">
                {TIMELINE_DATA.map((node, index) => (
                    <TimelineNode key={index} node={node} index={index} />
                ))}
            </div>
        </div>
    );
}

function TimelineNode({ node, index }: { node: MemoryNode; index: number }) {
    const isLeft = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className={cn(
                "relative flex flex-col md:flex-row items-center gap-8 md:gap-16",
                !isLeft && "md:flex-row-reverse"
            )}
        >
            {/* Node Marker on Line */}
            <div className="absolute left-4 md:left-1/2 w-4 h-4 md:-translate-x-1/2 flex items-center justify-center z-10">
                <div className={cn(
                    "w-4 h-4 rounded-full border-2 bg-black",
                    node.color === "twd-red" ? "border-twd-red box-shadow-twd-red drop-shadow-[0_0_8px_rgba(115,0,0,0.8)]" :
                        node.color === "cat-pink" ? "border-cat-pink drop-shadow-[0_0_8px_rgba(248,180,217,0.8)]" : "border-white"
                )}>
                    <div className={cn(
                        "w-full h-full rounded-full animate-ping opacity-75",
                        node.color === "twd-red" ? "bg-twd-red" :
                            node.color === "cat-pink" ? "bg-cat-pink" : "bg-white"
                    )} />
                </div>
            </div>

            {/* Content Card */}
            <div className={cn(
                "ml-12 md:ml-0 md:w-1/2 glass-panel p-6 rounded-xl border-l-4 transition-all hover:scale-105 duration-300",
                node.color === "twd-red" ? "border-l-twd-red" :
                    node.color === "cat-pink" ? "border-l-cat-pink" : "border-l-white"
            )}>
                <span className="text-xs font-mono uppercase tracking-widest opacity-60 mb-2 block">
                    {node.date}
                </span>
                <h3 className={cn(
                    "font-display text-2xl mb-3",
                    node.color === "twd-red" ? "text-twd-red" :
                        node.color === "cat-pink" ? "text-cat-pink" : "text-white"
                )}>
                    {node.title}
                </h3>
                <p className="text-gray-300 font-sans text-sm leading-relaxed">
                    {node.description}
                </p>

                {node.title.includes("Marriott") && (
                    <div className="mt-4 flex gap-2">
                        <Crosshair className="w-4 h-4 text-twd-red opacity-50" />
                        <span className="text-xs text-twd-red font-mono">LOCATION SECURED</span>
                    </div>
                )}
            </div>

            {/* Empty space for opposite side */}
            <div className="hidden md:block md:w-1/2" />
        </motion.div>
    );
}
