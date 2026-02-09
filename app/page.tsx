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

import Particles from "react-tsparticles";
import type { Engine } from "tsparticles-engine";
import { loadFull } from "tsparticles";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Mouse Glow
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const roles = [
    "UI/UX Enthusiast",
    "Frontend Developer",
    "React Developer",
    "Backend Developer",
    "Cybersecurity Learner",
    "MERN Stack Developer",
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  // Particles Init
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadFull(engine);
  }, []);

  // Welcome Loader
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  // Rotating Role Text
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);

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

      setShowScrollTop(scrollTop > 300);

      const sections = ["home", "about", "skills", "projects", "contact"];

      for (let i = 0; i < sections.length; i++) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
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
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [menuOpen]);

  // Mouse Move Glow Tracking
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
          <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-500/30 blur-[140px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-fuchsia-500/20 blur-[140px] rounded-full animate-pulse" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="z-10 text-center px-6"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-400 tracking-wide">
            Mohammed Ajmal Khan
          </h1>

          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Welcome to my portfolio
          </p>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2 }}
            className="h-[3px] bg-purple-500 mt-8 rounded-full"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <main className="relative bg-black text-white min-h-screen overflow-hidden">
      {/* Mouse Follow Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-10 opacity-40 blur-[120px]"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(168,85,247,0.55), transparent 55%)`,
        }}
      />

      {/* Particles Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: "transparent" },
          fpsLimit: 60,
          particles: {
            number: {
              value: 120,
              density: { enable: true, area: 900 },
            },
            color: { value: "#a855f7" },
            links: {
              enable: true,
              color: "#a855f7",
              distance: 150,
              opacity: 0.6,
              width: 1,
            },
            move: {
              enable: true,
              speed: 2.2,
              direction: "none",
              outModes: { default: "out" },
            },
            opacity: { value: 0.9 },
            size: { value: { min: 1, max: 4 } },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
              onClick: { enable: true, mode: "push" },
            },
            modes: {
              repulse: { distance: 140, duration: 0.4 },
              push: { quantity: 3 },
            },
          },
          detectRetina: true,
        }}
        className="absolute inset-0 z-0 opacity-100"
      />

      {/* Glow Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-250px] left-[-250px] w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[160px]" />
        <div className="absolute bottom-[-250px] right-[-250px] w-[600px] h-[600px] bg-fuchsia-500/20 rounded-full blur-[160px]" />
      </div>

      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[4px] bg-purple-500 z-[999]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-4 relative z-20">
          <h1 className="text-xl font-bold">
            Ajmal<span className="text-purple-400">.</span>
          </h1>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 text-gray-300 text-sm font-medium">
            <NavItem name="Home" id="home" active={activeSection} />
            <NavItem name="About" id="about" active={activeSection} />
            <NavItem name="Skills" id="skills" active={activeSection} />
            <NavItem name="Projects" id="projects" active={activeSection} />
            <NavItem name="Contact" id="contact" active={activeSection} />
          </nav>

          {/* Desktop Button */}
          <a
            href="#contact"
            className="hidden md:block px-4 py-2 rounded-xl bg-purple-500 text-black font-semibold hover:bg-white transition"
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
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.3 }}
              className="md:hidden absolute top-0 left-0 w-full bg-black/95 backdrop-blur border-b border-white/10 z-50"
            >
              <div className="flex items-center justify-between px-6 py-4">
                <h1 className="text-xl font-bold">
                  Ajmal<span className="text-purple-400">.</span>
                </h1>

                <button
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 hover:text-purple-400 transition"
                >
                  <X size={28} />
                </button>
              </div>

              <div className="flex flex-col gap-5 px-6 pb-6 text-gray-200 text-lg font-medium">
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
                  className="mt-2 px-4 py-3 rounded-xl bg-purple-500 text-black font-semibold hover:bg-white transition text-center"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative z-10 pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <p className="text-purple-400 font-semibold mb-2">
              👋 Hello, I’m
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-purple-400 whitespace-nowrap">
              Mohammed Ajmal Khan
            </h2>

            <motion.p
              key={roleIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-4 text-gray-200 text-base sm:text-lg font-semibold"
            >
              {roles[roleIndex]}
            </motion.p>

            <p className="mt-6 text-gray-400 leading-relaxed text-sm sm:text-base max-w-xl">
              I craft modern, responsive, high-performance web applications and
              sharpen my cybersecurity skills to build systems that are not only
              beautiful, but secure, scalable, and production-ready.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <a
                href="#projects"
                className="px-5 py-3 rounded-xl bg-purple-500 text-black font-semibold hover:bg-white transition"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="px-5 py-3 rounded-xl border border-purple-500 text-purple-400 font-semibold hover:bg-purple-500 hover:text-black transition"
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
            className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-lg"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-purple-400">
              Cyber + Development
            </h3>

            <p className="mt-3 text-gray-300 leading-relaxed text-sm sm:text-base">
              Combining full-stack development with cybersecurity knowledge to
              engineer secure, premium digital experiences.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              {["⚡ Full Stack", "🔐 Cybersecurity", "🚀 Projects", "🎯 Learning"].map(
                (item) => (
                  <div
                    key={item}
                    className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4 text-center hover:scale-105 transition text-sm sm:text-base"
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
        <p className="mt-6 text-gray-300 leading-relaxed max-w-3xl text-sm sm:text-base">
          Hi, I’m{" "}
          <span className="text-purple-400 font-semibold">
            Mohammed Ajmal Khan
          </span>
          — a developer obsessed with crafting sleek, modern web applications
          that feel smooth, premium, and professional.
          <br />
          <br />
          I specialize in frontend and backend development, and I’m actively
          sharpening my cybersecurity knowledge to build systems that are not
          just visually impressive, but also secure and reliable.
          <br />
          <br />
          My goal is to master full-stack engineering, blend it with security
          expertise, and create real-world digital products that are scalable,
          impactful, and future-ready.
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
            desc="A modern food ordering web app with menu browsing, cart system and smooth UI."
            tech="React, Node.js, MongoDB"
            link="https://github.com/batman22-hacker"
          />

          <ProjectCard
            title="🔍 ReconX Website Scanner"
            desc="A recon tool that scans websites and collects domain info for security analysis."
            tech="Python, Kali Linux, Nmap"
            link="https://github.com/batman22-hacker"
          />

          <ProjectCard
            title="🛡 Cybersecurity Event App"
            desc="A platform to manage cybersecurity events, registrations, schedules, and participants."
            tech="Full Stack Project"
            link="https://github.com/batman22-hacker"
          />
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact">
        <p className="mt-6 text-gray-300 text-sm sm:text-base">
          Want to collaborate or hire me? Let’s connect and build something
          legendary 🚀
        </p>

        <div className="mt-8 space-y-4 text-gray-300 text-sm sm:text-base">
          <p className="flex items-center gap-2">
            <Mail size={18} className="text-purple-400" />
            <a
              href="mailto:rk506391@gmail.com"
              className="text-purple-400 hover:underline"
            >
              rk506391@gmail.com
            </a>
          </p>

          <p className="flex items-center gap-2">
            <Phone size={18} className="text-purple-400" />
            <a href="tel:7702344610" className="text-purple-400 hover:underline">
              7702344610
            </a>
          </p>

          <p className="flex items-center gap-2">
            <Github size={18} className="text-purple-400" />
            <a
              href="https://github.com/batman22-hacker"
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              batman22-hacker
            </a>
          </p>

          <p className="flex items-center gap-2">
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
          className="fixed bottom-6 right-6 bg-purple-500 text-black p-3 rounded-full shadow-lg hover:bg-white transition z-50"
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
      className={`relative transition ${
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
      className="relative z-10 py-14 sm:py-16 border-t border-white/10 px-4 sm:px-6"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-purple-400">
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
      className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-400 transition"
    >
      <h3 className="text-lg sm:text-xl font-bold text-purple-400">{title}</h3>

      <div className="flex flex-wrap gap-2 mt-4">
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
      className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-400 transition flex flex-col justify-between"
    >
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-purple-400">{title}</h3>
        <p className="mt-3 text-gray-300 leading-relaxed text-sm sm:text-base">
          {desc}
        </p>
        <p className="mt-4 text-sm text-gray-400">Tech: {tech}</p>
      </div>

      <a
        href={link}
        target="_blank"
        className="mt-6 inline-block px-4 py-2 rounded-xl bg-purple-500 text-black font-semibold hover:bg-white transition text-center"
      >
        View GitHub
      </a>
    </motion.div>
  );
}
