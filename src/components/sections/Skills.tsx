"use client";

import { motion } from "framer-motion";
import { Code2, Server, Layout, Database, Settings } from "lucide-react";

interface Skill {
  name: string;
  percentage: number;
}

interface SkillCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  glowColor: string;
  skills: Skill[];
}

export default function Skills() {
  const categories: SkillCategory[] = [
    {
      id: "languages",
      label: "Languages",
      icon: <Code2 className="w-5 h-5" />,
      color: "from-neon-blue to-cyan-500",
      glowColor: "rgba(6, 182, 212, 0.15)",
      skills: [
        { name: "Java", percentage: 90 },
        { name: "C/C++", percentage: 75 },
        { name: "JavaScript", percentage: 85 },
        { name: "SQL", percentage: 85 },
      ],
    },
    {
      id: "backend",
      label: "Backend",
      icon: <Server className="w-5 h-5" />,
      color: "from-neon-purple to-indigo-500",
      glowColor: "rgba(168, 85, 247, 0.15)",
      skills: [
        { name: "Spring Boot", percentage: 90 },
        { name: "Spring Framework", percentage: 85 },
        { name: "Node.js", percentage: 70 },
        { name: "Express.js", percentage: 75 },
      ],
    },
    {
      id: "frontend",
      label: "Frontend",
      icon: <Layout className="w-5 h-5" />,
      color: "from-neon-pink to-fuchsia-500",
      glowColor: "rgba(236, 72, 153, 0.15)",
      skills: [
        { name: "React.js", percentage: 85 },
        { name: "HTML & CSS", percentage: 90 },
        { name: "TailwindCSS", percentage: 90 },
      ],
    },
    {
      id: "databases",
      label: "Databases",
      icon: <Database className="w-5 h-5" />,
      color: "from-emerald-500 to-teal-500",
      glowColor: "rgba(16, 185, 129, 0.15)",
      skills: [
        { name: "MySQL", percentage: 85 },
        { name: "MongoDB", percentage: 75 },
      ],
    },
    {
      id: "devops",
      label: "DevOps & Tools",
      icon: <Settings className="w-5 h-5" />,
      color: "from-orange-500 to-amber-500",
      glowColor: "rgba(249, 115, 22, 0.15)",
      skills: [
        { name: "Git & GitHub", percentage: 85 },
        { name: "Docker", percentage: 80 },
        { name: "Kubernetes", percentage: 65 },
        { name: "Postman", percentage: 90 },
        { name: "Jira", percentage: 80 },
      ],
    },
  ];

  // SVG parameters for circular progress bar inside category cards
  const radius = 12;
  const strokeWidth = 2.5;
  const circumference = 2 * Math.PI * radius; // ~75.4

  return (
    <section id="skills" className="relative py-32 overflow-hidden bg-black/20">
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />

      {/* Floating abstract glowing blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl pointer-events-none select-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl pointer-events-none select-none" />

      <div className="max-w-6xl w-full mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-20 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-purple font-orbitron">
            // SKILLSET
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-orbitron text-white mt-1 tracking-tight">
            ENGINEERING TECH INVENTORY
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-purple to-neon-blue mt-3" />
        </div>

        {/* 5-Card Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => {
            const isLarge = cat.id === "devops" || cat.id === "backend";

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                className={`relative flex flex-col justify-between h-full bg-[#0a0a0c]/60 border border-white/10 hover:border-white/20 rounded-2xl p-6 shadow-xl backdrop-blur-md overflow-hidden select-none group transition-all duration-300 hover:-translate-y-1.5 ${
                  isLarge ? "md:col-span-2 lg:col-span-1" : ""
                }`}
                style={
                  {
                    "--glow-color": cat.glowColor,
                  } as React.CSSProperties
                }
              >
                {/* Spot-Glow border light on card hover */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),var(--glow-color),transparent_75%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Card Title Header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-xl bg-white/5 border border-white/5 bg-gradient-to-r ${cat.color} bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300`}>
                      <span className="text-white block">{cat.icon}</span>
                    </div>
                    <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-wider">
                      {cat.label}
                    </h3>
                  </div>
                </div>

                {/* Skills inside Category Card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
                  {cat.skills.map((skill) => {
                    const strokeDashoffset = circumference - (skill.percentage / 100) * circumference;

                    return (
                      <div
                        key={skill.name}
                        className="bg-white/5 border border-white/5 rounded-xl p-3 flex items-center justify-between relative group/skill overflow-hidden transition-all hover:bg-white/10"
                      >
                        <span className="text-xs font-bold text-neutral-200 group-hover/skill:text-white transition-colors">
                          {skill.name}
                        </span>

                        {/* Circular SVG progress */}
                        <div className="relative shrink-0 flex items-center justify-center w-8 h-8 bg-neutral-900/60 rounded-full border border-white/5">
                          <svg className="w-7 h-7 transform -rotate-90">
                            <circle
                              className="text-neutral-800"
                              strokeWidth={strokeWidth}
                              stroke="currentColor"
                              fill="transparent"
                              r={radius}
                              cx="14"
                              cy="14"
                            />
                            <motion.circle
                              strokeWidth={strokeWidth}
                              stroke="url(#skill-circle-grad)"
                              strokeLinecap="round"
                              fill="transparent"
                              r={radius}
                              cx="14"
                              cy="14"
                              strokeDasharray={circumference}
                              initial={{ strokeDashoffset: circumference }}
                              whileInView={{ strokeDashoffset }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.0, ease: "easeOut", delay: 0.2 }}
                            />
                          </svg>
                          <span className="absolute text-[7px] font-extrabold font-orbitron text-neutral-300">
                            {skill.percentage}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Hidden definitions for multi-gradients */}
                <svg className="w-0 h-0 absolute">
                  <defs>
                    <linearGradient id="skill-circle-grad" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
