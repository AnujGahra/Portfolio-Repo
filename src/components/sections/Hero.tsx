"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Terminal, ArrowRight, Cpu, HardDrive, Database, Globe, Github, Linkedin, FileDown } from "lucide-react";
import confetti from "canvas-confetti";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [stats, setStats] = useState({ cpu: 12, ram: 44, requestCount: 1042 });
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "GET /api/v1/health - 200 OK - 8ms",
    "POST /api/v1/auth/login - 200 OK - 42ms",
  ]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Track cursor position inside the section container
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // CPU & RAM simulated statistics ticking
  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        cpu: Math.floor(Math.random() * 15) + 5,
        ram: Math.min(Math.max(prev.ram + (Math.random() > 0.5 ? 1 : -1), 40), 55),
        requestCount: prev.requestCount + Math.floor(Math.random() * 3) + 1,
      }));
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Live Server Request Stream
  useEffect(() => {
    const routes = [
      "GET /api/v1/easyair/flights?from=DEL&to=BOM",
      "POST /api/v1/agroconnect/posts/create",
      "GET /api/v1/nextlearn/courses?page=1",
      "PUT /api/v1/attendance/checkin",
      "GET /api/v1/metrics/dashboard",
    ];

    const interval = setInterval(() => {
      const randomRoute = routes[Math.floor(Math.random() * routes.length)];
      const latency = Math.floor(Math.random() * 80) + 15;
      const log = `${Math.random() > 0.15 ? "GET" : "POST"} ${randomRoute} - 200 OK - ${latency}ms`;
      setTerminalLogs((prev) => [...prev.slice(-4), log]);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  const handleCelebrate = () => {
    confetti({
      particleCount: 100,
      spread: 75,
      origin: { y: 0.6 },
      colors: ["#a855f7", "#06b6d4", "#ec4899"],
    });
  };

  if (!mounted) return null;

  // Parallax positions based on normalized mouse coords
  const normX = (mousePos.x / (containerRef.current?.clientWidth || 1920)) - 0.5;
  const normY = (mousePos.y / (containerRef.current?.clientHeight || 1080)) - 0.5;

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
      style={
        {
          "--mouse-x": `${mousePos.x}px`,
          "--mouse-y": `${mousePos.y}px`,
        } as React.CSSProperties
      }
    >
      {/* Grid Mesh Background */}
      <div className="absolute inset-0 grid-mesh opacity-40 pointer-events-none" />

      {/* Mouse Follow Glow Orb */}
      <div className="absolute inset-0 opacity-55 pointer-events-none glow-cursor transition-opacity duration-300" />

      {/* Interactive 3D Parallax Orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 gradient-orb-purple rounded-full blur-3xl pointer-events-none opacity-30 transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${normX * 80}px, ${normY * 80}px, 0)`,
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 gradient-orb-blue rounded-full blur-3xl pointer-events-none opacity-30 transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${normX * -80}px, ${normY * -80}px, 0)`,
        }}
      />

      {/* Interactive Micro-Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <div
          className="absolute w-2 h-2 bg-neon-blue rounded-full opacity-30 blur-[1px] transition-transform duration-500 ease-out"
          style={{
            top: "20%",
            left: "15%",
            transform: `translate3d(${normX * 40}px, ${normY * 40}px, 0)`,
          }}
        />
        <div
          className="absolute w-1.5 h-1.5 bg-neon-purple rounded-full opacity-40 blur-[1px] transition-transform duration-500 ease-out"
          style={{
            top: "70%",
            left: "8%",
            transform: `translate3d(${normX * -50}px, ${normY * -50}px, 0)`,
          }}
        />
        <div
          className="absolute w-2.5 h-2.5 bg-neon-pink rounded-full opacity-20 blur-[2px] transition-transform duration-500 ease-out"
          style={{
            top: "40%",
            left: "85%",
            transform: `translate3d(${normX * 60}px, ${normY * 60}px, 0)`,
          }}
        />
      </div>

      <div className="max-w-6xl w-full mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column */}
        <div className="lg:col-span-7 flex flex-col space-y-8 text-left">
          {/* Availability Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit select-none">
            <span className="w-2.5 h-2.5 rounded-full bg-neon-blue animate-ping" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-400 font-orbitron">
              AVAILABLE FOR ROLES & CONTRACTS
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-orbitron tracking-tight leading-[1.05] text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-500">
            BUILDING SCALABLE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink">
              DIGITAL PRODUCTS
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed font-sans">
            I am a <strong className="text-white">Full Stack Engineer & Creative Technologist</strong> specializing in high-performance backends (<span className="text-neutral-200 font-medium">Spring Boot, Node.js, Express.js</span>) and immersive frontend applications (<span className="text-neutral-200 font-medium">React, Next.js, Tailwind</span>). I construct event-driven microservices designed to scale.
          </p>

          {/* CTA Buttons Row with LinkedIn and GitHub buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-3.5 bg-gradient-to-r from-neon-blue to-neon-purple text-black rounded-xl text-xs uppercase font-extrabold tracking-widest flex items-center justify-center space-x-2 shadow-lg shadow-neon-blue/20 transition-transform active:scale-95 hover:brightness-110 cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="https://drive.google.com/file/d/1LRC3gzyUE_HmYmgU9ufdAvBU3DX1pboX/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCelebrate}
              className="px-6 py-3.5 bg-[#0a0a0c] hover:bg-neutral-900 border border-white/10 hover:border-neon-purple/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] text-white rounded-xl text-xs uppercase font-extrabold tracking-widest transition-all active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <FileDown className="w-4 h-4 text-neon-purple" />
              <span>Download Resume</span>
            </a>

            {/* GitHub Button */}
            <a
              href="https://github.com/anujgahra"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-neutral-300 hover:text-white rounded-xl transition-all active:scale-95 flex items-center justify-center cursor-pointer shadow-lg relative overflow-hidden group"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:scale-110" />
            </a>

            {/* LinkedIn Button */}
            <a
              href="https://linkedin.com/in/anujgahra"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-neutral-300 hover:text-white rounded-xl transition-all active:scale-95 flex items-center justify-center cursor-pointer shadow-lg relative overflow-hidden group"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:scale-110" />
            </a>
          </div>
        </div>

        {/* Right Dashboard Column (with Parallax 3D tilt offset) */}
        <div
          className="lg:col-span-5 relative transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${normX * 25}px, ${normY * 25}px, 0) rotateX(${normY * -10}deg) rotateY(${normX * 10}deg)`,
          }}
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-blue to-neon-purple rounded-2xl blur opacity-30 animate-pulse" />
          <div className="relative glass-panel rounded-2xl p-5 border border-white/10 flex flex-col space-y-4 shadow-2xl font-mono overflow-hidden">
            
            {/* Dashboard Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 select-none">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-neon-blue" />
                <span className="text-[10px] text-neutral-300 font-bold uppercase tracking-wider">
                  ANUJ_MAINFRAME // SYS_STATUS
                </span>
              </div>
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
              </div>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-black/30 border border-white/5 rounded-xl p-3 flex flex-col space-y-1">
                <div className="flex items-center justify-between text-neutral-500">
                  <span>CPU LOAD</span>
                  <Cpu className="w-3.5 h-3.5 text-neon-blue" />
                </div>
                <span className="text-base font-bold text-white font-orbitron">{stats.cpu}%</span>
              </div>

              <div className="bg-black/30 border border-white/5 rounded-xl p-3 flex flex-col space-y-1">
                <div className="flex items-center justify-between text-neutral-500">
                  <span>RAM USAGE</span>
                  <HardDrive className="w-3.5 h-3.5 text-neon-purple" />
                </div>
                <span className="text-base font-bold text-white font-orbitron">{stats.ram}%</span>
              </div>

              <div className="bg-black/30 border border-white/5 rounded-xl p-3 flex flex-col space-y-1">
                <div className="flex items-center justify-between text-neutral-500">
                  <span>DB CLUSTERS</span>
                  <Database className="w-3.5 h-3.5 text-neon-pink" />
                </div>
                <span className="text-base font-bold text-white font-orbitron">2 ACTIVE</span>
              </div>

              <div className="bg-black/30 border border-white/5 rounded-xl p-3 flex flex-col space-y-1">
                <div className="flex items-center justify-between text-neutral-500">
                  <span>REQ COUNT</span>
                  <Globe className="w-3.5 h-3.5 text-green-500" />
                </div>
                <span className="text-base font-bold text-white font-orbitron">{stats.requestCount}</span>
              </div>
            </div>

            {/* Console Log Sub-panel */}
            <div className="bg-[#050507] border border-white/5 rounded-xl p-3.5 flex-1 h-36 flex flex-col justify-end text-[10px] space-y-1.5 overflow-hidden text-neutral-400 select-none">
              <div className="text-neutral-600 border-b border-white/5 pb-1 uppercase tracking-wider font-bold mb-1">
                Live REST Server Stream:
              </div>
              {terminalLogs.map((log, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-neon-blue font-semibold mr-2">{log.split(" - ")[0]}</span>
                  <span className="text-neutral-500 text-[9px]">{log.split(" - ")[2]}</span>
                </div>
              ))}
            </div>

            {/* Micro Indicator bar */}
            <div className="flex items-center justify-between text-[9px] text-neutral-500 border-t border-white/5 pt-3">
              <span>DEPLOYMENT: LOCAL_DOCKER</span>
              <span className="text-neon-blue animate-pulse">● ENGINE OPERATIONAL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
