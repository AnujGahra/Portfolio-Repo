"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { MessageSquare, X, Send, Bot, ShieldCheck } from "lucide-react";

interface Message {
  sender: "user" | "bot";
  text: string;
}

const AI_DATABASE: Record<string, string> = {
  default: "I am Anuj's AI Assistant, trained on his professional experience. Ask me about his projects, tech stack, or background, or choose a quick command below!",
  tech: "Anuj's Technical Stack:\n\n• Languages: Java, C/C++, JavaScript, SQL\n• Backend: Spring Boot, Spring Framework, Node.js, Express.js\n• Frontend: React.js, HTML, CSS, TailwindCSS\n• Databases: MySQL, MongoDB\n• DevOps & Tools: Git, GitHub, Postman, Docker, Kubernetes, Jira",
  easyair: "Anuj built EasyAir Travels (Spring Boot, React, Docker, Kafka, Redis, MySQL):\n\n• Core Features: Event-driven architecture using Apache Kafka microservices. Fast flight search and seat selection.\n• Performance: Boosted search efficiency by 40% using intelligent Redis caching.\n• Security & Payments: Stateless JWT with Role-Based Access Control. Secure payment flows integrated with Razorpay and Stripe.",
  agroconnect: "Anuj built AgroConnect (Spring Boot, React.js, MySQL):\n\n• Core Features: Scalable network supporting 1000+ users and 10K+ posts/month.\n• Security & Moderation: OTP-based JWT authentication + RBAC (70% security increase). Enforces admin approval onboard workflow.\n• Performance: Optimized backend APIs, reducing search latency by 40%. Moderation dashboard improved efficiency by 50%.",
  nextlearn: "Anuj built NextLearn (MERN Stack, TailwindCSS):\n\n• Core Features: Role-based learning platform supporting 500+ concurrent users.\n• System logic: Course management supporting 1000+ enrollments/month. Implemented protected routes, improving content security by 40%.",
  internship: "Anuj worked as a Software Development Intern at SYNC-INTERN (Sept 2023 – Oct 2023):\n\n• Engineered a Bug Tracking System and Attendance Management System using React.js.\n• Improved UI responsiveness and usability, boosting user interaction efficiency by 30%.\n• Applied React best practices and state management for scalable frontend architectures.",
  education: "Anuj's Education:\n\n• Post Graduate Diploma in Advanced Computing (PG-DAC)\n  Centre for Development of Advanced Computing (CDAC), Hyderabad (August 2025 – February 2026)\n• B.Tech in Information Technology\n  Rajkiya Engineering College Azamgarh (November 2020 – June 2024)",
  certifications: "Anuj's Certifications:\n\n• Google Data Analytics Professional Certificate\n• Prompt Engineering for ChatGPT\n• HackerRank SQL (Basic) Verified",
  contact: "You can reach Anuj at:\n\nEmail: anujgahra12@gmail.com\nLinkedIn: linkedin.com/in/anujgahra\nGitHub: github.com/anujgahra\nWhatsApp: Available on request",
};

const SUGGESTIONS = [
  { label: "🛠️ Tech Stack", key: "tech" },
  { label: "✈️ EasyAir Travels", key: "easyair" },
  { label: "💼 SYNC-INTERN", key: "internship" },
  { label: "🎓 Education & Certs", key: "education" },
];

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Hi! I'm Anuj's AI Agent. Ask me anything about his technical background, projects, or education!" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 150 || isOpen) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
    } else {
      if (typeof window !== "undefined" && window.scrollY <= 150) {
        setVisible(false);
      }
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply = AI_DATABASE.default;

      if (lower.includes("tech") || lower.includes("stack") || lower.includes("skill") || lower.includes("language")) {
        reply = AI_DATABASE.tech;
      } else if (lower.includes("easyair") || lower.includes("flight") || lower.includes("airline") || lower.includes("kafka")) {
        reply = AI_DATABASE.easyair;
      } else if (lower.includes("agro") || lower.includes("farm") || lower.includes("agriculture")) {
        reply = AI_DATABASE.agroconnect;
      } else if (lower.includes("learn") || lower.includes("nextlearn") || lower.includes("course") || lower.includes("mern")) {
        reply = AI_DATABASE.nextlearn;
      } else if (lower.includes("intern") || lower.includes("sync") || lower.includes("work") || lower.includes("experience")) {
        reply = AI_DATABASE.internship;
      } else if (lower.includes("education") || lower.includes("cdac") || lower.includes("college") || lower.includes("degree")) {
        reply = AI_DATABASE.education;
      } else if (lower.includes("cert") || lower.includes("google") || lower.includes("hackerrank") || lower.includes("prompt")) {
        reply = AI_DATABASE.certifications;
      } else if (lower.includes("contact") || lower.includes("email") || lower.includes("linkedin") || lower.includes("hire") || lower.includes("phone")) {
        reply = AI_DATABASE.contact;
      }

      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      <AnimatePresence>
        {visible && (
          <>
            {/* Toggle Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8, filter: "blur(8px)", y: 20 }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, scale: 0.8, filter: "blur(8px)", y: 20 }}
              transition={{ duration: 0.3 }}
              className="w-14 h-14 bg-gradient-to-r from-neon-blue to-neon-purple text-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-pointer relative"
            >
              <span className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple blur opacity-35 animate-pulse" />
              {isOpen ? <X className="w-6 h-6 text-black relative z-10" /> : <MessageSquare className="w-6 h-6 text-black relative z-10" />}
            </motion.button>

            {/* Chat Window */}
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 50 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="absolute bottom-16 right-0 w-[350px] sm:w-[400px] h-[500px] rounded-2xl border border-white/10 bg-[#09090b]/95 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col"
              >
                {/* Header */}
                <div className="flex items-center justify-between bg-black/40 px-4 py-3 border-b border-white/10">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-neon-blue" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white font-orbitron tracking-wide">ANUJ_KUMAR.EXE AI</h3>
                      <div className="flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[9px] text-neutral-400">Agent online</span>
                      </div>
                    </div>
                  </div>
                  <ShieldCheck className="w-4 h-4 text-neutral-500" />
                </div>

                {/* Messages body */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs ${
                          msg.sender === "user"
                            ? "bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/20 text-white rounded-br-none"
                            : "bg-white/5 border border-white/10 text-neutral-200 rounded-bl-none"
                        } whitespace-pre-line leading-relaxed`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white/5 border border-white/10 text-neutral-400 rounded-2xl rounded-bl-none px-4 py-3 text-xs flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Suggestions */}
                <div className="px-4 py-2 flex flex-wrap gap-1.5 border-t border-white/5 bg-black/20">
                  {SUGGESTIONS.map((sug) => (
                    <button
                      key={sug.key}
                      onClick={() => handleSend(sug.label.slice(3))}
                      className="text-[10px] text-neutral-400 bg-white/5 border border-white/5 hover:border-white/20 hover:text-white px-2 py-1 rounded-full transition-all cursor-pointer"
                    >
                      {sug.label}
                    </button>
                  ))}
                </div>

                {/* Input Footer */}
                <div className="p-3 border-t border-white/10 bg-black/40 flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Ask about skills, code, or portfolio..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend(inputValue)}
                    className="flex-1 bg-[#121214] border border-white/5 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 outline-none focus:border-neon-blue/40"
                  />
                  <button
                    onClick={() => handleSend(inputValue)}
                    className="p-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl text-black cursor-pointer hover:opacity-95 transition-opacity"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
