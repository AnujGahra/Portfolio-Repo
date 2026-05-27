"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, ChevronRight } from "lucide-react";

interface WorkExperience {
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
  skills: string[];
}

interface Education {
  institution: string;
  degree: string;
  period: string;
  details: string[];
}

export default function Experience() {
  const workItems: WorkExperience[] = [
    {
      role: "Software Development Intern",
      organization: "SYNC-INTERN",
      location: "Remote",
      period: "September 2023 – October 2023",
      bullets: [
        "Engineered a Bug Tracking System and Attendance Management System using React.js.",
        "Improved UI responsiveness and usability, increasing user interaction efficiency by 30%.",
        "Collaborated in a team environment to deliver production-ready frontend components.",
        "Applied React best practices and state management for scalable UI architecture.",
      ],
      skills: ["React.js", "State Management", "UI Responsive Design", "Team Collaboration"],
    },
  ];

  const educationItems: Education[] = [
    {
      institution: "Centre for Development of Advanced Computing (CDAC), Hyderabad",
      degree: "Post Graduate Diploma in Advanced Computing (PG-DAC)",
      period: "August 2025 – February 2026",
      details: [
        "Focused on advanced software development methodologies, computer system architectures, and enterprise application designs.",
      ],
    },
    {
      institution: "Rajkiya Engineering College Azamgarh",
      degree: "B.Tech in Information Technology",
      period: "November 2020 – June 2024",
      details: [
        "Core curriculum: Object Oriented Programming, DBMS, Data Structures & Algorithms, and Computer Networking.",
      ],
    },
  ];

  return (
    <section id="experience" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-20 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-blue font-orbitron">
            // TIMELINE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-orbitron text-white mt-1 tracking-tight">
            EXPERIENCE & EDUCATION
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-blue to-neon-purple mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Work Experience Column */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-neon-blue/10 border border-neon-blue/20 rounded-xl text-neon-blue">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-orbitron text-white uppercase tracking-wider">
                Work Experience
              </h3>
            </div>

            <div className="relative pl-6 border-l border-white/10 space-y-8">
              {workItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="relative space-y-3 text-left"
                >
                  {/* Glowing timeline node */}
                  <span className="absolute left-[-31px] top-1.5 w-2.5 h-2.5 rounded-full bg-neon-blue shadow-[0_0_8px_rgba(6,182,212,0.6)]" />

                  <div>
                    <span className="text-[9px] font-bold font-mono text-neon-blue uppercase tracking-widest block">
                      {item.period} &middot; {item.location}
                    </span>
                    <h4 className="text-base font-bold font-orbitron text-white mt-0.5 leading-snug">
                      {item.role}
                    </h4>
                    <span className="text-xs font-semibold text-neutral-400 font-sora uppercase tracking-wider block mt-0.5">
                      {item.organization}
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-xs text-neutral-400 leading-relaxed font-sans">
                    {item.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start">
                        <ChevronRight className="w-3.5 h-3.5 text-neon-blue shrink-0 mt-0.5 mr-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {item.skills.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-white/5 border border-white/5 rounded text-[8px] font-bold uppercase tracking-wider text-neutral-500 font-orbitron"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-neon-purple/10 border border-neon-purple/20 rounded-xl text-neon-purple">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-orbitron text-white uppercase tracking-wider">
                Education
              </h3>
            </div>

            <div className="relative pl-6 border-l border-white/10 space-y-8">
              {educationItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative space-y-2 text-left"
                >
                  {/* Glowing timeline node */}
                  <span className="absolute left-[-31px] top-1.5 w-2.5 h-2.5 rounded-full bg-neon-purple shadow-[0_0_8px_rgba(168,85,247,0.6)]" />

                  <div>
                    <span className="text-[9px] font-bold font-mono text-neon-purple uppercase tracking-widest block">
                      {item.period}
                    </span>
                    <h4 className="text-base font-bold font-orbitron text-white mt-0.5 leading-snug">
                      {item.degree}
                    </h4>
                    <span className="text-xs font-semibold text-neutral-400 font-sora uppercase tracking-wider block mt-0.5">
                      {item.institution}
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-xs text-neutral-400 leading-relaxed font-sans">
                    {item.details.map((d, idx) => (
                      <li key={idx} className="flex items-start">
                        <ChevronRight className="w-3.5 h-3.5 text-neon-purple shrink-0 mt-0.5 mr-1" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
