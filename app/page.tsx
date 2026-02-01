"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SoundManager from "@/components/ui/SoundManager";
import QuestGate from "@/components/ui/QuestGate";
import DailyMap from "@/components/ui/DailyMap";
import RelationshipWrapped from "@/components/ui/RelationshipWrapped";
import ProposalCanvas from "@/components/ui/ProposalCanvas";
import EasterEggManager from "@/components/ui/EasterEggManager";

import { isDayUnlocked } from "@/lib/time";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showProposal, setShowProposal] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Custom Hook or logic to check if it's fully unlocked (Day 14)
  // We can check this once on mount or render.
  const isFullyUnlocked = isDayUnlocked(14);

  useEffect(() => {
    // Check local storage for auth
    const auth = localStorage.getItem("twd-auth");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
    setCheckingAuth(false);

    // Listen for proposal event
    const handleProposal = () => setShowProposal(true);
    window.addEventListener("enter-proposal", handleProposal);
    return () => window.removeEventListener("enter-proposal", handleProposal);
  }, []);

  const handleUnlock = () => {
    setIsAuthenticated(true);
    localStorage.setItem("twd-auth", "true");
  };

  if (checkingAuth) return null; // Or a loader

  return (
    <main className="min-h-screen relative overflow-hidden text-white selection:bg-twd-red selection:text-white pb-20">

      <SoundManager />
      {isFullyUnlocked && <EasterEggManager />}

      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <motion.div
            key="quest"
            exit={{ opacity: 0, y: -20 }}
            className="relative z-10"
          >
            <QuestGate onUnlock={handleUnlock} />
          </motion.div>
        ) : showProposal ? (
          <motion.div
            key="proposal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 pt-20"
          >
            <ProposalCanvas />
            <div className="text-center mt-12 pb-12">
              <button
                onClick={() => setShowProposal(false)}
                className="text-gray-500 hover:text-white text-sm"
              >
                Return to Map
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 space-y-24 py-12"
          >
            <DailyMap />

            {/* ONLY SHOW WRAPPED/STATS ON DAY 14 (VALENTINE'S DAY) */}
            {isFullyUnlocked && <RelationshipWrapped />}

            <footer className="text-center text-gray-600 text-xs font-mono uppercase tracking-widest pb-8">
              Protocol: RED_WALKER // Dev: Minou
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
