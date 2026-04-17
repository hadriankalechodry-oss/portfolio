"use client";

import { useEffect } from "react";
import { Mail, ExternalLink, Code2, Briefcase } from "lucide-react";

// ─── Edit your data here ──────────────────────────────────────────────────────

const TAGLINE = "Building things that matter.";

const BIO = `I'm a student building tools that make powerful information accessible to everyone. Currently working on CapitolWatch — an AI-powered platform tracking congressional stock trades for financial transparency.`;

const SOCIAL = {
  email: "hadriankalechodry@gmail.com",
  linkedin: "https://www.linkedin.com/in/hadrian-chodry-3253633a9/",
};

type ProjectStatus = "Live" | "In Progress" | "Coming Soon";

interface Project {
  name: string;
  description: string;
  tech: string[];
  status: ProjectStatus;
  liveUrl: string;
  sourceUrl: string;
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    name: "CapitolWatch",
    description:
      "AI-powered congressional stock trading tracker. Exposes what politicians are trading, calculates trade significance relative to their net worth, and uses AI to explain what it means. Free for everyone.",
    tech: ["Next.js", "TypeScript", "Claude AI", "PostgreSQL", "Prisma", "Supabase"],
    status: "In Progress",
    liveUrl: "#",
    sourceUrl: "#",
    featured: true,
  },
  {
    name: "Personal Website",
    description: "You're looking at it.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Live",
    liveUrl: "#",
    sourceUrl: "#",
  },
];

// ─── Status badge config ──────────────────────────────────────────────────────

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Live: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  "In Progress": "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  "Coming Soon": "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
};

// ─── Scroll reveal hook ───────────────────────────────────────────────────────

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

// ─── Components ───────────────────────────────────────────────────────────────

function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12"
      style={{ background: "linear-gradient(to bottom, rgba(10,10,15,0.95) 0%, transparent 100%)", backdropFilter: "blur(8px)" }}>
      <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] opacity-80" style={{ fontFamily: "var(--font-outfit)" }}>
        HC
      </span>
      <div className="flex gap-6 text-sm text-[#6B7280]">
        {["About", "Projects", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hover:text-[#F0F0F5] transition-colors duration-200"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(212,175,55,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Pulse dot */}
        <div className="flex justify-center mb-8">
          <span
            className="pulse-dot inline-block w-2 h-2 rounded-full"
            style={{ backgroundColor: "#D4AF37" }}
          />
        </div>

        <h1
          className="text-6xl md:text-8xl font-black tracking-tight mb-6 leading-none"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          <span className="gold-gradient">Hadrian</span>
          <br />
          <span className="text-[#F0F0F5]">Chodry</span>
        </h1>

        <p
          className="text-lg md:text-xl text-[#6B7280] tracking-wide max-w-lg mx-auto"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          {TAGLINE}
        </p>

        <div className="flex justify-center gap-4 mt-12">
          <a
            href="#projects"
            className="px-7 py-3 rounded-full text-sm font-semibold text-[#0A0A0F] transition-all duration-200 hover:opacity-90 hover:scale-105"
            style={{ backgroundColor: "#D4AF37", fontFamily: "var(--font-dm-sans)" }}
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-7 py-3 rounded-full text-sm font-semibold border transition-all duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
            style={{ borderColor: "#2A2A3A", color: "#6B7280", fontFamily: "var(--font-dm-sans)" }}
          >
            Contact
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <div className="w-px h-8 bg-[#D4AF37]" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
        <span className="text-xs tracking-widest uppercase text-[#6B7280]">Scroll</span>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-28 px-6 md:px-12 max-w-4xl mx-auto">
      <div className="reveal">
        <h2
          className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-4"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          About
        </h2>
        <p
          className="text-2xl md:text-3xl font-medium text-[#F0F0F5] leading-relaxed max-w-2xl"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          {BIO}
        </p>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const delay = index * 80;

  return (
    <div
      className={`reveal card-hover rounded-2xl p-7 border flex flex-col gap-5 ${project.featured ? "md:col-span-2" : ""}`}
      style={{
        background: "#12121A",
        borderColor: "#1E1E2E",
        transitionDelay: `${delay}ms`,
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          {project.featured && (
            <span
              className="text-xs font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full border"
              style={{ color: "#D4AF37", borderColor: "rgba(212,175,55,0.3)", background: "rgba(212,175,55,0.08)" }}
            >
              Featured
            </span>
          )}
        </div>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_STYLES[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      {/* Name */}
      <h3
        className="text-2xl font-bold text-[#F0F0F5]"
        style={{ fontFamily: "var(--font-outfit)" }}
      >
        {project.name}
      </h3>

      {/* Description */}
      <p
        className="text-[#6B7280] leading-relaxed flex-1"
        style={{ fontFamily: "var(--font-dm-sans)" }}
      >
        {project.description}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2">
        {project.tech.map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium px-2.5 py-1 rounded-md"
            style={{ background: "#1A1A28", color: "#9CA3AF", border: "1px solid #2A2A3A" }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-3 pt-1">
        <a
          href={project.liveUrl}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-85"
          style={{ background: "#D4AF37", color: "#0A0A0F", fontFamily: "var(--font-dm-sans)" }}
        >
          <ExternalLink size={14} />
          View Project
        </a>
        <a
          href={project.sourceUrl}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border transition-all duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
          style={{ borderColor: "#2A2A3A", color: "#6B7280", fontFamily: "var(--font-dm-sans)" }}
        >
          <Code2 size={14} />
          Source Code
        </a>
      </div>
    </div>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-28 px-6 md:px-12 max-w-5xl mx-auto">
      <div className="reveal mb-14">
        <h2
          className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-4"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          Projects
        </h2>
        <p
          className="text-3xl md:text-4xl font-bold text-[#F0F0F5]"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          Things I&apos;ve Built
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  const links = [
    {
      label: "Email",
      href: `mailto:${SOCIAL.email}`,
      icon: <Mail size={20} />,
    },
    {
      label: "LinkedIn",
      href: SOCIAL.linkedin,
      icon: <Briefcase size={20} />,
    },
  ];

  return (
    <section id="contact" className="py-28 px-6 md:px-12 max-w-4xl mx-auto">
      <div className="reveal">
        <h2
          className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-4"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          Contact
        </h2>
        <p
          className="text-3xl md:text-4xl font-bold text-[#F0F0F5] mb-4"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          Get In Touch
        </p>
        <p
          className="text-[#6B7280] mb-12 max-w-md"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          Have a project in mind or just want to say hi? I&apos;m always open to new ideas and conversations.
        </p>

        <div className="flex flex-wrap gap-4">
          {links.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="flex items-center gap-3 px-5 py-3 rounded-xl border text-sm font-medium transition-all duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] group"
              style={{ borderColor: "#1E1E2E", color: "#6B7280", background: "#12121A", fontFamily: "var(--font-dm-sans)" }}
            >
              <span className="transition-colors duration-200 group-hover:text-[#D4AF37]">{icon}</span>
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t py-8 px-6 text-center" style={{ borderColor: "#1E1E2E" }}>
      <p className="text-xs text-[#3A3A4A]" style={{ fontFamily: "var(--font-dm-sans)" }}>
        Built with Next.js + Claude Code &mdash; &copy; {new Date().getFullYear()} Hadrian Chodry
      </p>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  useScrollReveal();

  return (
    <main>
      <NavBar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
