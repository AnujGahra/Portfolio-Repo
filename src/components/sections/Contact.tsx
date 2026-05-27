"use client";

import { useState } from "react";
import { Mail, Linkedin, Github, MessageCircle, Copy, Check, ArrowUpRight } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("anujgahra12@gmail.com");
    setCopied(true);

    // Fire Confetti!
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#06b6d4", "#a855f7", "#ec4899"],
    });

    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />

      {/* Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-neon-blue/5 via-neon-purple/5 to-neon-pink/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full mx-auto px-6 relative z-10 text-center">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-center">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-blue font-orbitron">
            // CONNECTION
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-orbitron text-white mt-1 tracking-tight">
            INITIATE COLLABORATION
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-blue to-neon-purple mt-3" />
        </div>

        <div className="max-w-2xl mx-auto flex flex-col space-y-8">
          
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-sans">
            Have an open role, need a custom system built, or want to discuss scalable API architectures? Get in touch. I usually reply within a few hours.
          </p>

          {/* Copy-To-Clipboard Email Card */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
            <button
              onClick={handleCopyEmail}
              className="relative w-full bg-[#0a0a0c] border border-white/10 hover:border-white/20 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between text-left transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                <div className="p-3 bg-white/5 border border-white/5 text-neon-blue rounded-xl">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 font-mono">
                    Direct Email
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white font-orbitron mt-0.5">
                    anujgahra244304@gmail.com
                  </h3>
                </div>
              </div>

              {/* Copy Indicator button */}
              <div className="flex items-center space-x-2 bg-white/5 border border-white/5 px-4 py-2 rounded-xl text-xs uppercase font-extrabold tracking-wider text-neutral-300 hover:text-white font-orbitron transition-all active:scale-95">
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-500" />
                    <span className="text-green-500">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-neon-blue" />
                    <span>Copy Address</span>
                  </>
                )}
              </div>
            </button>
          </div>

          {/* Socials Connection grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/anujgahra"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0a0a0c]/60 border border-white/10 hover:border-white/20 p-5 rounded-2xl text-left flex flex-col justify-between h-32 group backdrop-blur-md transition-all duration-300"
            >
              <div className="flex items-center justify-between w-full">
                <Linkedin className="w-5 h-5 text-neutral-400 group-hover:text-neon-blue transition-colors" />
                <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-neutral-500 font-mono">Professional</span>
                <h4 className="text-xs font-bold text-white font-orbitron mt-0.5">LinkedIn Profile</h4>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/anujgahra"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0a0a0c]/60 border border-white/10 hover:border-white/20 p-5 rounded-2xl text-left flex flex-col justify-between h-32 group backdrop-blur-md transition-all duration-300"
            >
              <div className="flex items-center justify-between w-full">
                <Github className="w-5 h-5 text-neutral-400 group-hover:text-neon-purple transition-colors" />
                <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-neutral-500 font-mono">Source Code</span>
                <h4 className="text-xs font-bold text-white font-orbitron mt-0.5">GitHub Repos</h4>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918076625841"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0a0a0c]/60 border border-white/10 hover:border-white/20 p-5 rounded-2xl text-left flex flex-col justify-between h-32 group backdrop-blur-md transition-all duration-300"
            >
              <div className="flex items-center justify-between w-full">
                <MessageCircle className="w-5 h-5 text-neutral-400 group-hover:text-neon-pink transition-colors" />
                <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-neutral-500 font-mono">Direct Chat</span>
                <h4 className="text-xs font-bold text-white font-orbitron mt-0.5">WhatsApp Chat</h4>
              </div>
            </a>

          </div>

          {/* Copyright signature */}
          <div className="pt-16 text-[9px] font-mono tracking-widest text-neutral-600 uppercase select-none">
            &copy; {new Date().getFullYear()} ANUJ KUMAR &middot; ALL SYSTEM PERMISSIONS GRANTED.
          </div>

        </div>

      </div>
    </section>
  );
}
