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

  // Mouse Glow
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

  // Particles Init
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  // Welcome Loader
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  // Rotating Role Text
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  // Scroll progress + active section + scroll top button
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);

      setShowScrollTop(scrollTop > 350);

      const sections = ["home", "about", "skills", "projects", "contact"];

      for (let i = 0; i < sections.length; i++) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(sections[i]);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Disable scrolling when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  // Mouse Move Glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Scroll To Top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMobileNavClick = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  // Loader Screen
  if (loading) {
    return (
      <div className="h-screen w-full bg-black flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-[-200px] left-[-200px] w-[520px] h-[520px] bg-purple-500/30 blur-[150px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-200px] right-[-200px] w-[520px] h-[520px] bg-fuchsia-500/20 blur-[150px] rounded-full animate-pulse" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="z-10 text-center px-6"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-400 tracking-tight">
            Mohammed Ajmal Khan
          </h1>

          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Welcome to my portfolio
          </p>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8 }}
            className="h-[3px] bg-purple-500 mt-8 rounded-full"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <main className="relative bg-black text-white min-h-screen overflow-hidden">
      {/* Mouse Glow Effect */}
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, rgba(168, 85, 247, 0.18), transparent 60%)`,
        }}
      />

      {/* Particles Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          particles: {
            number: {
              value: 70,
              density: { enable: true },
            },
            color: { value: "#a855f7" },
            links: {
              enable: true,
              color: "#a855f7",
              distance: 140,
              opacity: 0.35,
              width: 1,
            },
            move: {
              enable: true,
              speed: 1.5,
              direction: "none",
              outModes: { default: "out" },
            },
            opacity: { value: 0.55 },
            size: { value: { min: 1, max: 3 } },
          },
          detectRetina: true,
        }}
        className="absolute inset-0 z-[0] opacity-70 pointer-events-none"
      />

      {/* Background Glow Blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-250px] left-[-250px] w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[170px]" />
        <div className="absolute bottom-[-250px] right-[-250px] w-[600px] h-[600px] bg-fuchsia-500/20 rounded-full blur-[170px]" />
      </div>

      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[4px] bg-purple-500 z-[9999]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navbar */}
      <header className="fixed top-0 w-full z-[9999] bg-black/70 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-4 relative">
          <h1
            className="text-lg sm:text-xl font-bold tracking-tight text-white select-none"
            style={{
              transform: "translateZ(0)",
              textShadow: "0px 0px 18px rgba(168,85,247,0.45)",
            }}
          >
            Mohammed <span className="text-purple-400">Ajmal</span> Khan
          </h1>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-10 text-gray-300 text-sm font-medium">
            <NavItem name="Home" id="home" active={activeSection} />
            <NavItem name="About" id="about" active={activeSection} />
            <NavItem name="Skills" id="skills" active={activeSection} />
            <NavItem name="Projects" id="projects" active={activeSection} />
            <NavItem name="Contact" id="contact" active={activeSection} />
          </nav>

          {/* Desktop Button */}
          <a
            href="#contact"
            className="hidden md:block px-5 py-2 rounded-2xl bg-purple-500 text-black font-semibold hover:bg-white transition shadow-lg shadow-purple-500/20"
          >
            Hire Me
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-gray-300 hover:text-purple-400 transition"
          >
            <Menu size={28} />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.3 }}
              className="md:hidden absolute top-0 left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 z-[9999]"
            >
              <div className="flex items-center justify-between px-6 py-4">
                <h1 className="text-lg font-bold tracking-tight text-white">
                  Mohammed <span className="text-purple-400">Ajmal</span> Khan
                </h1>

                <button
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 hover:text-purple-400 transition"
                >
                  <X size={28} />
                </button>
              </div>

              <div className="flex flex-col gap-6 px-6 pb-8 text-gray-200 text-lg font-medium">
                <button
                  onClick={() => handleMobileNavClick("home")}
                  className="text-left hover:text-purple-400 transition"
                >
                  Home
                </button>

                <button
                  onClick={() => handleMobileNavClick("about")}
                  className="text-left hover:text-purple-400 transition"
                >
                  About
                </button>

                <button
                  onClick={() => handleMobileNavClick("skills")}
                  className="text-left hover:text-purple-400 transition"
                >
                  Skills
                </button>

                <button
                  onClick={() => handleMobileNavClick("projects")}
                  className="text-left hover:text-purple-400 transition"
                >
                  Projects
                </button>

                <button
                  onClick={() => handleMobileNavClick("contact")}
                  className="text-left hover:text-purple-400 transition"
                >
                  Contact
                </button>

                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-3 px-5 py-3 rounded-2xl bg-purple-500 text-black font-semibold hover:bg-white transition text-center shadow-lg shadow-purple-500/20"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section id="home" className="relative z-10 pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <p className="text-purple-400 font-semibold mb-3 text-sm sm:text-base">
              👋 Hello, I’m
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-purple-400 tracking-tight whitespace-nowrap">
              Mohammed Ajmal Khan
            </h2>

            <motion.p
              key={roleIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-5 text-gray-100 text-base sm:text-lg font-semibold"
            >
              {roles[roleIndex]}
            </motion.p>

            <p className="mt-6 text-gray-400 leading-relaxed text-sm sm:text-base max-w-xl">
              I craft premium web experiences with modern UI/UX and strong full-stack
              development skills. Alongside development, I actively explore cybersecurity
              to build applications that are not only beautiful — but resilient.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <a
                href="#projects"
                className="px-6 py-3 rounded-2xl bg-purple-500 text-black font-semibold hover:bg-white transition shadow-lg shadow-purple-500/20"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="px-6 py-3 rounded-2xl border border-purple-500 text-purple-400 font-semibold hover:bg-purple-500 hover:text-black transition"
              >
                Contact
              </a>
            </div>

            <div className="flex gap-6 mt-8 text-gray-400">
              <a href="https://github.com/batman22-hacker" target="_blank">
                <Github className="hover:text-purple-400 transition" />
              </a>

              <a
                href="https://www.linkedin.com/in/mohammed-ajmal-khan-0a8b7a304/"
                target="_blank"
              >
                <Linkedin className="hover:text-purple-400 transition" />
              </a>

              <a href="mailto:rk506391@gmail.com">
                <Mail className="hover:text-purple-400 transition" />
              </a>
            </div>
          </motion.div>

          {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-500/10"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-purple-400 tracking-tight">
              Cyber + Development
            </h3>

            <p className="mt-4 text-gray-300 leading-relaxed text-sm sm:text-base">
              Blending full-stack development with cybersecurity knowledge to engineer
              secure, scalable and premium digital products.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-7">
              {["⚡ Full Stack", "🔐 Cybersecurity", "🚀 Projects", "🎯 Learning"].map(
                (item) => (
                  <div
                    key={item}
                    className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-4 text-center hover:scale-105 transition text-sm sm:text-base"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <Section id="about" title="About Me">
        <p className="mt-5 text-gray-300 leading-relaxed max-w-4xl text-sm sm:text-base">
          I’m Mohammed Ajmal Khan — a highly driven developer with a deep obsession for
          modern UI/UX, premium web interfaces, and performance-focused full-stack
          engineering.
          <br />
          <br />
          I thrive on crafting sleek, responsive applications that feel smooth, futuristic,
          and polished — while also exploring cybersecurity to ensure everything I build
          is secure, resilient, and future-proof.
          <br />
          <br />
          My mission is clear: to become a top-tier Full Stack Developer and Cybersecurity
          Specialist who builds products that look elite, run insanely fast, and stay unbreakable.
        </p>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills">
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <SkillCard
            title="Frontend"
            skills={["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"]}
          />
          <SkillCard
            title="Backend"
            skills={["Node.js", "Express.js", "MongoDB", "REST API"]}
          />
          <SkillCard
            title="Cybersecurity"
            skills={["Kali Linux", "Nmap", "Burp Suite", "Website Recon"]}
          />
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects">
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <ProjectCard
            title="🍔 Food Ordering App"
            desc="A modern food ordering platform with cart, smooth UI, and scalable design."
            tech="React, Node.js, MongoDB"
            link="https://github.com/batman22-hacker"
          />

          <ProjectCard
            title="🔍 ReconX Website Scanner"
            desc="A cybersecurity recon tool to scan websites and extract domain intelligence."
            tech="Python, Kali Linux, Nmap"
            link="https://github.com/batman22-hacker"
          />

          <ProjectCard
            title="🛡 Cybersecurity Event App"
            desc="A platform for managing cybersecurity events, registrations and schedules."
            tech="Full Stack Project"
            link="https://github.com/batman22-hacker"
          />
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact">
        <p className="mt-5 text-gray-300 text-sm sm:text-base">
          Want to collaborate or hire me? Let’s build something insane 🚀
        </p>

        <div className="mt-8 space-y-5 text-gray-300 text-sm sm:text-base">
          <p className="flex items-center gap-3">
            <Mail size={18} className="text-purple-400" />
            <a
              href="mailto:rk506391@gmail.com"
              className="text-purple-400 hover:underline"
            >
              rk506391@gmail.com
            </a>
          </p>

          <p className="flex items-center gap-3">
            <Phone size={18} className="text-purple-400" />
            <a href="tel:7702344610" className="text-purple-400 hover:underline">
              7702344610
            </a>
          </p>

          <p className="flex items-center gap-3">
            <Github size={18} className="text-purple-400" />
            <a
              href="https://github.com/batman22-hacker"
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              batman22-hacker
            </a>
          </p>

          <p className="flex items-center gap-3">
            <Linkedin size={18} className="text-purple-400" />
            <a
              href="https://www.linkedin.com/in/mohammed-ajmal-khan-0a8b7a304/"
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              Mohammed Ajmal Khan
            </a>
          </p>
        </div>
      </Section>

      {/* Scroll To Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-purple-500 text-black p-3 rounded-full shadow-lg hover:bg-white transition z-[9999]"
        >
          <ArrowUp />
        </button>
      )}

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-gray-500 border-t border-white/10 px-6">
        © {new Date().getFullYear()} Mohammed Ajmal Khan | All Rights Reserved
      </footer>
    </main>
  );
}

/* Navbar Item */
function NavItem({
  name,
  id,
  active,
}: {
  name: string;
  id: string;
  active: string;
}) {
  return (
    <a
      href={`#${id}`}
      className={`relative transition font-medium ${
        active === id ? "text-purple-400" : "text-gray-300"
      }`}
    >
      {name}
      <span
        className={`absolute left-0 -bottom-1 h-[2px] bg-purple-400 transition-all duration-500 ${
          active === id ? "w-full" : "w-0"
        }`}
      />
    </a>
  );
}

/* Section Wrapper */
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
    <motion.section
      id={id}
      className="relative z-10 py-20 border-t border-white/10 px-4 sm:px-6"
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 tracking-tight">
          {title}
        </h2>
        {children}
      </div>
    </motion.section>
  );
}

/* Skill Card */
function SkillCard({ title, skills }: { title: string; skills: string[] }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-400 transition shadow-lg shadow-purple-500/5"
    >
      <h3 className="text-lg sm:text-xl font-bold text-purple-400 tracking-tight">
        {title}
      </h3>

      <div className="flex flex-wrap gap-2 mt-5">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-gray-200 text-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/* Project Card */
function ProjectCard({
  title,
  desc,
  tech,
  link,
}: {
  title: string;
  desc: string;
  tech: string;
  link: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-400 transition flex flex-col justify-between shadow-lg shadow-purple-500/5"
    >
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-purple-400 tracking-tight">
          {title}
        </h3>

        <p className="mt-4 text-gray-300 leading-relaxed text-sm sm:text-base">
          {desc}
        </p>

        <p className="mt-4 text-sm text-gray-400">Tech: {tech}</p>
      </div>

      <a
        href={link}
        target="_blank"
        className="mt-7 inline-block px-4 py-3 rounded-2xl bg-purple-500 text-black font-semibold hover:bg-white transition text-center shadow-lg shadow-purple-500/20"
      >
        View GitHub
      </a>
    </motion.div>
  );
}
