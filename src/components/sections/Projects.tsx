"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Activity, Database, Users, GraduationCap, ShieldAlert, Award } from "lucide-react";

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

export default function Projects() {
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
          {/* Top Info */}
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <div className="flex items-center space-x-2">
              <Activity className="w-3.5 h-3.5 text-neon-blue" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-neutral-200">
                KAFKA_BROKER // AIRLINE_EVENTS
              </span>
            </div>
            <span className="text-neon-purple font-bold">REDIS HIT: 92%</span>
          </div>

          {/* Dynamic Event stream visual */}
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

          {/* Footer stats */}
          <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[8px] text-neutral-500">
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
          {/* Top Info */}
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <div className="flex items-center space-x-2">
              <Users className="w-3.5 h-3.5 text-neon-pink" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-neutral-200">
                AGRO_PLATFORM // USER_REGISTRATION
              </span>
            </div>
            <span className="text-emerald-500 font-bold">1000+ USERS</span>
          </div>

          {/* Moderation Workflow */}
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

          {/* Footer stats */}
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
          {/* Top Info */}
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-3.5 h-3.5 text-neon-purple" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-neutral-200">
                NEXT_LEARN // COURSE_DB
              </span>
            </div>
            <span className="text-neon-purple font-bold">CONCURRENT: 500+</span>
          </div>

          {/* Protected routes schema */}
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

          {/* Footer stats */}
          <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[8px] text-neutral-500">
            <span>DB ENGINE: MONGODB</span>
            <span>GATEKEEPER: JWT_AUTH_FILTER</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-6 relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col mb-20 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-pink font-orbitron">
            // PROJECTS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-orbitron text-white mt-1 tracking-tight">
            ENGINEERED SYSTEMS & PRODUCTS
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-pink to-neon-blue mt-3" />
        </div>

        {/* Project List */}
        <div className="space-y-24">
          {projects.map((proj, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={proj.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Visual Column */}
                <div
                  className={`lg:col-span-6 w-full ${isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    {proj.visual}
                  </motion.div>
                </div>

                {/* Info Column */}
                <div
                  className={`lg:col-span-6 flex flex-col space-y-5 text-left ${isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                >
                  <span className="text-[10px] font-bold font-orbitron text-neutral-500 uppercase tracking-widest">
                    {proj.category}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-bold font-orbitron text-white tracking-tight leading-tight">
                    {proj.name}
                  </h3>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {proj.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-white/5 border border-white/5 text-[9px] font-bold uppercase tracking-wider text-neutral-400 rounded-md font-orbitron"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Bullet points */}
                  <div className="space-y-3.5 pt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans">
                    {proj.description.map((bullet, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <span className="text-neon-blue mt-1.5 shrink-0 block w-1.5 h-1.5 bg-neon-blue rounded-full" />
                        <p>{bullet}</p>
                      </div>
                    ))}
                  </div>

                  {/* Actions Links */}
                  <div className="flex items-center space-x-6 pt-4 text-xs font-bold font-orbitron uppercase tracking-wider">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>

                    <a
                      href={proj.live}
                      className="flex items-center space-x-1.5 text-neon-blue hover:text-white transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
