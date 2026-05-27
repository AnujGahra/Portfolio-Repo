"use client";

import { motion } from "framer-motion";
import { Quote, UserCheck, Shield, BookmarkCheck } from "lucide-react";

interface MentorTestimonial {
  name: string;
  role: string;
  organization: string;
  quote: string;
  icon: React.ReactNode;
  gradientBorder: string;
}

export default function Testimonials() {
  const mentors: MentorTestimonial[] = [
    {
      name: "Sanjay Kumar",
      role: "Project Mentor",
      organization: "Software Engineering Division",
      quote: "Anuj has a strong command of backend technologies. During his projects, he demonstrated excellence in Spring Boot REST APIs, containerized environments, and system security filters. He is a highly capable and diligent developer.",
      icon: <UserCheck className="w-5 h-5 text-neon-blue" />,
      gradientBorder: "from-neon-blue/30 to-cyan-500/10 hover:border-neon-blue/40",
    },
    {
      name: "Sriya Ivaturi",
      role: "PG-DAC Project Mentor",
      organization: "CDAC Hyderabad",
      quote: "At CDAC, Anuj proved to be an outstanding system architect. He successfully integrated event-driven microservices (Kafka) and implemented Redis caching schemas to reduce database read overheads by 40%.",
      icon: <BookmarkCheck className="w-5 h-5 text-neon-purple" />,
      gradientBorder: "from-neon-purple/30 to-indigo-500/10 hover:border-neon-purple/40",
    },
    {
      name: "Tauseef Ahamad",
      role: "B.Tech HOD",
      organization: "Rajkiya Engineering College Azamgarh",
      quote: "Anuj consistently showcased strong software engineering fundamentals and an analytical mindset. His full-stack development and data structures expertise represent a high tier of engineering capability.",
      icon: <Shield className="w-5 h-5 text-neon-pink" />,
      gradientBorder: "from-neon-pink/30 to-fuchsia-500/10 hover:border-neon-pink/40",
    },
  ];

  return (
    <section id="endorsements" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />

      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl pointer-events-none select-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl pointer-events-none select-none" />

      <div className="max-w-6xl w-full mx-auto px-6 relative z-10 text-center">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-20 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-pink font-orbitron">
            // ENDORSEMENTS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-orbitron text-white mt-1 tracking-tight">
            TRUST & MENTOR FEEDBACK
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-pink to-neon-blue mt-3" />
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mentors.map((mentor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
              className={`bg-[#0a0a0c]/60 border rounded-2xl p-6 text-left shadow-xl backdrop-blur-md flex flex-col justify-between group hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 ${mentor.gradientBorder}`}
            >
              <div>
                {/* Quote header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                  <div className="p-2.5 bg-white/5 border border-white/5 rounded-xl">
                    {mentor.icon}
                  </div>
                  <Quote className="w-8 h-8 text-white/5" />
                </div>

                {/* Quote text */}
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed italic mb-6">
                  &ldquo;{mentor.quote}&rdquo;
                </p>
              </div>

              {/* Mentor Identity */}
              <div className="border-t border-white/5 pt-4">
                <h4 className="text-xs font-bold font-orbitron text-white group-hover:text-neon-blue transition-colors">
                  {mentor.name}
                </h4>
                <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono mt-0.5">
                  {mentor.role} &middot; {mentor.organization}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
