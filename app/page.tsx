"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Briefcase,
  Code,
  Terminal,
  Sparkles,
  Layers,
  Flame,
  Radio,
} from "lucide-react";

// ─── Edit your data here ──────────────────────────────────────────────────────

const TAGLINE = "Building tools that make powerful information accessible to everyone.";

const BIO = `Student developer focused on financial transparency and civic tech. Currently building CapitolWatch — an AI-powered platform tracking congressional stock trades, so voters can see what politicians are trading and what it actually means.`;

const SOCIAL = {
  email: "hadriankalechodry@gmail.com",
  linkedin: "https://www.linkedin.com/in/hadrian-chodry-3253633a9/",
};

const NOW = {
  status: "Active",
  detail: "Building CapitolWatch v1",
  location: "Remote",
};

const STACK = [
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Claude",
  "Postgres",
  "Prisma",
  "Supabase",
  "Vercel",
  "tRPC",
  "React",
];

type ProjectStatus = "Live" | "In Progress" | "Coming Soon";

interface Project {
  name: string;
  tag: string;
  description: string;
  tech: string[];
  status: ProjectStatus;
  liveUrl: string;
  sourceUrl: string;
}

const FEATURED: Project = {
  name: "CapitolWatch",
  tag: "Flagship",
  description:
    "An AI-powered tracker for congressional stock trades. Surfaces what politicians are trading, weighs each trade against their net worth, and uses a language model to explain why it matters — in plain English. Free, forever.",
  tech: ["Next.js", "TypeScript", "Claude", "Postgres", "Prisma", "Supabase"],
  status: "In Progress",
  liveUrl: "#",
  sourceUrl: "#",
};

const SECONDARY: Project = {
  name: "This Site",
  tag: "Personal",
  description: "Hand-built. No template. Iterated until it felt right.",
  tech: ["Next.js 16", "Tailwind v4", "TypeScript"],
  status: "Live",
  liveUrl: "#",
  sourceUrl: "#",
};

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── Pointer-tracked bento tile ───────────────────────────────────────────────

function Tile({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`tile ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

// ─── Labels ───────────────────────────────────────────────────────────────────

function EyebrowLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-[0.7rem] font-medium tracking-[0.18em] uppercase text-[var(--color-gold)]/80 font-[family-name:var(--font-mono)]">
      {children}
    </span>
  );
}

// ─── Components ───────────────────────────────────────────────────────────────

function NavBar() {
  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-10 py-4"
      style={{
        background: "linear-gradient(to bottom, rgba(11,11,16,0.85), rgba(11,11,16,0))",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
    >
      <a
        href="#top"
        className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[0.72rem] tracking-[0.2em] uppercase text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
      >
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]" />
        HC <span className="text-[var(--color-ink-dim)]">/ portfolio</span>
      </a>
      <div className="hidden sm:flex items-center gap-7 text-[0.82rem] text-[var(--color-ink-muted)]">
        {["Work", "About", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="nav-link hover:text-[var(--color-ink)]"
          >
            {item}
          </a>
        ))}
      </div>
      <a
        href={`mailto:${SOCIAL.email}`}
        className="btn-spring hidden sm:inline-flex items-center gap-1.5 text-[0.82rem] font-medium px-3.5 py-1.5 rounded-full border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
      >
        Get in touch <ArrowUpRight size={13} strokeWidth={2} />
      </a>
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[100dvh] pt-28 md:pt-36 pb-20 px-6 md:px-10 max-w-[1320px] mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-end">
        {/* Left — text column */}
        <div className="md:col-span-7 lg:col-span-7">
          <div className="reveal flex items-center gap-2.5 mb-8" style={{ ["--i" as string]: 0 }}>
            <span className="relative inline-flex">
              <span className="pulse-dot w-2 h-2 rounded-full bg-[var(--color-gold)]" />
              <span className="pulse-ring" />
            </span>
            <EyebrowLabel>Available · Spring 2026</EyebrowLabel>
          </div>

          <h1
            className="reveal font-[family-name:var(--font-display)] font-semibold text-[var(--color-ink)] leading-[0.95] tracking-[-0.03em] text-[2.85rem] sm:text-[3.6rem] md:text-[4.4rem] lg:text-[5rem]"
            style={{ ["--i" as string]: 1 }}
          >
            Hadrian Chodry.
            <br />
            <span className="text-[var(--color-ink-muted)]">
              Building quiet yet
            </span>{" "}
            <span className="text-[var(--color-gold)]">powerful&nbsp;tools.</span>
          </h1>

          <p
            className="reveal mt-7 text-[var(--color-ink-muted)] text-base md:text-[1.05rem] leading-relaxed max-w-[52ch]"
            style={{ ["--i" as string]: 2 }}
          >
            {TAGLINE}
          </p>

          <div
            className="reveal mt-10 flex flex-wrap gap-3"
            style={{ ["--i" as string]: 3 }}
          >
            <a
              href="#work"
              className="btn-spring inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.9rem] font-medium bg-[var(--color-gold)] text-[#15120a] hover:bg-[var(--color-gold-soft)]"
            >
              See the work
              <ArrowRight size={15} strokeWidth={2.25} />
            </a>
            <a
              href="#contact"
              className="btn-spring inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.9rem] font-medium border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
            >
              Say hello
            </a>
          </div>
        </div>

        {/* Right — status aside */}
        <div className="md:col-span-5 lg:col-span-5 md:pl-6">
          <Tile
            className="reveal p-6 md:p-7"
            style={{ ["--i" as string]: 2 } as React.CSSProperties}
          >
            <div className="flex items-start justify-between mb-6">
              <EyebrowLabel>Now</EyebrowLabel>
              <div className="flex items-center gap-1.5 text-[0.72rem] font-[family-name:var(--font-mono)] text-[var(--color-ink-muted)]">
                <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {NOW.status}
              </div>
            </div>

            <p className="font-[family-name:var(--font-display)] text-[1.35rem] md:text-[1.5rem] leading-tight text-[var(--color-ink)] tracking-[-0.01em]">
              {NOW.detail}
            </p>
            <p className="text-[var(--color-ink-muted)] text-sm mt-2 leading-relaxed">
              Shipping a public beta of the congressional trading tracker.
            </p>

            <div className="mt-6 pt-5 border-t border-[var(--color-border)] grid grid-cols-2 gap-4">
              <div>
                <div className="text-[0.68rem] uppercase tracking-[0.16em] text-[var(--color-ink-dim)] font-[family-name:var(--font-mono)]">
                  Role
                </div>
                <div className="mt-1 text-sm text-[var(--color-ink)]">
                  Student · Builder
                </div>
              </div>
              <div>
                <div className="text-[0.68rem] uppercase tracking-[0.16em] text-[var(--color-ink-dim)] font-[family-name:var(--font-mono)]">
                  Base
                </div>
                <div className="mt-1 text-sm text-[var(--color-ink)]">
                  {NOW.location}
                </div>
              </div>
            </div>

            {/* Stack marquee */}
            <div className="mt-6 pt-5 border-t border-[var(--color-border)]">
              <div className="text-[0.68rem] uppercase tracking-[0.16em] text-[var(--color-ink-dim)] font-[family-name:var(--font-mono)] mb-3">
                Working with
              </div>
              <div className="marquee-mask overflow-hidden">
                <div className="marquee-track flex gap-2">
                  {[...STACK, ...STACK].map((t, i) => (
                    <span
                      key={`${t}-${i}`}
                      className="shrink-0 text-[0.72rem] font-[family-name:var(--font-mono)] text-[var(--color-ink-muted)] px-2.5 py-1 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-elev)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-10 max-w-[1320px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-3 reveal">
          <EyebrowLabel>About</EyebrowLabel>
          <div className="mt-3 text-[var(--color-ink-dim)] text-sm font-[family-name:var(--font-mono)]">
            01 / 03
          </div>
        </div>
        <div className="md:col-span-9 reveal" style={{ ["--i" as string]: 1 } as React.CSSProperties}>
          <p className="font-[family-name:var(--font-display)] font-medium text-[var(--color-ink)] text-[1.7rem] md:text-[2.25rem] lg:text-[2.5rem] leading-[1.2] tracking-[-0.02em] max-w-[22ch]">
            Transparency should not require an insider.
          </p>
          <p className="mt-8 text-[var(--color-ink-muted)] text-[1.02rem] leading-[1.75] max-w-[62ch]">
            {BIO}
          </p>
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <Tile className="p-7 md:p-9 flex flex-col h-full">
      <div className="flex items-center justify-between gap-3 flex-wrap mb-8">
        <div className="flex items-center gap-2">
          <Flame size={13} strokeWidth={2} className="text-[var(--color-gold)]" />
          <EyebrowLabel>{project.tag}</EyebrowLabel>
        </div>
        <div className="flex items-center gap-1.5 text-[0.72rem] font-[family-name:var(--font-mono)] text-amber-300/90">
          <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-amber-400" />
          {project.status}
        </div>
      </div>

      <h3 className="font-[family-name:var(--font-display)] font-semibold text-[2rem] md:text-[2.6rem] leading-[1.05] tracking-[-0.02em] text-[var(--color-ink)]">
        {project.name}
      </h3>

      <p className="mt-5 text-[var(--color-ink-muted)] text-[1.02rem] leading-[1.7] max-w-[58ch]">
        {project.description}
      </p>

      <div className="mt-8 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-[0.72rem] font-[family-name:var(--font-mono)] px-2.5 py-1 rounded-md text-[var(--color-ink-muted)] bg-[var(--color-bg-elev)] border border-[var(--color-border)]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-10 flex flex-wrap gap-2.5">
        <a
          href={project.liveUrl}
          className="btn-spring inline-flex items-center gap-2 px-4 py-2 rounded-full text-[0.82rem] font-medium bg-[var(--color-gold)] text-[#15120a] hover:bg-[var(--color-gold-soft)]"
        >
          Visit project
          <ArrowUpRight size={14} strokeWidth={2.25} />
        </a>
        <a
          href={project.sourceUrl}
          className="btn-spring inline-flex items-center gap-2 px-4 py-2 rounded-full text-[0.82rem] font-medium border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
        >
          <Code size={13} strokeWidth={2} />
          Source
        </a>
      </div>
    </Tile>
  );
}

function SecondaryCard({ project }: { project: Project }) {
  return (
    <Tile className="p-6 md:p-7 flex flex-col h-full">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Terminal size={13} strokeWidth={2} className="text-[var(--color-ink-muted)]" />
          <EyebrowLabel>{project.tag}</EyebrowLabel>
        </div>
        <div className="flex items-center gap-1.5 text-[0.72rem] font-[family-name:var(--font-mono)] text-emerald-300/90">
          <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-emerald-400" />
          {project.status}
        </div>
      </div>
      <h3 className="font-[family-name:var(--font-display)] font-semibold text-[1.4rem] leading-tight text-[var(--color-ink)] tracking-[-0.01em]">
        {project.name}
      </h3>
      <p className="mt-3 text-[var(--color-ink-muted)] text-sm leading-[1.65]">
        {project.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-[0.7rem] font-[family-name:var(--font-mono)] px-2 py-0.5 rounded-md text-[var(--color-ink-muted)] border border-[var(--color-border)]"
          >
            {t}
          </span>
        ))}
      </div>
    </Tile>
  );
}

function ValuesCard() {
  const items = [
    { icon: Sparkles, label: "Transparency first" },
    { icon: Layers, label: "Ship small, often" },
    { icon: Radio, label: "Public by default" },
  ];
  return (
    <Tile className="p-6 md:p-7 flex flex-col h-full">
      <EyebrowLabel>Principles</EyebrowLabel>
      <ul className="mt-5 divide-y divide-[var(--color-border)]">
        {items.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-3 py-3 text-[var(--color-ink)] text-sm">
            <span className="flex items-center justify-center w-7 h-7 rounded-md bg-[var(--color-bg-elev)] border border-[var(--color-border)]">
              <Icon size={13} strokeWidth={2} className="text-[var(--color-gold)]" />
            </span>
            {label}
          </li>
        ))}
      </ul>
    </Tile>
  );
}

function WorkSection() {
  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-10 max-w-[1320px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-12 md:mb-16">
        <div className="md:col-span-3 reveal">
          <EyebrowLabel>Work</EyebrowLabel>
          <div className="mt-3 text-[var(--color-ink-dim)] text-sm font-[family-name:var(--font-mono)]">
            02 / 03
          </div>
        </div>
        <div className="md:col-span-9 reveal" style={{ ["--i" as string]: 1 } as React.CSSProperties}>
          <p className="font-[family-name:var(--font-display)] font-medium text-[var(--color-ink)] text-[1.7rem] md:text-[2.25rem] leading-[1.2] tracking-[-0.02em] max-w-[22ch]">
            Selected projects, in progress and live.
          </p>
        </div>
      </div>

      {/* Bento */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-5 auto-rows-[minmax(0,1fr)]">
        <div className="reveal md:col-span-3 md:row-span-2" style={{ ["--i" as string]: 0 } as React.CSSProperties}>
          <FeaturedCard project={FEATURED} />
        </div>
        <div className="reveal md:col-span-2" style={{ ["--i" as string]: 1 } as React.CSSProperties}>
          <SecondaryCard project={SECONDARY} />
        </div>
        <div className="reveal md:col-span-2" style={{ ["--i" as string]: 2 } as React.CSSProperties}>
          <ValuesCard />
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-10 max-w-[1320px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-3 reveal">
          <EyebrowLabel>Contact</EyebrowLabel>
          <div className="mt-3 text-[var(--color-ink-dim)] text-sm font-[family-name:var(--font-mono)]">
            03 / 03
          </div>
        </div>
        <div className="md:col-span-9 reveal" style={{ ["--i" as string]: 1 } as React.CSSProperties}>
          <p className="font-[family-name:var(--font-display)] font-medium text-[var(--color-ink)] text-[1.7rem] md:text-[2.5rem] lg:text-[2.75rem] leading-[1.1] tracking-[-0.02em] max-w-[20ch]">
            Have an idea worth building? Send me a note.
          </p>

          <a
            href={`mailto:${SOCIAL.email}`}
            className="btn-spring group inline-flex items-center gap-3 mt-10 font-[family-name:var(--font-mono)] text-[1.05rem] md:text-[1.3rem] text-[var(--color-ink)] hover:text-[var(--color-gold)]"
          >
            <Mail size={18} strokeWidth={1.75} className="text-[var(--color-gold)]" />
            {SOCIAL.email}
            <ArrowUpRight
              size={16}
              strokeWidth={2}
              className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-spring inline-flex items-center gap-2 px-4 py-2 rounded-full text-[0.85rem] font-medium border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
            >
              <Briefcase size={14} strokeWidth={2} />
              LinkedIn
              <ArrowUpRight size={13} strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-8 px-6 md:px-10 max-w-[1320px] mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 text-[0.75rem] font-[family-name:var(--font-mono)] text-[var(--color-ink-dim)]">
        <span>© {new Date().getFullYear()} Hadrian Chodry</span>
        <span>Built with Next.js · Tailwind · Claude Code</span>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  useScrollReveal();

  return (
    <>
      <div className="ambient-bg" aria-hidden />
      <div className="grain" aria-hidden />
      <main className="relative">
        <NavBar />
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
