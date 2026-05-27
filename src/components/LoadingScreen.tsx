"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [visible, setVisible] = useState(true);

  const mockLogs = [
    "Establishing secure connection to PORT_PROFILE...",
    "Loading kernel system variables...",
    "Initializing Java Virtual Machine & Spring Boot engine...",
    "Syncing PostgreSQL & Redis database clusters...",
    "Mounting React & Next.js client components...",
    "Deploying local Docker containers...",
    "Spawning AI Agent interface...",
    "Boot sequence completed. Launching ANUJ_KUMAR.EXE...",
  ];

  useEffect(() => {
    // Increment progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        const step = Math.floor(Math.random() * 8) + 4; // increment randomly
        return Math.min(prev + step, 100);
      });
    }, 80);

    // Print logs
    let logIndex = 0;
    const logInterval = setInterval(() => {
      if (logIndex < mockLogs.length) {
        setLogs((prev) => [...prev, mockLogs[logIndex]]);
        logIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 250);

    return () => {
      clearInterval(progressInterval);
      clearInterval(logInterval);
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setVisible(false);
        // Delay onComplete to match fade out animation
        setTimeout(onComplete, 800);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] p-6 font-mono scanline"
        >
          {/* Animated Background Mesh */}
          <div className="absolute inset-0 grid-mesh opacity-30 pointer-events-none" />

          {/* Glowing Radial Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.08)_0%,transparent_70%)] pointer-events-none" />

          <div className="w-full max-w-xl flex flex-col space-y-6 relative z-10">
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between border-b border-glass-border pb-3 text-xs text-neutral-500">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500/40" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/40" />
                <span className="w-3 h-3 rounded-full bg-green-500/40" />
              </div>
              <div>SESSION: ANUJ_KUMAR_v2.0</div>
            </div>

            {/* Terminal Console Logs */}
            <div className="h-48 overflow-y-auto space-y-1.5 text-xs text-neutral-400 select-none scrollbar-thin">
              {logs.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-start"
                >
                  <span className="text-neon-blue mr-2">›</span>
                  <span>{log}</span>
                </motion.div>
              ))}
            </div>

            {/* Core Initializing Tag */}
            <div className="flex flex-col space-y-2 mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-400 font-orbitron font-semibold tracking-widest uppercase">
                  {progress < 100 ? "System Initializing..." : "ANUJ_KUMAR.EXE Ready"}
                </span>
                <span className="text-neon-purple font-semibold">{progress}%</span>
              </div>

              {/* Progress Bar Container */}
              <div className="h-[4px] w-full bg-neutral-900 rounded-full overflow-hidden border border-white/5 relative">
                <motion.div
                  className="h-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>

            {/* Subtext info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center pt-4"
            >
              <h1 className="text-lg font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400 tracking-wider">
                ANUJ KUMAR
              </h1>
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest mt-1">
                Full Stack Engineer & AI Systems Architect
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
