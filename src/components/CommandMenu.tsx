"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Search, Folder, Zap, Compass, Copy, ArrowRight, CornerDownLeft, Award } from "lucide-react";
import confetti from "canvas-confetti";

interface CommandItem {
  id: string;
  category: "Navigation" | "Projects" | "Actions";
  title: string;
  subtitle: string;
  shortcut?: string;
  action: () => void;
}

export default function CommandMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 150) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  const commands: CommandItem[] = [
    {
      id: "nav-home",
      category: "Navigation",
      title: "Scroll to Home",
      subtitle: "Back to the main screen",
      action: () => scrollToSection("home"),
    },
    {
      id: "nav-about",
      category: "Navigation",
      title: "Scroll to About",
      subtitle: "My background, details and metrics",
      action: () => scrollToSection("about"),
    },
    {
      id: "nav-skills",
      category: "Navigation",
      title: "Scroll to Skills",
      subtitle: "My engineering tech stack",
      action: () => scrollToSection("skills"),
    },
    {
      id: "nav-projects",
      category: "Navigation",
      title: "Scroll to Projects",
      subtitle: "Detailed case studies",
      action: () => scrollToSection("projects"),
    },
    {
      id: "nav-arch",
      category: "Navigation",
      title: "Scroll to System Architecture",
      subtitle: "Event-driven & microservice structures",
      action: () => scrollToSection("architecture"),
    },
    {
      id: "nav-exp",
      category: "Navigation",
      title: "Scroll to Experience",
      subtitle: "Work experience timeline",
      action: () => scrollToSection("experience"),
    },
    {
      id: "nav-certs",
      category: "Navigation",
      title: "Scroll to Certifications",
      subtitle: "Google Analytics & HackerRank SQL",
      action: () => scrollToSection("certifications"),
    },
    {
      id: "proj-easyair",
      category: "Projects",
      title: "EasyAir Travels",
      subtitle: "Event-driven airline platform (Kafka & Redis)",
      action: () => scrollToSection("projects"),
    },
    {
      id: "proj-agro",
      category: "Projects",
      title: "AgroConnect Social Platform",
      subtitle: "Spring Boot platform supporting 1000+ users",
      action: () => scrollToSection("projects"),
    },
    {
      id: "proj-nextlearn",
      category: "Projects",
      title: "NextLearn E-Learning",
      subtitle: "MERN stack role-based learning site",
      action: () => scrollToSection("projects"),
    },
    {
      id: "act-copy-email",
      category: "Actions",
      title: "Copy Email to Clipboard",
      subtitle: "anujgahra12@gmail.com",
      action: () => {
        navigator.clipboard.writeText("anujgahra12@gmail.com");
        confetti({ particleCount: 60, spread: 40, colors: ["#06b6d4", "#a855f7"] });
        setIsOpen(false);
      },
    },
    {
      id: "act-open-github",
      category: "Actions",
      title: "Open GitHub Profile",
      subtitle: "github.com/anujgahra",
      action: () => {
        window.open("https://github.com/anujgahra", "_blank");
        setIsOpen(false);
      },
    },
    {
      id: "act-open-linkedin",
      category: "Actions",
      title: "Open LinkedIn Profile",
      subtitle: "linkedin.com/in/anujgahra",
      action: () => {
        window.open("https://linkedin.com/in/anujgahra", "_blank");
        setIsOpen(false);
      },
    },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.title.toLowerCase().includes(search.toLowerCase()) ||
      cmd.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSelectedIndex(0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, [isOpen, filteredCommands, selectedIndex]);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(8px)", y: 20 }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
            exit={{ opacity: 0, scale: 0.8, filter: "blur(8px)", y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 left-6 z-30 hidden md:block"
          >
            <button
              onClick={() => setIsOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-white/5 bg-[#09090b]/40 backdrop-blur-md text-[10px] text-neutral-400 font-medium hover:border-white/10 hover:text-white transition-all shadow-[0_0_10px_rgba(0,0,0,0.5)]"
            >
              <span>Press</span>
              <kbd className="px-1.5 py-0.5 rounded border border-neutral-700 bg-neutral-900 text-neutral-300">⌘</kbd>
              <kbd className="px-1.5 py-0.5 rounded border border-neutral-700 bg-neutral-900 text-neutral-300">K</kbd>
              <span>to search</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2 }}
              ref={modalRef}
              className="relative w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-[#09090b]/90 text-white shadow-2xl backdrop-blur-md flex flex-col h-[400px]"
            >
              <div className="flex items-center border-b border-white/10 px-4 py-3">
                <Search className="w-4 h-4 text-neutral-400 mr-2" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSelectedIndex(0);
                  }}
                  className="w-full bg-transparent border-none text-xs outline-none text-white placeholder-neutral-500"
                />
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-3 scrollbar-thin">
                {filteredCommands.length > 0 ? (
                  <div>
                    {Array.from(new Set(filteredCommands.map((c) => c.category))).map((cat) => (
                      <div key={cat} className="space-y-1">
                        <div className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold px-3 py-2">
                          {cat}
                        </div>
                        {filteredCommands
                          .filter((c) => c.category === cat)
                          .map((cmd, index) => {
                            const absIndex = filteredCommands.findIndex((c) => c.id === cmd.id);
                            const isSelected = absIndex === selectedIndex;

                            return (
                              <button
                                key={cmd.id}
                                onClick={() => cmd.action()}
                                onMouseEnter={() => setSelectedIndex(absIndex)}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-all ${
                                  isSelected ? "bg-white/5 border border-white/10" : "border border-transparent"
                                }`}
                              >
                                <div className="flex items-center space-x-3">
                                  {cmd.category === "Navigation" && (
                                    cmd.id === "nav-certs" ? (
                                      <Award className="w-4 h-4 text-neon-blue" />
                                    ) : (
                                      <Compass className="w-4 h-4 text-neon-blue" />
                                    )
                                  )}
                                  {cmd.category === "Projects" && <Folder className="w-4 h-4 text-neon-purple" />}
                                  {cmd.category === "Actions" && <Zap className="w-4 h-4 text-neon-pink" />}
                                  <div>
                                    <div className="text-xs font-bold text-neutral-100">{cmd.title}</div>
                                    <div className="text-[10px] text-neutral-400">{cmd.subtitle}</div>
                                  </div>
                                </div>
                                {isSelected && (
                                  <div className="flex items-center space-x-1 text-[10px] text-neutral-400 font-mono">
                                    <span>Select</span>
                                    <CornerDownLeft className="w-3 h-3" />
                                  </div>
                                )}
                              </button>
                            );
                          })}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-xs text-neutral-500">No results found for &ldquo;{search}&rdquo;.</div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-white/5 bg-black/40 px-4 py-2.5 text-[10px] text-neutral-500 font-mono select-none">
                <div className="flex items-center space-x-2">
                  <span>↑↓ Navigate</span>
                  <span>Enter Select</span>
                </div>
                <div>ESC Close</div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
