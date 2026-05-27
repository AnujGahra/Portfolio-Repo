"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Database, Network, ShieldAlert, Layers } from "lucide-react";

interface NodeDetails {
  title: string;
  role: string;
  tech: string;
  details: string;
}

const NODES_DATA: Record<string, NodeDetails> = {
  client: {
    title: "Client Layer (Next.js)",
    role: "User interface & state management",
    tech: "Next.js App Router, Framer Motion, Tailwind",
    details: "Handles page routing, user inputs, and local session management. Sends stateless HTTPS requests to the API Gateway with JWT tokens attached in header authorization.",
  },
  gateway: {
    title: "API Gateway",
    role: "Request routing & security firewall",
    tech: "Spring Cloud Gateway, JWT authentication filters",
    details: "Authenticates incoming requests, validates signature of JWT tokens, and routes endpoints to specific microservices, preventing direct database exposure.",
  },
  springboot: {
    title: "Java Spring Boot Services",
    role: "Business logic and API endpoint controllers",
    tech: "Java, Spring Boot, Spring Security, Hibernate",
    details: "Processes domain workflows (healthcare intake parsing, bug workflow pipeline, and database index queries) in decoupled threads.",
  },
  redis: {
    title: "Redis Cache Layer",
    role: "In-memory database caching",
    tech: "Redis Key-Value store",
    details: "Intercepts frequent reads (e.g., doctor lists, user sessions) to reduce main SQL query loads, achieving low-latency sub-5ms responses.",
  },
  postgres: {
    title: "PostgreSQL Primary Database",
    role: "Persistent transactional storage",
    tech: "PostgreSQL with optimized B-Tree Indexes",
    details: "Maintains relational schema constraints, index ranges, and ACID compliance for core records (tickets, clinic calendars, check-in sheets).",
  },
};

export default function SystemDesign() {
  const [activeNode, setActiveNode] = useState<keyof typeof NODES_DATA>("client");

  return (
    <section id="architecture" className="relative py-28 overflow-hidden bg-black/40">
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-blue font-orbitron">
            // ARCHITECTURE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-orbitron text-white mt-1 tracking-tight">
            SYSTEM ARCHITECTURE & CI/CD
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-blue to-neon-purple mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Animated SVG Pipeline */}
          <div className="lg:col-span-7 flex flex-col justify-center bg-black/40 border border-white/5 p-6 rounded-2xl relative">
            <div className="absolute top-4 left-4 flex items-center space-x-2 text-[10px] text-neutral-500 font-mono">
              <Network className="w-3.5 h-3.5 text-neon-blue" />
              <span>LIVE SYSTEM FLOW PIPELINE (TAP NODES TO DETAIL)</span>
            </div>

            {/* SVG Pipeline */}
            <div className="w-full aspect-[4/3] min-h-[300px] flex items-center justify-center pt-8">
              <svg viewBox="0 0 600 400" className="w-full h-full font-mono select-none">
                <defs>
                  {/* Glowing filter */}
                  <filter id="glow-svg" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* ANIMATED PIPELINE PATHS */}
                {/* Client -> Gateway */}
                <path
                  d="M 120 200 L 240 200"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="3"
                />
                <path
                  d="M 120 200 L 240 200"
                  stroke="#06b6d4"
                  strokeWidth="2"
                  strokeDasharray="8, 12"
                  className="animate-[dash_2s_linear_infinite]"
                  style={{ strokeDashoffset: 100 }}
                />

                {/* Gateway -> Spring Boot */}
                <path
                  d="M 300 200 L 420 200"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="3"
                />
                <path
                  d="M 300 200 L 420 200"
                  stroke="#a855f7"
                  strokeWidth="2"
                  strokeDasharray="8, 12"
                  className="animate-[dash_2s_linear_infinite]"
                  style={{ strokeDashoffset: 100 }}
                />

                {/* Spring Boot -> Redis */}
                <path
                  d="M 480 180 L 480 110 L 440 110"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="3"
                  fill="none"
                />
                <path
                  d="M 480 180 L 480 110 L 440 110"
                  stroke="#ec4899"
                  strokeWidth="2"
                  strokeDasharray="6, 10"
                  fill="none"
                  className="animate-[dash_3s_linear_infinite]"
                  style={{ strokeDashoffset: 100 }}
                />

                {/* Spring Boot -> Postgres */}
                <path
                  d="M 480 220 L 480 290 L 440 290"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="3"
                  fill="none"
                />
                <path
                  d="M 480 220 L 480 290 L 440 290"
                  stroke="#22c55e"
                  strokeWidth="2"
                  strokeDasharray="6, 10"
                  fill="none"
                  className="animate-[dash_3s_linear_infinite]"
                  style={{ strokeDashoffset: 100 }}
                />

                {/* SVG NODES */}
                {/* Client Node */}
                <g
                  className="cursor-pointer"
                  onClick={() => setActiveNode("client")}
                >
                  <rect
                    x="20"
                    y="160"
                    width="100"
                    height="80"
                    rx="12"
                    fill="#050505"
                    stroke={activeNode === "client" ? "#06b6d4" : "rgba(255,255,255,0.12)"}
                    strokeWidth="1.5"
                    filter={activeNode === "client" ? "url(#glow-svg)" : ""}
                  />
                  <text x="70" y="195" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">Next.js</text>
                  <text x="70" y="215" textAnchor="middle" fill="#06b6d4" fontSize="8" letterSpacing="1">CLIENT</text>
                </g>

                {/* Gateway Node */}
                <g
                  className="cursor-pointer"
                  onClick={() => setActiveNode("gateway")}
                >
                  <rect
                    x="200"
                    y="160"
                    width="100"
                    height="80"
                    rx="12"
                    fill="#050505"
                    stroke={activeNode === "gateway" ? "#a855f7" : "rgba(255,255,255,0.12)"}
                    strokeWidth="1.5"
                    filter={activeNode === "gateway" ? "url(#glow-svg)" : ""}
                  />
                  <text x="250" y="195" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">Gateway</text>
                  <text x="250" y="215" textAnchor="middle" fill="#a855f7" fontSize="8" letterSpacing="1">API_GW</text>
                </g>

                {/* Spring Boot Node */}
                <g
                  className="cursor-pointer"
                  onClick={() => setActiveNode("springboot")}
                >
                  <rect
                    x="380"
                    y="160"
                    width="100"
                    height="80"
                    rx="12"
                    fill="#050505"
                    stroke={activeNode === "springboot" ? "#ec4899" : "rgba(255,255,255,0.12)"}
                    strokeWidth="1.5"
                    filter={activeNode === "springboot" ? "url(#glow-svg)" : ""}
                  />
                  <text x="430" y="195" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">Spring Boot</text>
                  <text x="430" y="215" textAnchor="middle" fill="#ec4899" fontSize="8" letterSpacing="1">BACKEND</text>
                </g>

                {/* Redis Node */}
                <g
                  className="cursor-pointer"
                  onClick={() => setActiveNode("redis")}
                >
                  <rect
                    x="340"
                    y="80"
                    width="100"
                    height="60"
                    rx="12"
                    fill="#050505"
                    stroke={activeNode === "redis" ? "#ec4899" : "rgba(255,255,255,0.12)"}
                    strokeWidth="1.5"
                    filter={activeNode === "redis" ? "url(#glow-svg)" : ""}
                  />
                  <text x="390" y="110" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">Redis</text>
                  <text x="390" y="125" textAnchor="middle" fill="#ec4899" fontSize="8" letterSpacing="1">CACHE</text>
                </g>

                {/* PostgreSQL Node */}
                <g
                  className="cursor-pointer"
                  onClick={() => setActiveNode("postgres")}
                >
                  <rect
                    x="340"
                    y="260"
                    width="100"
                    height="60"
                    rx="12"
                    fill="#050505"
                    stroke={activeNode === "postgres" ? "#22c55e" : "rgba(255,255,255,0.12)"}
                    strokeWidth="1.5"
                    filter={activeNode === "postgres" ? "url(#glow-svg)" : ""}
                  />
                  <text x="390" y="290" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">PostgreSQL</text>
                  <text x="390" y="305" textAnchor="middle" fill="#22c55e" fontSize="8" letterSpacing="1">DATABASE</text>
                </g>
              </svg>
            </div>
            
            {/* Inline CSS animation for request pulse flow */}
            <style jsx>{`
              @keyframes dash {
                to {
                  stroke-dashoffset: 0;
                }
              }
            `}</style>
          </div>

          {/* Right Side: Active Node Details Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
            <div className="relative bg-[#0a0a0c]/60 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-md text-left flex-1 flex flex-col justify-center min-h-[220px]">
              
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-white/5 rounded-xl border border-white/5 text-neon-blue">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-wider">
                    {NODES_DATA[activeNode].title}
                  </h3>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">
                    {NODES_DATA[activeNode].role}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-neutral-400 font-sans leading-relaxed">
                <div>
                  <strong className="text-white block uppercase text-[10px] font-orbitron tracking-widest mb-1">
                    Technologies
                  </strong>
                  <span className="px-2.5 py-1 bg-white/5 border border-white/5 rounded font-mono text-[10px] text-neutral-300">
                    {NODES_DATA[activeNode].tech}
                  </span>
                </div>

                <div>
                  <strong className="text-white block uppercase text-[10px] font-orbitron tracking-widest mb-1">
                    Functionality & Communication
                  </strong>
                  <p>{NODES_DATA[activeNode].details}</p>
                </div>
              </div>
            </div>

            {/* Microservice and containerization highlights */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/5 rounded-xl p-4 text-left font-mono">
                <div className="flex items-center space-x-2 text-[10px] text-neon-purple font-bold uppercase tracking-wider mb-2">
                  <Cpu className="w-4 h-4" />
                  <span>DOCKER DEV</span>
                </div>
                <p className="text-[10px] text-neutral-400 leading-relaxed">
                  All microservices are isolated inside optimized Docker files to guarantee fast startup times.
                </p>
              </div>

              <div className="bg-white/5 border border-white/5 rounded-xl p-4 text-left font-mono">
                <div className="flex items-center space-x-2 text-[10px] text-neon-pink font-bold uppercase tracking-wider mb-2">
                  <ShieldAlert className="w-4 h-4" />
                  <span>CI/CD PIPELINE</span>
                </div>
                <p className="text-[10px] text-neutral-400 leading-relaxed">
                  Automated validation testing gates execute code checks, assuring REST safety before production.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
