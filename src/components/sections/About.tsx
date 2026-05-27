"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { User, Calendar, BookOpen, Code2 } from "lucide-react";

interface Metric {
  label: string;
  value: number;
  suffix: string;
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      if (start === end) return;

      const duration = 1.5; // seconds
      const totalMiliseconds = duration * 1000;
      const stepTime = Math.max(Math.floor(totalMiliseconds / end), 20);

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) {
          clearInterval(timer);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const metrics: Metric[] = [
    { label: "DSA Solved", value: 100, suffix: "+" },
    { label: "Core Technologies", value: 12, suffix: "+" },
    { label: "Major Systems Built", value: 5, suffix: "+" },
    { label: "Lighthouse Performance", value: 95, suffix: "%" },
  ];

  return (
    <section id="about" className="relative py-28 overflow-hidden bg-black/40">
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-blue font-orbitron">
            // PROFILE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-orbitron text-white mt-1 tracking-tight">
            ENGINEERING IDENTITY
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-blue to-neon-purple mt-3" />
        </div>

        <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: CLI whoami profile */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-2xl blur-md opacity-70" />
            <div className="relative bg-[#09090c] border border-white/10 rounded-2xl p-6 font-mono text-left shadow-xl">
              <div className="flex items-center space-x-2 border-b border-white/5 pb-3 mb-4">
                <span className="w-3 h-3 rounded-full bg-red-500/50" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <span className="w-3 h-3 rounded-full bg-green-500/50" />
                <span className="text-[10px] text-neutral-500 ml-2">bio.sh</span>
              </div>

              <div className="space-y-4 text-xs text-neutral-300">
                <div>
                  <span className="text-neon-purple">anuj@mainframe</span>
                  <span className="text-white">:~#</span> whoami
                </div>

                <div className="text-neutral-400 pl-4 border-l border-white/5 space-y-1">
                  <p><strong className="text-white">Name:</strong> Anuj Kumar</p>
                  <p><strong className="text-white">Role:</strong> Full Stack & Product Engineer</p>
                  <p><strong className="text-white">Education:</strong> B.Tech IT (Graduated 2024)</p>
                  <p><strong className="text-white">Backend Focus:</strong> Java, Spring Boot, Node.js, Express.js, REST APIs, JWT Security, MySQL, MongoDB</p>
                  <p><strong className="text-white">Deployment:</strong> Docker containers, Cloud platforms</p>
                  <p><strong className="text-white">Current Focus:</strong> Scalable microservices & AI Orchestration</p>
                </div>

                <div>
                  <span className="text-neon-purple">anuj@mainframe</span>
                  <span className="text-white">:~#</span> cat vision.txt
                </div>

                <div className="text-neutral-400 pl-4 border-l border-white/5">
                  &ldquo;Building software isn't just about making it work. It's about engineering systems that perform under load, maintain data integrity, and provide absolute visual fluidity. I bridge the gap between robust backend structures and immersive interfaces.&rdquo;
                </div>

                <div className="flex items-center space-x-1 text-neon-blue">
                  <span>█</span>
                  <span className="animate-pulse">_</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story timeline & Metrics */}
          <div className="lg:col-span-7 flex flex-col space-y-8 text-left">
            <h3 className="text-xl sm:text-2xl font-bold font-sora text-white">
              The Journey of a Product-Minded Engineer
            </h3>

            <div className="space-y-6 text-sm sm:text-base text-neutral-400 leading-relaxed">
              <p>
                With a background in **Information Technology (B.Tech 2024)**, I have shaped my career around building clean backend systems and deploying them in containers. Rather than being confined to just API endpoints, I view code through the lens of a **Product Builder**—understanding how system architecture directly affects user retention and performance.
              </p>
              <p>
                From designing microservice architectures to writing custom state pipelines in React and Next.js, I build projects with performance, security, and developer aesthetics in mind.
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {metrics.map((metric, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center text-center backdrop-blur-sm"
                >
                  <Counter value={metric.value} suffix={metric.suffix} />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500 mt-2 font-orbitron">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Core Interest Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="flex items-start space-x-3 bg-white/5 border border-white/5 p-4 rounded-xl">
                <Code2 className="w-5 h-5 text-neon-blue shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-orbitron">
                    Backend Heavy
                  </h4>
                  <p className="text-[10px] text-neutral-400 mt-1">
                    Spring Boot RESTful microservices, JWT auth & indexing.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white/5 border border-white/5 p-4 rounded-xl">
                <BookOpen className="w-5 h-5 text-neon-purple shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-orbitron">
                    System Scaling
                  </h4>
                  <p className="text-[10px] text-neutral-400 mt-1">
                    Dockerized environments, Redis caching, robust DB indexes.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white/5 border border-white/5 p-4 rounded-xl">
                <Calendar className="w-5 h-5 text-neon-pink shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-orbitron">
                    AI Integration
                  </h4>
                  <p className="text-[10px] text-neutral-400 mt-1">
                    Implementing local assistants, prompt chains, agent hooks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
