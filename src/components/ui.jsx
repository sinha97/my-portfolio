import React from "react";
import { motion as Motion } from "framer-motion";
import { scaleIn } from "../utils/animations";

export const Badge = ({ children, className = "" }) => (
  <Motion.span
    initial="hidden"
    animate="visible"
    variants={scaleIn}
    className={`inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[var(--accent-primary)] ${className}`}
  >
    {children}
  </Motion.span>
);

export const Chip = ({ children, tone = "neutral", className = "" }) => {
  const tones = {
    neutral: "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]",
    primary:
      "border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]",
    secondary:
      "border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]",
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs leading-snug ${tones[tone] || tones.neutral} ${className}`}
    >
      {children}
    </span>
  );
};

export const Button = ({
  as = "a",
  variant = "secondary",
  className = "",
  children,
  ...props
}) => {
  const variants = {
    primary:
      "border-transparent bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-semibold hover:bg-[var(--accent-primary-hover)] shadow-sm",
    warm:
      "border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] font-medium hover:border-[var(--accent-secondary)] hover:bg-[var(--bg-elevated)]",
    secondary:
      "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-medium hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]",
    ghost:
      "border-transparent bg-transparent text-[var(--text-secondary)] font-medium hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]",
  };

  const classes = `inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm transition-all duration-200 cursor-pointer ${variants[variant] || variants.secondary} ${className}`;

  if (as === "button") {
    return (
      <button className={classes} {...props}>
        {children}
      </button>
    );
  }

  return (
    <a className={classes} {...props}>
      {children}
    </a>
  );
};

export const Card = ({ children, className = "", interactive = true }) => {
  const divRef = React.useRef(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!interactive || !divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      style={{ boxShadow: "var(--shadow-card)" }}
      className={`group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--border-strong)] ${className}`}
    >
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(520px circle at ${position.x}px ${position.y}px, var(--spotlight), transparent 45%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export const CardBody = ({ children, className = "" }) => (
  <div className={`p-5 sm:p-6 ${className}`}>{children}</div>
);
