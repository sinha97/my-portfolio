import React from "react";
import { motion as Motion } from "framer-motion";
import { fadeInUp } from "../utils/animations";

export const Section = ({ id, eyebrow, title, subtitle, children, className = "" }) => {
  return (
    <section
      id={id}
      tabIndex={-1}
      className={`scroll-mt-10 py-12 md:py-16 focus:outline-none ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInUp}
        >
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                {eyebrow}
              </p>
            )}
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl md:text-4xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-2.5 text-base text-[var(--text-muted)] sm:text-lg">
                {subtitle}
              </p>
            )}
          </div>
          <div className="mt-8">{children}</div>
        </Motion.div>
      </div>
    </section>
  );
};
