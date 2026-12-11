import React, { useEffect, useRef } from "react";
import { Download, ExternalLink, Mail, MapPin, Phone, Printer, X } from "lucide-react";
import {
  education,
  experiences,
  highlightProjects,
  profile,
  skillCategories,
} from "../constant";
import { Button, Chip } from "./ui";

export default function ResumeDialog({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const aiProjects = highlightProjects.filter((p) => p.category === "ai");

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="resume-dialog-title"
      className="resume-dialog"
    >
      <div className="flex max-h-[calc(100dvh-3rem)] flex-col print:max-h-none">
        {/* Sticky modal header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] px-5 py-4 backdrop-blur-md">
          <div>
            <h2 id="resume-dialog-title" className="text-lg font-bold text-[var(--text-primary)]">
              {profile.name} — Curriculum Vitae
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              {profile.role} · {profile.tagline}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 no-print">
            <Button
              as="button"
              type="button"
              variant="secondary"
              onClick={handlePrint}
              className="min-h-[36px] px-3 py-1.5 text-xs"
            >
              <Printer className="size-3.5" /> Print
            </Button>
            <Button
              href={profile.resumePdf}
              download="Vivek_Kumar_Resume.pdf"
              variant="primary"
              className="min-h-[36px] px-3 py-1.5 text-xs"
            >
              <Download className="size-3.5" /> Download PDF
            </Button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Scrollable resume body */}
        <div className="resume-scroll-body overflow-y-auto px-5 py-6 sm:px-8 space-y-7 text-sm text-[var(--text-secondary)]">
          {/* Contact strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <div>
              <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">{profile.name}</h3>
              <p className="mt-0.5 font-medium text-[var(--accent-primary)]">
                {profile.role} | {profile.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-[var(--accent-primary)]" /> {profile.location} · Open to remote
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)]"
              >
                <Mail className="size-3.5 text-[var(--accent-primary)]" /> {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)]"
              >
                <Phone className="size-3.5 text-[var(--accent-primary)]" /> {profile.phone}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline"
              >
                LinkedIn <ExternalLink className="size-3" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline"
              >
                GitHub <ExternalLink className="size-3" />
              </a>
            </div>
          </div>

          {/* Summary */}
          <section>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Professional Summary
            </h4>
            <p className="mt-2 leading-relaxed text-[var(--text-secondary)]">{profile.summary}</p>
          </section>

          {/* Technical Skills */}
          <section>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Technical Skills
            </h4>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {skillCategories.map((cat) => (
                <div
                  key={cat.category}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                >
                  <div className="text-xs font-semibold text-[var(--text-primary)]">{cat.category}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {cat.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Selected AI / LLM Projects */}
          <section>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Selected AI / LLM Projects
            </h4>
            <div className="mt-3 space-y-4">
              {aiProjects.map((proj) => (
                <div
                  key={proj.title}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h5 className="font-semibold text-[var(--text-primary)]">{proj.title}</h5>
                    <span className="font-mono text-xs text-[var(--accent-secondary)]">{proj.badge}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <Chip key={tech} tone="primary">
                        {tech}
                      </Chip>
                    ))}
                  </div>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {proj.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Professional Experience
            </h4>
            <div className="mt-3 space-y-5">
              {experiences.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="border-l-2 border-[var(--border-strong)] pl-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-semibold text-[var(--text-primary)]">{exp.role}</span>
                      <span className="mx-1.5 text-[var(--text-muted)]">·</span>
                      <span className="font-medium text-[var(--accent-secondary)]">{exp.company}</span>
                      {exp.clientContext && (
                        <span className="text-xs text-[var(--text-muted)]"> ({exp.clientContext})</span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)]">{exp.period}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{exp.location}</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {exp.highlights.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="border-t border-[var(--border-subtle)] pt-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Education
            </h4>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-semibold text-[var(--text-primary)]">{education.degree}</p>
                <p className="text-xs text-[var(--text-muted)]">
                  {education.institution}, {education.location}
                </p>
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">{education.period}</span>
            </div>
          </section>
        </div>
      </div>
    </dialog>
  );
}
