"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowUp,
  Menu,
  X,
} from "lucide-react";

import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const roles = [
    "UI/UX Designer",
    "Frontend Developer",
    "React Developer",
    "Backend Developer",
    "Cybersecurity Learner",
    "MERN Stack Developer",
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  /* Particles Init */
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  /* Loader */
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  /* Role rotation */
  useEffect(() => {
    const i = setInterval(
      () => setRoleIndex((p) => (p + 1) % roles.length),
      1800
    );
    return () => clearInterval(i);
  }, []);

  /* Scroll tracking */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((y / h) * 100);
      setShowScrollTop(y > 350);

      ["home", "about", "skills", "projects", "contact"].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= 160 && r.bottom >= 160) setActiveSection(id);
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Mouse glow */
  useEffect(() => {
    const move = (e: MouseEvent) =>
      setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  /* Disable scroll on menu */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  if (loading) {
    return (
      <div className="h-screen w-full bg-black flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-purple-400">
            Mohammed Ajmal Khan
          </h1>
          <div className="h-[3px] bg-purple-500 mt-6 rounded-full animate-pulse" />
        </motion.div>
      </div>
    );
  }

  return (
    <main className="relative bg-black text-white min-h-screen overflow-hidden">
      {/* Mouse Glow */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, rgba(168,85,247,0.18), transparent 60%)`,
        }}
      />

      {/* Particles */}
      <Particles
        init={particlesInit}
        className="absolute inset-0 z-0"
        options={{
          fullScreen: false,
          particles: {
            number: {
              value: 70,
              density: { enable: true, width: 900, height: 900 },
            },
            color: { value: "#a855f7" },
            links: {
              enable: true,
              color: "#a855f7",
              distance: 140,
              opacity: 0.35,
              width: 1,
            },
            move: { enable: true, speed: 1.5 },
            opacity: { value: 0.55 },
            size: { value: { min: 1, max: 3 } },
          },
        }}
      />

      {/* Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-purple-500 z-[999]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="font-bold text-lg text-purple-400 whitespace-nowrap">
            Mohammed Ajmal Khan
          </h1>

          <nav className="hidden md:flex gap-8 text-sm">
            {["home", "about", "skills", "projects", "contact"].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`${
                  activeSection === id
                    ? "text-purple-400"
                    : "text-gray-300"
                } hover:text-purple-400 transition`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden"
          >
            <Menu />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              className="md:hidden bg-black px-6 pb-6"
            >
              {["home", "about", "skills", "projects", "contact"].map((id) => (
                <button
                  key={id}
                  onClick={() => {
                    setMenuOpen(false);
                    document
                      .getElementById(id)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="block py-3 text-left w-full text-gray-300 hover:text-purple-400"
                >
                  {id.toUpperCase()}
                </button>
              ))}
              <button
                onClick={() => setMenuOpen(false)}
                className="absolute top-4 right-4"
              >
                <X />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="pt-40 pb-24 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16"
      >
        <div>
          <h2 className="text-5xl font-extrabold text-purple-400 whitespace-nowrap">
            Mohammed Ajmal Khan
          </h2>

          <motion.p
            key={roleIndex}
            className="mt-5 text-lg font-semibold text-gray-200"
          >
            {roles[roleIndex]}
          </motion.p>

          <p className="mt-6 text-gray-400 max-w-xl">
            I craft premium, Apple-grade web experiences with modern UI,
            strong full-stack architecture, and cybersecurity-first thinking.
          </p>
        </div>
      </section>

      {/* About */}
      <Section id="about" title="About Me">
        <p className="max-w-4xl text-gray-300">
          I’m <span className="text-purple-400 font-semibold">Mohammed Ajmal Khan</span>, a
          developer obsessed with elite UI/UX, performance-focused full-stack systems,
          and security-driven engineering. I build products that feel premium,
          load fast, and stay resilient.
        </p>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills">
        <div className="grid md:grid-cols-3 gap-6">
          <SkillCard title="Frontend" skills={["HTML", "CSS", "React", "Tailwind"]} />
          <SkillCard title="Backend" skills={["Node.js", "Express", "MongoDB"]} />
          <SkillCard title="Cybersecurity" skills={["Kali", "Nmap", "Burp Suite"]} />
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact">
        <div className="space-y-4">
          <p className="flex gap-3"><Mail className="text-purple-400" /> rk506391@gmail.com</p>
          <p className="flex gap-3"><Phone className="text-purple-400" /> 7702344610</p>
        </div>
      </Section>

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 bg-purple-500 text-black p-3 rounded-full"
        >
          <ArrowUp />
        </button>
      )}

      <footer className="py-6 text-center text-gray-500">
        © {new Date().getFullYear()} Mohammed Ajmal Khan
      </footer>
    </main>
  );
}

/* Components */
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold text-purple-400 mb-6">{title}</h2>
      {children}
    </section>
  );
}

function SkillCard({
  title,
  skills,
}: {
  title: string;
  skills: string[];
}) {
  return (
    <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
      <h3 className="text-purple-400 font-semibold">{title}</h3>
      <div className="flex flex-wrap gap-2 mt-4">
        {skills.map((s) => (
          <span key={s} className="text-sm bg-purple-500/10 px-3 py-1 rounded-full">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
