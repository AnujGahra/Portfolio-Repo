"use client";

import { motion } from "framer-motion";

const skills = [
  "Java",
  "Spring Boot",
  "React.js",
  "Next.js",
  "Node.js",
  "Docker",
  "MongoDB",
  "MySQL",
  // "GitHub",
  "TailwindCSS",
  "Kubernetes",
  // "Postman",
  "C++",
  "JavaScript"
];

export default function SkillsOrbit() {
  return (
    <section
      id="skills"
      className="relative min-h-screen overflow-hidden bg-[#030303] flex items-center justify-center px-6 py-32"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_40%)]" />

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:5rem_5rem]" />

      {/* Glow Effects */}
      <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-cyan-500/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-fuchsia-500/10 blur-[140px] rounded-full" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.span
            key={i}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              repeat: Infinity,
              duration: 4 + i * 0.3,
            }}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        {/* ================= HEADING ================= */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="relative mb-24 text-center"
        >
          {/* Glass Heading Box */}
          <div className="relative px-10 py-8 rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl shadow-[0_0_80px_rgba(59,130,246,0.12)] overflow-hidden">
            {/* Animated Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-violet-500/10 animate-pulse" />

            {/* Top shine */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

            <p className="relative text-cyan-400 uppercase tracking-[0.45em] text-sm font-semibold mb-4">
              FUTURISTIC TECH STACK
            </p>

            <h2 className="relative text-5xl md:text-7xl font-black text-white tracking-tight">
              SKILLS
            </h2>

            <p className="relative mt-5 text-neutral-400 max-w-xl mx-auto text-sm md:text-base">
              Technologies and tools I use to engineer scalable,
              high-performance, and modern digital experiences.
            </p>
          </div>
        </motion.div>

        {/* ================= ORBIT SYSTEM ================= */}
        <div className="relative w-[750px] h-[750px] flex items-center justify-center">
          {/* Orbit Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 45,
              ease: "linear",
            }}
            className="absolute w-[650px] h-[650px] border border-cyan-500/10 rounded-full"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              repeat: Infinity,
              duration: 35,
              ease: "linear",
            }}
            className="absolute w-[500px] h-[500px] border border-fuchsia-500/10 rounded-full"
          />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 25,
              ease: "linear",
            }}
            className="absolute w-[350px] h-[350px] border border-violet-500/10 rounded-full"
          />

          {/* ================= CENTER CORE ================= */}
          <motion.div
            whileHover={{
              scale: 1.05,
            }}
            className="absolute z-30 w-52 h-52 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-3xl flex items-center justify-center overflow-hidden shadow-[0_0_80px_rgba(59,130,246,0.18)]"
          >
            {/* Inner Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-fuchsia-500/10" />

            {/* Pulse Ring */}
            <motion.div
              animate={{
                scale: [1, 1.12, 1],
                opacity: [0.4, 0.1, 0.4],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="absolute inset-0 border border-cyan-400/20 rounded-full"
            />

            <div className="relative text-center">
              <h3 className="text-5xl font-black text-white tracking-wider">
                TECH
              </h3>

              <p className="mt-2 text-cyan-400 tracking-[0.35em] text-xs uppercase">
                Orbit System
              </p>
            </div>
          </motion.div>

          {/* ================= SKILLS ================= */}
          {skills.map((skill, index) => {
            const angle = (index / skills.length) * 360;

            const radius =
              index % 3 === 0
                ? 320
                : index % 2 === 0
                ? 240
                : 170;

            return (
              <motion.div
                key={skill}
                className="absolute"
                style={{
                  transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`,
                }}
              >
                {/* Rope */}
                <div className="absolute left-1/2 -top-24 w-[2px] h-24 -translate-x-1/2 overflow-hidden">
                  {/* Rope base */}
                  <div className="absolute inset-0 bg-white/10" />

                  {/* Animated Light */}
                  <motion.div
                    animate={{
                      y: ["-100%", "100%"],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      ease: "linear",
                    }}
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400 to-transparent blur-[1px]"
                  />
                </div>

                {/* Hanging Orb */}
                <motion.div
                  whileHover={{
                    scale: 1.12,
                    rotateY: 12,
                    rotateX: 12,
                  }}
                  animate={{
                    y: [0, -12, 0],
                    rotate: [-1, 1, -1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 4 + index * 0.2,
                    ease: "easeInOut",
                  }}
                  className="group relative"
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-3xl opacity-60 group-hover:opacity-100 transition duration-500" />

                  {/* Main Glass Orb */}
                  <div className="relative w-32 h-32 rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-3xl flex items-center justify-center overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.15)]">
                    {/* Gradient Border */}
                    <div className="absolute inset-[1px] rounded-full border border-cyan-400/20" />

                    {/* Reflection */}
                    <div className="absolute top-4 left-5 w-16 h-5 bg-white/20 blur-md rotate-[-20deg]" />

                    {/* Animated Glow Ring */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        repeat: Infinity,
                        duration: 8,
                        ease: "linear",
                      }}
                      className="absolute inset-2 rounded-full border border-dashed border-cyan-400/20"
                    />

                    {/* Skill Text */}
                    <span className="relative z-10 text-white font-semibold text-sm text-center px-3">
                      {skill}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}