"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate, useMotionValueEvent, MotionValue } from "framer-motion";
import { Github, ExternalLink, Activity, Users, GraduationCap } from "lucide-react";

interface Project {
  id: string;
  name: string;
  category: string;
  description: string[];
  tech: string[];
  github: string;
  live: string;
  visual: React.ReactNode;
}

const useProjectTransforms = (
  index: number,
  total: number,
  scrollYProgress: MotionValue<number>
) => {
  const S = 1 / total;
  const T = 0.12; // transition window size

  const entryStart = Math.max(0, index * S - T / 2);
  const entryEnd = Math.min(1, index * S + T / 2);
  const exitStart = Math.max(0, (index + 1) * S - T / 2);
  const exitEnd = Math.min(1, (index + 1) * S + T / 2);

  let input: number[];
  let scaleOutput: number[];
  let opacityOutput: number[];
  let yOutput: number[];
  let blurOutput: number[];

  if (index === 0) {
    input = [0, exitStart, exitEnd];
    scaleOutput = [1, 1, 0.85];
    opacityOutput = [1, 1, 0];
    yOutput = [0, 0, -80];
    blurOutput = [0, 0, 12];
  } else if (index === total - 1) {
    input = [entryStart, entryEnd, 0.92, 1.0];
    scaleOutput = [0.85, 1, 1, 0.85];
    opacityOutput = [0, 1, 1, 0];
    yOutput = [80, 0, 0, -80];
    blurOutput = [12, 0, 0, 12];
  } else {
    input = [entryStart, entryEnd, exitStart, exitEnd];
    scaleOutput = [0.85, 1, 1, 0.85];
    opacityOutput = [0, 1, 1, 0];
    yOutput = [80, 0, 0, -80];
    blurOutput = [12, 0, 0, 12];
  }

  const scale = useTransform(scrollYProgress, input, scaleOutput);
  const opacity = useTransform(scrollYProgress, input, opacityOutput);
  const y = useTransform(scrollYProgress, input, yOutput);
  const blurVal = useTransform(scrollYProgress, input, blurOutput);

  return { scale, opacity, y, blurVal };
};

function ProjectCardInfo({ proj }: { proj: Project }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative p-6 sm:p-8 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md overflow-hidden group shadow-2xl transition-all duration-300 hover:border-white/20"
    >
      <motion.div
        className="absolute -inset-px rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(6, 182, 212, 0.15), transparent 80%)`,
        }}
      />

      <span className="text-[10px] font-bold font-orbitron text-neutral-500 uppercase tracking-widest">
        {proj.category}
      </span>

      <h3 className="text-xl sm:text-2xl font-bold font-orbitron text-white tracking-tight leading-tight mt-1.5">
        {proj.name}
      </h3>

      <div className="flex flex-wrap gap-2 pt-2">
        {proj.tech.map((t, idx) => (
          <span
            key={idx}
            className="px-2.5 py-1 bg-white/5 border border-white/5 text-[9px] font-bold uppercase tracking-wider text-neutral-400 rounded-md font-orbitron"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="space-y-3 pt-4 text-xs text-neutral-400 leading-relaxed font-sans">
        {proj.description.map((bullet, idx) => (
          <div key={idx} className="flex items-start space-x-2">
            <span className="text-neon-blue mt-1.5 shrink-0 block w-1.5 h-1.5 bg-neon-blue rounded-full" />
            <p>{bullet}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center space-x-6 pt-6 text-xs font-bold font-orbitron uppercase tracking-wider">
        <a
          href={proj.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <Github className="w-4.5 h-4.5" />
          <span>Source Code</span>
        </a>

        <a
          href={proj.live}
          className="flex items-center space-x-1.5 text-neon-blue hover:text-white transition-colors cursor-pointer"
        >
          <ExternalLink className="w-4.5 h-4.5" />
          <span>Live Demo</span>
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const projects: Project[] = [
    {
      id: "easyair",
      name: "EasyAir Travels",
      category: "Event-Driven Airline Microservices Platform",
      description: [
        "Architected an event-driven airline booking framework utilizing Apache Kafka streams.",
        "Engineered low-latency seat selection matrices and quick flight-search routing.",
        "Implemented intelligent Redis caching keys, boosting data query performance by 40%.",
        "Integrated transactional workflows for Razorpay and Stripe gateways, managing secure checkouts.",
        "Strengthened system boundaries using Spring Security with JWT and Role-Based Access Control (RBAC).",
      ],
      tech: ["Spring Boot", "React", "Docker", "Kafka", "Redis", "MySQL", "JWT"],
      github: "https://github.com/anujgahra/easyair-travels",
      live: "#contact",
      visual: (
        <div className="w-full h-64 bg-black/60 border border-white/5 rounded-2xl relative p-5 font-mono text-[10px] text-neutral-400 overflow-hidden flex flex-col justify-between shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <div className="flex items-center space-x-2">
              <Activity className="w-3.5 h-3.5 text-neon-blue" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-neutral-200">
                KAFKA_BROKER // AIRLINE_EVENTS
              </span>
            </div>
            <span className="text-neon-purple font-bold">REDIS HIT: 92%</span>
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-2 text-[9px]">
            <div className="flex items-center justify-between bg-white/5 p-2 rounded border border-white/5">
              <span className="text-neon-blue">TOPIC: flights-search</span>
              <span className="text-neutral-500">→</span>
              <span className="text-white">ID: flight_422 [DEL-BOM]</span>
            </div>
            <div className="flex justify-center">
              <span className="text-neon-purple animate-pulse">● processing payment event stream...</span>
            </div>
            <div className="flex items-center justify-between bg-emerald-950/20 border border-emerald-500/20 p-2 rounded text-emerald-400">
              <span>STRIPE PAYMENT SUCCESS</span>
              <span>TOKEN: tok_321a</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[8px] text-neutral-500 flex">
            <span>CONSUMERS: 4 ONLINE</span>
            <span>SECURE: JWT + RBAC</span>
          </div>
        </div>
      ),
    },
    {
      id: "agroconnect",
      name: "AgroConnect Social & E-Marketplace",
      category: "Scalable Full-Stack Platform",
      description: [
        "Constructed a scalable network supporting 1000+ active users and 10K+ monthly community interactions.",
        "Built dynamic OTP authorization schemes integrated with Spring Security and JWT, enhancing application security by 70%.",
        "Enforced an admin onboarding approval module ensuring 100% verified merchant accounts.",
        "Created optimized database views and indexes, reducing catalog search latencies by 40%.",
        "Designed moderation dashboards improving admin screening cycles by 50%.",
      ],
      tech: ["Spring Boot", "React.js", "MySQL", "JWT Auth", "Spring Security"],
      github: "https://github.com/AnujGahra/AgroConnect-Role-Based-Social-Media-Platform-for-Farmers",
      live: "#contact",
      visual: (
        <div className="w-full h-64 bg-black/60 border border-white/5 rounded-2xl relative p-5 font-mono text-[10px] text-neutral-400 overflow-hidden flex flex-col justify-between shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <div className="flex items-center space-x-2">
              <Users className="w-3.5 h-3.5 text-neon-pink" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-neutral-200">
                AGRO_PLATFORM // USER_REGISTRATION
              </span>
            </div>
            <span className="text-emerald-500 font-bold">1000+ USERS</span>
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-2 text-[9px]">
            <div className="flex justify-between items-center bg-white/5 p-1.5 rounded border border-white/5">
              <span>Merchant: GreenFarms Ltd</span>
              <span className="text-yellow-500 font-bold">PENDING_APPROVAL</span>
            </div>
            <div className="text-center text-neutral-600">↓ Admin Approves onboarding (OTP verified)</div>
            <div className="flex justify-between items-center bg-emerald-950/20 border border-emerald-500/20 p-1.5 rounded text-emerald-400">
              <span>Merchant: GreenFarms Ltd</span>
              <span>VERIFIED MERCHANT</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[8px] text-neutral-500">
            <span>OTP VALIDATION: 70% FASTER</span>
            <span>SEARCH LATENCY: 28ms</span>
          </div>
        </div>
      ),
    },
    {
      id: "nextlearn",
      name: "NextLearn: An E-Learning Platform",
      category: "MERN Stack Course Management System",
      description: [
        "Architected a role-based classroom platform serving 500+ concurrent student sessions.",
        "Created high-performance course catalogs supporting 1000+ monthly class enrollments.",
        "Coded JWT token filters protecting course contents, improving system security by 40%.",
        "Refactored MongoDB indexes, resolving slow collections loads and improving API response times.",
      ],
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "TailwindCSS"],
      github: "https://github.com/AnujGahra/NextLearn",
      live: "#contact",
      visual: (
        <div className="w-full h-64 bg-black/60 border border-white/5 rounded-2xl relative p-5 font-mono text-[10px] text-neutral-400 overflow-hidden flex flex-col justify-between shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-3.5 h-3.5 text-neon-purple" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-neutral-200">
                NEXT_LEARN // COURSE_DB
              </span>
            </div>
            <span className="text-neon-purple font-bold">CONCURRENT: 500+</span>
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-2 text-[8px]">
            <div className="border border-white/5 rounded p-2 bg-white/5">
              <div className="flex justify-between items-center text-[9px] text-neutral-200 mb-1">
                <span>Route: /api/courses/premium-java</span>
                <span className="text-neon-pink">SECURED</span>
              </div>
              <p className="text-[8px] text-neutral-500">
                Checking Headers → Auth Bearer [eyJhb...]. Token parsed → Role: STUDENT. Enrolled: TRUE. Access: GRANTED.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[8px] text-neutral-500">
            <span>DB ENGINE: MONGODB</span>
            <span>GATEKEEPER: JWT_AUTH_FILTER</span>
          </div>
        </div>
      ),
    },
  ];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const S = 1 / projects.length;
    const idx = Math.min(
      projects.length - 1,
      Math.floor(latest / S)
    );
    setActiveIndex(idx);
  });

  const scrollToProjectIndex = (idx: number) => {
    if (!containerRef.current) return;
    const element = containerRef.current;
    const rect = element.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const sectionTop = rect.top + scrollTop;
    const sectionHeight = rect.height;

    const S = 1 / projects.length;
    const targetPercent = idx * S + S / 2;
    const targetScroll = sectionTop + targetPercent * (sectionHeight - window.innerHeight);

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    });
  };

  return (
    <section id="projects" className="relative w-full">
      {/* Desktop layout: sticky scroll showcase */}
      <div className="hidden lg:block relative h-[300vh] w-full" ref={containerRef}>
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-[#030303]">
          <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />

          {/* Ambient background glows for each project */}
          {projects.map((proj, idx) => {
            const { opacity } = useProjectTransforms(idx, projects.length, scrollYProgress);

            const glowColors = [
              "from-neon-blue/15 via-transparent to-transparent",
              "from-neon-pink/15 via-transparent to-transparent",
              "from-neon-purple/15 via-transparent to-transparent",
            ];

            return (
              <motion.div
                key={`glow-${proj.id}`}
                style={{ opacity }}
                className={`absolute inset-0 bg-gradient-to-br ${glowColors[idx]} blur-3xl pointer-events-none transition-all duration-300`}
              />
            );
          })}

          {/* Section Heading */}
          <div className="absolute top-16 left-16 z-20">
            <span className="text-xs font-bold uppercase tracking-widest text-neon-pink font-orbitron">
              // PROJECTS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-orbitron text-white mt-1 tracking-tight">
              ENGINEERED SYSTEMS & PRODUCTS
            </h2>
            <div className="h-[2px] w-20 bg-gradient-to-r from-neon-pink to-neon-blue mt-2" />
          </div>

          {/* Progress dot indicator on side */}
          <div className="absolute right-16 top-1/2 -translate-y-1/2 z-20 flex flex-col space-y-6">
            {projects.map((proj, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={`indicator-${proj.id}`}
                  onClick={() => scrollToProjectIndex(idx)}
                  className="flex items-center justify-end space-x-4 group cursor-pointer"
                >
                  <span className={`font-orbitron text-[10px] uppercase tracking-widest transition-all duration-300 ${isActive ? "text-white font-bold opacity-100" : "text-neutral-500 opacity-60 group-hover:opacity-85"}`}>
                    {proj.name.split(" ")[0]}
                  </span>
                  <div className="relative flex items-center justify-center">
                    <div className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 ${isActive ? "bg-neon-blue border-neon-blue scale-125 shadow-[0_0_10px_rgba(6,182,212,0.8)]" : "bg-transparent border-neutral-600 group-hover:border-neutral-400"}`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Project Cards (Stacked absolutely, animated based on scroll) */}
          <div className="relative w-full max-w-6xl px-8 z-10 flex items-center justify-center h-full">
            {projects.map((proj, idx) => {
              const isEven = idx % 2 === 0;
              const { scale, opacity, y, blurVal } = useProjectTransforms(idx, projects.length, scrollYProgress);
              const blurFilter = useMotionTemplate`blur(${blurVal}px)`;

              return (
                <motion.div
                  key={proj.id}
                  style={{
                    scale,
                    opacity,
                    y,
                    filter: blurFilter,
                    pointerEvents: activeIndex === idx ? "auto" : "none",
                  }}
                  className="absolute w-full grid grid-cols-12 gap-12 items-center"
                >
                  {/* Visual Column */}
                  <div className={`col-span-6 w-full ${isEven ? "order-1" : "order-2"}`}>
                    {proj.visual}
                  </div>

                  {/* Info Column */}
                  <div className={`col-span-6 flex flex-col space-y-5 text-left ${isEven ? "order-2" : "order-1"}`}>
                    <ProjectCardInfo proj={proj} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile layout: static vertical list */}
      <div className="block lg:hidden max-w-6xl w-full mx-auto px-6 relative z-10 py-24 bg-[#030303]">
        <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />
        {/* Section Heading */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-pink font-orbitron">
            // PROJECTS
          </span>
          <h2 className="text-3xl font-bold font-orbitron text-white mt-1 tracking-tight">
            ENGINEERED SYSTEMS & PRODUCTS
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-pink to-neon-blue mt-3" />
        </div>

        {/* Project List */}
        <div className="space-y-16">
          {projects.map((proj) => (
            <div key={proj.id} className="flex flex-col space-y-6">
              <div className="w-full">
                {proj.visual}
              </div>
              <ProjectCardInfo proj={proj} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
