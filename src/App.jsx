import React, { Suspense, lazy, useEffect, useId, useMemo, useRef, useState } from "react";
import { MotionConfig, motion as Motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Home,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Palette,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
  X,
} from "lucide-react";
import "./App.css";
import {
  education,
  experiences,
  highlightProjects,
  navItems,
  profile,
  skillCategories,
} from "./constant";
import { Section } from "./components/section";
import { Badge, Button, Card, CardBody, Chip } from "./components/ui";
import ResumeDialog from "./components/ResumeDialog";
import { fadeInUp, staggerContainer } from "./utils/animations";

const Scene = lazy(() => import("./components/canvas/Scene"));

import {
  DEFAULT_PALETTE_ID,
  DEFAULT_THEME_MODE,
  PALETTES,
  PALETTE_GROUPS,
  resolvePalette,
} from "./palettes";

const PROJECT_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI, RAG & FastAPI" },
  { id: "frontend", label: "Frontend & Full-Stack" },
];

const ENGINEERING_PILLARS = [
  {
    icon: Layers,
    title: "Micro-Frontend Architecture",
    desc: "Webpack Module Federation across multi-team enterprise apps, shared component libraries, and 20k+ LOC JavaScript-to-TypeScript migrations.",
  },
  {
    icon: ShieldCheck,
    title: "Performance & WCAG 2.1 AA",
    desc: "Core Web Vitals tuning (40x faster load, Lighthouse 90+), keyboard & screen-reader accessibility, and 95% automated test coverage with Jest, RTL & Playwright.",
  },
  {
    icon: Bot,
    title: "Applied GenAI & RAG",
    desc: "Context-grounded retrieval pipelines with LangChain, OpenAI/Gemini APIs, text embeddings, Qdrant vector search, FastAPI, and Pydantic structured outputs.",
  },
];

function App() {
  const [palette, setPalette] = useState(() => {
    if (typeof window !== "undefined") {
      return window.localStorage.getItem("portfolio-theme") || DEFAULT_PALETTE_ID;
    }
    return DEFAULT_PALETTE_ID;
  });
  const [themeMode, setThemeMode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("portfolio-mode");
      if (saved === "light" || saved === "dark") return saved;
    }
    return DEFAULT_THEME_MODE;
  });
  const [paletteMenuOpen, setPaletteMenuOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeNavId, setActiveNavId] = useState("about");
  const [projectFilter, setProjectFilter] = useState("all");
  const [expandedRoles, setExpandedRoles] = useState(() => ({ 0: true, 1: true }));
  const [copiedEmail, setCopiedEmail] = useState(false);

  const paletteContainerRef = useRef(null);
  const floatingDockRef = useRef(null);
  const mobileNavId = useId();
  const palettePopoverId = useId();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const activePalette = useMemo(
    () => resolvePalette(palette, themeMode),
    [palette, themeMode]
  );

  // Apply selected palette + mode CSS custom properties to :root & persist choices
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-palette", activePalette.id);
    root.setAttribute("data-mode", activePalette.mode);
    root.style.colorScheme = activePalette.scheme;
    for (const [key, value] of Object.entries(activePalette.vars)) {
      root.style.setProperty(key, value);
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", activePalette.bg);
    }
    try {
      window.localStorage.setItem("portfolio-theme", activePalette.id);
      window.localStorage.setItem("portfolio-mode", activePalette.mode);
    } catch {
      // Ignore storage restrictions
    }
  }, [activePalette]);

  // Close popovers on Escape or outside click
  useEffect(() => {
    if (!mobileMenuOpen && !paletteMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setPaletteMenuOpen(false);
      }
    };
    const onPointerDown = (e) => {
      if (
        paletteMenuOpen &&
        paletteContainerRef.current &&
        !paletteContainerRef.current.contains(e.target)
      ) {
        setPaletteMenuOpen(false);
      }
      if (
        mobileMenuOpen &&
        floatingDockRef.current &&
        !floatingDockRef.current.contains(e.target)
      ) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileMenuOpen, paletteMenuOpen]);

  // Scrollspy: sync aria-current & fallback class when CSS :target-current is unavailable
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const supportsScrollTargetGroup =
      typeof CSS !== "undefined" &&
      CSS.supports &&
      CSS.supports("scroll-target-group", "auto");

    if (supportsScrollTargetGroup) {
      const syncFromTargetCurrent = () => {
        const activeLink = document.querySelector(".primary-nav a:target-current");
        const href = activeLink?.getAttribute("href");
        if (href?.startsWith("#")) {
          setActiveNavId(href.slice(1));
        }
      };
      syncFromTargetCurrent();
      document.addEventListener("scrollend", syncFromTargetCurrent);
      return () => document.removeEventListener("scrollend", syncFromTargetCurrent);
    }

    const onScrollEdgeCheck = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      if (scrollBottom >= document.documentElement.scrollHeight - 48) {
        setActiveNavId("contact");
      } else if (window.scrollY < 120) {
        setActiveNavId("about");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNavId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    window.addEventListener("scroll", onScrollEdgeCheck, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollEdgeCheck);
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (projectFilter === "all") return highlightProjects;
    return highlightProjects.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const activeNavLabel = useMemo(() => {
    return navItems.find((item) => item.id === activeNavId)?.label || "Explore";
  }, [activeNavId]);

  const allRolesExpanded = useMemo(
    () => experiences.every((exp, idx) => exp.highlights.length <= 3 || !!expandedRoles[idx]),
    [expandedRoles]
  );

  const toggleAllRoles = () => {
    if (allRolesExpanded) {
      setExpandedRoles({ 0: true });
    } else {
      const next = {};
      experiences.forEach((_, idx) => {
        next[idx] = true;
      });
      setExpandedRoles(next);
    }
  };

  const toggleRole = (idx) => {
    setExpandedRoles((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const normalizedQuery = paletteQuery.trim().toLowerCase();
  const matchingPalettes = useMemo(() => {
    if (!normalizedQuery) return PALETTES;
    return PALETTES.filter(
      (p) =>
        p.label.toLowerCase().includes(normalizedQuery) ||
        p.note.toLowerCase().includes(normalizedQuery) ||
        p.group.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased transition-colors duration-300 selection:bg-[var(--accent-primary-soft)] selection:text-[var(--accent-primary)]">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>

        {/* Top scroll progress bar */}
        <Motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 z-[100] h-0.5 origin-left bg-[var(--accent-primary)]"
          style={{ scaleX }}
        />

        {/* Subtle architectural grid & ambient field */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-30 bg-architectural-grid"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -15%, var(--glow-top), transparent 65%)",
          }}
        />
        <Suspense fallback={null}>
          <Scene
            particleColor={activePalette.primary}
            particleOpacity={activePalette.particleOpacity}
          />
        </Suspense>

        {/* Minimal static top brand strip + Ergonomic Palette Switcher */}
        <header className="relative z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <a
              href="#home"
              className="group flex items-center gap-3 rounded-lg focus-visible:outline-2"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] transition-colors">
                <Code2 className="size-5" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <span className="block font-display text-base font-bold tracking-tight text-[var(--text-primary)] sm:text-lg">
                  {profile.name}
                </span>
                <span className="hidden font-mono text-[11px] text-[var(--text-muted)] sm:block">
                  {profile.role} · {profile.experienceYears}
                </span>
              </div>
            </a>

            <div className="relative flex items-center gap-2">
              {/* Dark / Light Theme Mode Switcher (works across every palette) */}
              <button
                type="button"
                onClick={() => setThemeMode((m) => (m === "dark" ? "light" : "dark"))}
                aria-label={`Switch to ${themeMode === "dark" ? "light" : "dark"} mode for ${activePalette.label}`}
                title={`Switch to ${themeMode === "dark" ? "light" : "dark"} mode`}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
              >
                {themeMode === "dark" ? (
                  <Moon className="size-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                ) : (
                  <Sun className="size-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                )}
                <span className="hidden sm:inline capitalize">{themeMode}</span>
              </button>

              {/* Ergonomic Color Palette Switcher (22 palettes × Dark & Light) */}
              <div ref={paletteContainerRef} className="relative">
                <button
                  type="button"
                  aria-expanded={paletteMenuOpen}
                  aria-controls={palettePopoverId}
                  onClick={() => setPaletteMenuOpen((v) => !v)}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="size-3.5 rounded-full border border-[var(--border-strong)]"
                    style={{
                      background: `linear-gradient(135deg, ${activePalette.bg} 48%, ${activePalette.primary} 48%)`,
                    }}
                  />
                  <Palette className="size-3.5 text-[var(--accent-primary)] hidden sm:inline" aria-hidden="true" />
                  <span>{activePalette.label}</span>
                  <span className="hidden rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] sm:inline">
                    {PALETTES.length}
                  </span>
                  <ChevronDown className="size-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </button>

                {paletteMenuOpen && (
                  <div
                    id={palettePopoverId}
                    role="region"
                    aria-label="Color palette and theme mode options"
                    style={{ boxShadow: "var(--shadow-dock)" }}
                    className="absolute right-0 top-full z-50 mt-2 max-h-[72dvh] w-[min(92vw,29rem)] overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3"
                  >
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5 px-1">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          {PALETTES.length} Palettes × 2 Themes
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          Switch Dark or Light for any palette
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {/* Segmented Dark / Light switcher */}
                        <div
                          role="group"
                          aria-label="Theme mode"
                          className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5"
                        >
                          <button
                            type="button"
                            aria-pressed={themeMode === "dark"}
                            onClick={() => setThemeMode("dark")}
                            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                              themeMode === "dark"
                                ? "bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs"
                                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            <Moon className="size-3" aria-hidden="true" /> Dark
                          </button>
                          <button
                            type="button"
                            aria-pressed={themeMode === "light"}
                            onClick={() => setThemeMode("light")}
                            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                              themeMode === "light"
                                ? "bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs"
                                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            <Sun className="size-3" aria-hidden="true" /> Light
                          </button>
                        </div>
                        <button
                          type="button"
                          title="Reset to default theme"
                          aria-label="Reset to default theme"
                          onClick={() => {
                            setPalette(DEFAULT_PALETTE_ID);
                            setThemeMode(DEFAULT_THEME_MODE);
                            setPaletteQuery("");
                          }}
                          className="inline-flex size-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
                        >
                          <RotateCcw className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Palette search input */}
                    <div className="relative mb-3">
                      <label htmlFor={`${palettePopoverId}-search`} className="visually-hidden">
                        Filter color palettes
                      </label>
                      <Search
                        className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                      <input
                        id={`${palettePopoverId}-search`}
                        type="search"
                        value={paletteQuery}
                        onChange={(e) => setPaletteQuery(e.target.value)}
                        placeholder={`Filter ${PALETTES.length} palettes (e.g. nord, warm, sepia)...`}
                        className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-1.5 pl-8 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-4">
                      {matchingPalettes.length === 0 ? (
                        <p className="py-6 text-center text-xs text-[var(--text-muted)]">
                          No palettes matching &ldquo;{paletteQuery}&rdquo;.
                        </p>
                      ) : (
                        PALETTE_GROUPS.map((group) => {
                          const groupItems = matchingPalettes.filter((p) => p.group === group.id);
                          if (!groupItems.length) return null;
                          return (
                            <div key={group.id}>
                              <p className="mb-1.5 px-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                                {group.label} ({groupItems.length})
                              </p>
                              <div className="grid gap-1.5 sm:grid-cols-2">
                                {groupItems.map((opt) => {
                                  const preview = themeMode === "light" ? opt.light : opt.dark;
                                  const selected = activePalette.id === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      aria-pressed={selected}
                                      onClick={() => {
                                        setPalette(opt.id);
                                        setPaletteMenuOpen(false);
                                      }}
                                      className={`flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                                        selected
                                          ? "border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                                          : "border-transparent text-[var(--text-primary)] hover:border-[var(--border-subtle)] hover:bg-[var(--bg-elevated)]"
                                      }`}
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="flex size-6 shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)]"
                                      >
                                        <span className="w-1/2 h-full" style={{ backgroundColor: preview.bg }} />
                                        <span className="w-1/4 h-full" style={{ backgroundColor: preview.primary }} />
                                        <span className="w-1/4 h-full" style={{ backgroundColor: preview.secondary }} />
                                      </span>
                                      <span className="min-w-0 flex-1">
                                        <span className="block truncate text-xs font-semibold">
                                          {opt.label}
                                        </span>
                                        <span className="block truncate text-[10px] text-[var(--text-muted)]">
                                          {opt.note}
                                        </span>
                                      </span>
                                      {selected && (
                                        <Check className="size-3.5 shrink-0" aria-hidden="true" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>

              <Button
                as="button"
                type="button"
                variant="primary"
                onClick={() => setResumeOpen(true)}
                className="min-h-[38px] px-3.5 py-1.5 text-xs hidden sm:inline-flex"
              >
                <FileText className="size-3.5" aria-hidden="true" /> Resume
              </Button>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {/* Hero */}
          <section id="home" className="relative pt-12 pb-10 sm:pt-16 sm:pb-14 md:pt-20 md:pb-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left column */}
                <div className="lg:col-span-7">
                  <Motion.div initial="hidden" animate="visible" variants={fadeInUp}>
                    <Badge>
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full bg-[var(--accent-primary)]"
                      />
                      {profile.availability}
                    </Badge>
                  </Motion.div>

                  <Motion.h1
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
                  >
                    Architecting{" "}
                    <span className="text-[var(--accent-primary)]">
                      high-scale web apps
                    </span>{" "}
                    &amp; applied GenAI systems.
                  </Motion.h1>

                  <Motion.p
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
                  >
                    I&apos;m <strong className="font-semibold text-[var(--text-primary)]">{profile.name}</strong>, a{" "}
                    <strong className="font-semibold text-[var(--accent-primary)]">{profile.role}</strong> with{" "}
                    <strong className="font-semibold text-[var(--text-primary)]">6+ years</strong> of production
                    experience across Fortune 500 media, fintech, and SaaS platforms—specializing in
                    React, TypeScript, Next.js, Module Federation micro-frontends, WCAG 2.1 AA
                    accessibility, and LLM/RAG applications.
                  </Motion.p>

                  {/* Primary CTA strip */}
                  <Motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    className="mt-7 flex flex-wrap items-center gap-3"
                  >
                    <Button
                      as="button"
                      type="button"
                      variant="primary"
                      onClick={() => setResumeOpen(true)}
                    >
                      <FileText className="size-4" aria-hidden="true" /> View Interactive Resume
                    </Button>
                    <Button
                      href={profile.resumePdf}
                      download="Vivek-Kumar-Resume.pdf"
                      variant="warm"
                    >
                      <Download className="size-4" aria-hidden="true" /> Download PDF
                    </Button>
                    <Button href="#contact" variant="secondary">
                      <Mail className="size-4" aria-hidden="true" /> Contact Me
                    </Button>
                  </Motion.div>

                  {/* Social links */}
                  <Motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-muted)]"
                  >
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <Github className="size-4" aria-hidden="true" />
                      <span>GitHub</span>
                      <ArrowUpRight className="size-3.5 opacity-70" aria-hidden="true" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <Linkedin className="size-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="size-3.5 opacity-70" aria-hidden="true" />
                    </a>
                    <a
                      href={profile.leetcode}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <Trophy className="size-4" aria-hidden="true" />
                      <span>LeetCode</span>
                      <ArrowUpRight className="size-3.5 opacity-70" aria-hidden="true" />
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                      {profile.location}
                    </span>
                  </Motion.div>
                </div>

                {/* Right column: Executive Snapshot Card */}
                <Motion.div
                  initial="hidden"
                  animate="visible"
                  variants={fadeInUp}
                  className="lg:col-span-5"
                >
                  <Card>
                    <CardBody className="space-y-5">
                      <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                            Current Role
                          </p>
                          <h2 className="mt-1 text-xl font-bold text-[var(--text-primary)]">
                            {profile.role}
                          </h2>
                          <p className="text-sm font-medium text-[var(--accent-secondary)]">
                            Accenture · Fortune 500 Media Client
                          </p>
                        </div>
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                          <Sparkles className="size-6" aria-hidden="true" />
                        </div>
                      </div>

                      <dl className="grid grid-cols-2 gap-3">
                        {profile.impactStats.map((stat) => (
                          <div
                            key={stat.label}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5"
                          >
                            <dt className="text-xs font-medium text-[var(--text-muted)]">{stat.label}</dt>
                            <dd className="mt-1 font-display text-2xl font-extrabold text-[var(--text-primary)]">
                              {stat.value}
                            </dd>
                            <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                              {stat.detail}
                            </p>
                          </div>
                        ))}
                      </dl>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {["React", "TypeScript", "Next.js", "Module Federation", "WCAG 2.1 AA", "GenAI / RAG"].map(
                          (tag) => (
                            <Chip key={tag} tone="primary">
                              {tag}
                            </Chip>
                          )
                        )}
                      </div>
                    </CardBody>
                  </Card>
                </Motion.div>
              </div>
            </div>
          </section>

          {/* About & Core Pillars */}
          <Section
            id="about"
            eyebrow="Engineering Profile"
            title="Senior leadership across frontend systems & applied AI"
            subtitle="Combining 6+ years of enterprise frontend architecture with hands-on LLM & retrieval engineering."
          >
            <div className="space-y-6">
              <Card>
                <CardBody>
                  <p className="max-w-4xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]">
                    {profile.summary}
                  </p>
                </CardBody>
              </Card>

              <Motion.div
                className="grid gap-5 md:grid-cols-3"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
              >
                {ENGINEERING_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <Motion.div key={pillar.title} variants={fadeInUp}>
                      <Card className="h-full">
                        <CardBody className="flex h-full flex-col">
                          <div className="flex size-10 items-center justify-center rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                            <Icon className="size-5" aria-hidden="true" />
                          </div>
                          <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">{pillar.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {pillar.desc}
                          </p>
                        </CardBody>
                      </Card>
                    </Motion.div>
                  );
                })}
              </Motion.div>
            </div>
          </Section>

          {/* Experience Timeline */}
          <Section
            id="experience"
            eyebrow="Career Trajectory"
            title="6+ years of measurable production impact"
            subtitle="From decomposable micro-frontends and 40x load speedups to mentoring engineers and leading cross-team delivery."
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {experiences.length} roles · 2020 – Present
              </span>
              <button
                type="button"
                onClick={toggleAllRoles}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
              >
                {allRolesExpanded ? (
                  <>
                    Collapse older roles <ChevronUp className="size-3.5" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Expand all highlights <ChevronDown className="size-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
            <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-4 before:hidden before:w-px before:bg-[var(--border-subtle)] md:pl-10 md:before:block">
              {experiences.map((exp, idx) => {
                const isExpanded = !!expandedRoles[idx];
                const hasMore = exp.highlights.length > 3;
                const visibleHighlights =
                  isExpanded || !hasMore ? exp.highlights : exp.highlights.slice(0, 3);

                return (
                  <Motion.div
                    key={`${exp.company}-${exp.period}`}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={fadeInUp}
                    className="relative"
                  >
                    {/* Timeline node marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-7 -left-[2.15rem] hidden size-3.5 rounded-full border-2 md:block ${
                        idx === 0
                          ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]"
                          : "border-[var(--border-strong)] bg-[var(--bg-canvas)]"
                      }`}
                    />

                    <Card>
                      <CardBody>
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                          <div className="flex items-start gap-3.5">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                              <Briefcase className="size-5" aria-hidden="true" />
                            </div>
                            <div>
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <h3 className="text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                                  {exp.role}
                                </h3>
                                <span className="text-[var(--text-muted)]" aria-hidden="true">
                                  ·
                                </span>
                                <span className="font-semibold text-[var(--accent-secondary)]">
                                  {exp.company}
                                </span>
                              </div>
                              {exp.clientContext && (
                                <p className="mt-0.5 text-xs font-medium text-[var(--accent-primary)]">
                                  {exp.clientContext}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[var(--text-muted)] sm:text-right">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="size-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                              {exp.period}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="size-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        {/* Key metrics strip */}
                        {exp.metrics?.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {exp.metrics.map((metric) => (
                              <Chip key={metric} tone="secondary">
                                {metric}
                              </Chip>
                            ))}
                          </div>
                        )}

                        {/* Achievement bullets */}
                        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {visibleHighlights.map((point, hIdx) => (
                            <li key={hIdx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        {hasMore && (
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => toggleRole(idx)}
                            className="mt-3 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary-soft)] cursor-pointer"
                          >
                            {isExpanded ? (
                              <>
                                Show fewer highlights <ChevronUp className="size-3.5" aria-hidden="true" />
                              </>
                            ) : (
                              <>
                                Show all {exp.highlights.length} highlights{" "}
                                <ChevronDown className="size-3.5" aria-hidden="true" />
                              </>
                            )}
                          </button>
                        )}

                        {/* Stack */}
                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                          {exp.stack.map((tech) => (
                            <Chip key={tech}>{tech}</Chip>
                          ))}
                        </div>
                      </CardBody>
                    </Card>
                  </Motion.div>
                );
              })}
            </div>
          </Section>

          {/* Projects */}
          <Section
            id="projects"
            eyebrow="Technical Projects"
            title="AI, RAG & FastAPI builds alongside full-stack apps"
            subtitle="Featuring containerized RAG, structured Gemini/Vision APIs, and async SSE aggregation services alongside production-style full-stack web apps."
          >
            {/* Category filters */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
                {PROJECT_FILTERS.map((filter) => {
                  const active = projectFilter === filter.id;
                  const count =
                    filter.id === "all"
                      ? highlightProjects.length
                      : highlightProjects.filter((p) => p.category === filter.id).length;

                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setProjectFilter(filter.id)}
                      className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span>{filter.label}</span>
                      <span className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p aria-live="polite" className="font-mono text-xs text-[var(--text-muted)]">
                Showing {filteredProjects.length} of {highlightProjects.length} projects
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <Card key={project.title} className="flex h-full flex-col">
                  <CardBody className="flex h-full flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        {project.badge && (
                          <span
                            className={`inline-block font-mono text-[11px] font-semibold uppercase tracking-wider ${
                              project.category === "ai"
                                ? "text-[var(--accent-secondary)]"
                                : "text-[var(--accent-primary)]"
                            }`}
                          >
                            {project.badge}
                          </span>
                        )}
                        <h3 className="mt-1 text-xl font-bold text-[var(--text-primary)]">{project.title}</h3>
                      </div>
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                        {project.category === "ai" ? (
                          <Bot className="size-5" aria-hidden="true" />
                        ) : (
                          <Code2 className="size-5" aria-hidden="true" />
                        )}
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.desc}
                    </p>

                    {Array.isArray(project.highlights) && project.highlights.length > 0 && (
                      <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-[var(--text-muted)]">
                        {project.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 size-1 shrink-0 rounded-full bg-[var(--accent-secondary)]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                        {project.stack.map((tech) => (
                          <Chip key={tech} tone={project.category === "ai" ? "primary" : "neutral"}>
                            {tech}
                          </Chip>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2.5">
                        {project.repo && (
                          <Button
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer"
                            variant="secondary"
                            className="min-h-[36px] px-3 py-1.5 text-xs"
                          >
                            <Github className="size-3.5" aria-hidden="true" />
                            Source Code
                          </Button>
                        )}
                        {project.demo && (
                          <Button
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            variant="warm"
                            className="min-h-[36px] px-3 py-1.5 text-xs"
                          >
                            <ExternalLink className="size-3.5" aria-hidden="true" />
                            Live Demo
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </Section>

          {/* Skills */}
          <Section
            id="skills"
            eyebrow="Technical Toolkit"
            title="Core competencies & production stack"
            subtitle="End-to-end expertise across modern frontend engineering, testing, accessibility, and applied GenAI tooling."
          >
            <Motion.div
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {skillCategories.map((group) => (
                <Motion.div key={group.category} variants={fadeInUp}>
                  <Card className="h-full">
                    <CardBody className="flex h-full flex-col">
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-8 items-center justify-center rounded-md border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                          <Cpu className="size-4" aria-hidden="true" />
                        </div>
                        <h3 className="text-base font-bold text-[var(--text-primary)]">{group.category}</h3>
                      </div>
                      {group.summary && (
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                          {group.summary}
                        </p>
                      )}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <Chip key={skill}>{skill}</Chip>
                        ))}
                      </div>
                    </CardBody>
                  </Card>
                </Motion.div>
              ))}
            </Motion.div>
          </Section>

          {/* Education & Problem Solving */}
          <Section
            id="education"
            eyebrow="Credentials"
            title="Education & algorithmic practice"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardBody className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                    <GraduationCap className="size-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                      Undergraduate Degree
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[var(--text-primary)]">{education.degree}</h3>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-secondary)]">
                      {education.institution} · {education.location}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      <Calendar className="size-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      {education.period}
                    </p>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardBody className="flex h-full flex-col justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
                      <Trophy className="size-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]">
                        Continuous Practice
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                        Data Structures &amp; Algorithms on LeetCode
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        Ongoing algorithmic problem solving, optimization patterns, and complexity
                        analysis.
                      </p>
                    </div>
                  </div>
                  <div>
                    <Button
                      href={profile.leetcode}
                      target="_blank"
                      rel="noreferrer"
                      variant="secondary"
                      className="min-h-[38px] px-3.5 py-1.5 text-xs"
                    >
                      <Trophy className="size-3.5" aria-hidden="true" />
                      View LeetCode Profile
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </div>
          </Section>

          {/* Contact */}
          <Section
            id="contact"
            eyebrow="Get In Touch"
            title="Let’s build something resilient"
            subtitle="Open to senior/staff frontend engineering roles, architecture consulting, and remote opportunities."
          >
            <Card className="border-[var(--accent-primary-border)]">
              <CardBody className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <Mail className="size-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {profile.email}
                    </a>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 hover:text-[var(--accent-primary)]"
                    >
                      <Phone className="size-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {profile.phone}
                    </a>
                    <span className="inline-flex items-center gap-2 text-[var(--text-muted)]">
                      <MapPin className="size-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                      {profile.location} (Open to Remote)
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-muted)]">
                    Reach out directly via email or LinkedIn—or inspect the interactive resume for
                    complete technical details.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Button
                    as="button"
                    type="button"
                    variant="secondary"
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="size-4 text-[var(--accent-primary)]" aria-hidden="true" />
                        Email Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-4" aria-hidden="true" />
                        Copy Email
                      </>
                    )}
                  </Button>
                  <Button href={`mailto:${profile.email}`} variant="primary">
                    <Mail className="size-4" aria-hidden="true" />
                    Send Email
                  </Button>
                </div>
              </CardBody>
              <span className="visually-hidden" aria-live="polite">
                {copiedEmail ? `Copied ${profile.email} to clipboard` : ""}
              </span>
            </Card>
          </Section>
        </main>

        {/* Footer (extra bottom padding so floating bottom navbar never obscures links) */}
        <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-footer)] pt-8 pb-28 md:pb-24">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6">
            <p>
              © {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; Tailwind CSS.
            </p>
            <div className="flex items-center gap-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
              >
                <Github className="size-4" aria-hidden="true" /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
              >
                <Linkedin className="size-4" aria-hidden="true" /> LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
              >
                <Mail className="size-4" aria-hidden="true" /> Email
              </a>
            </div>
          </div>
        </footer>

        {/* Floating Bottom Navbar */}
        <div className="floating-bottom-nav pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-6">
          <div
            ref={floatingDockRef}
            style={{ boxShadow: "var(--shadow-dock)" }}
            className="pointer-events-auto relative flex max-w-full items-center gap-1.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass)] p-1.5 backdrop-blur-xl"
          >
            {/* Mobile popup drawer opening upward above the floating dock */}
            {mobileMenuOpen && (
              <div
                id={mobileNavId}
                style={{ boxShadow: "var(--shadow-dock)" }}
                className="absolute inset-x-0 bottom-full mb-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 md:hidden"
              >
                <nav aria-label="Primary mobile" className="grid grid-cols-2 gap-1.5">
                  {navItems.map((item) => {
                    const isActive = activeNavId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        aria-current={isActive ? "true" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-colors ${
                          isActive
                            ? "border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>
            )}

            {/* Home button */}
            <a
              href="#home"
              aria-label="Back to top"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-soft)]"
            >
              <Home className="size-4" aria-hidden="true" />
            </a>

            {/* Desktop inline links */}
            <nav aria-label="Primary" className="primary-nav hidden items-center gap-1 md:flex">
              {navItems.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setActiveNavId(item.id)}
                    className={`relative rounded-xl border border-transparent px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] ${
                      isActive ? "target-current" : ""
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Mobile compact active section indicator */}
            <span className="inline-flex items-center gap-1.5 px-2 font-mono text-xs font-medium text-[var(--text-primary)] md:hidden">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--accent-primary)]" />
              {activeNavLabel}
            </span>

            <span aria-hidden="true" className="hidden h-5 w-px bg-[var(--border-subtle)] md:block" />

            {/* Quick Theme Mode toggle inside floating dock */}
            <button
              type="button"
              onClick={() => setThemeMode((m) => (m === "dark" ? "light" : "dark"))}
              aria-label={`Switch to ${themeMode === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${themeMode === "dark" ? "light" : "dark"} mode`}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
            >
              {themeMode === "dark" ? (
                <Moon className="size-4" aria-hidden="true" />
              ) : (
                <Sun className="size-4" aria-hidden="true" />
              )}
            </button>

            {/* Quick Resume modal trigger */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setResumeOpen(true);
              }}
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-primary-fg)] transition-colors hover:bg-[var(--accent-primary-hover)] cursor-pointer"
            >
              <FileText className="size-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>

            {/* Mobile drawer toggle */}
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileNavId}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Native <dialog> Interactive Resume Viewer */}
        <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
