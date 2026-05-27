"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, Database } from "lucide-react";

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  icon: React.ReactNode;
  color: string;
  details: string;
}

export default function Certifications() {
  const certifications: Certificate[] = [
    {
      title: "Google Data Analytics Professional",
      issuer: "Google / Coursera",
      date: "Verified",
      icon: <Database className="w-5 h-5 text-neon-blue" />,
      color: "from-neon-blue/20 to-cyan-500/20 border-neon-blue/30",
      details: "Comprehensive training in data cleaning, SQL analyses, R programming, and Tableau dashboards visualizations.",
    },
    {
      title: "Prompt Engineering for ChatGPT",
      issuer: "Vanderbilt University",
      date: "Verified",
      icon: <ShieldCheck className="w-5 h-5 text-neon-purple" />,
      color: "from-neon-purple/20 to-indigo-500/20 border-neon-purple/30",
      details: "Advanced prompt engineering frameworks, instruction formats, zero-shot and few-shot context orchestrations.",
    },
    {
      title: "HackerRank SQL (Basic)",
      issuer: "HackerRank",
      date: "Verified",
      icon: <Award className="w-5 h-5 text-neon-pink" />,
      color: "from-neon-pink/20 to-fuchsia-500/20 border-neon-pink/30",
      details: "Validated knowledge in complex relational queries, joins, filtering patterns, and data aggregations.",
    },
  ];

  return (
    <section id="certifications" className="relative py-28 overflow-hidden bg-black/40">
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-blue font-orbitron">
            // CREDENTIALS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-orbitron text-white mt-1 tracking-tight">
            CERTIFICATIONS
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-blue to-neon-purple mt-3" />
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`bg-[#0a0a0c]/60 border rounded-2xl p-6 text-left shadow-xl backdrop-blur-md flex flex-col justify-between group hover:scale-[1.02] transition-transform duration-300 ${cert.color}`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 group-hover:border-white/10 transition-colors">
                    {cert.icon}
                  </div>
                  <span className="text-[9px] font-bold font-mono text-emerald-400 border border-emerald-400/20 bg-emerald-950/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider select-none">
                    {cert.date}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-bold font-orbitron text-white group-hover:text-neon-blue transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">
                    {cert.issuer}
                  </p>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed font-sans pt-2">
                  {cert.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
