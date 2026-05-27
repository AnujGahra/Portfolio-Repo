"use client";

import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import SystemDesign from "@/components/sections/SystemDesign";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import AIChatBot from "@/components/AIChatBot";
import CommandMenu from "@/components/CommandMenu";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <LoadingScreen onComplete={() => setLoading(false)} />
      
      {!loading && (
        <SmoothScroll>
          <Navbar />
          <main className="relative flex flex-col items-center w-full min-h-screen">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <SystemDesign />
            <Experience />
            <Certifications />
            <Testimonials />
            <Contact />
          </main>
          <AIChatBot />
          <CommandMenu />
        </SmoothScroll>
      )}
    </>
  );
}
