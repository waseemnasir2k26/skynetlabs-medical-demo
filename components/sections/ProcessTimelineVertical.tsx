"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";

/**
 * ProcessTimelineVertical — bespoke medical (2026-05-01).
 *
 * Spec: timeline-vertical numbered 01-04. "Your visit" timeline.
 * Single-column rail with vertical line, numbered nodes, generous spacing.
 */
export function ProcessTimelineVertical() {
  const steps = siteConfig.process ?? [];

  if (steps.length === 0) return null;

  return (
    <section
      className="py-20 md:py-28"
      style={{ background: "var(--clinical-surface, #FFFFFF)" }}
    >
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl md:mb-16">
          <p
            className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em]"
            style={{
              color: "var(--clinical-primary, #0B5394)",
              fontFamily: "var(--font-mono, ui-monospace)",
            }}
          >
            Your visit
          </p>
          <h2
            className="text-3xl font-semibold leading-tight md:text-4xl"
            style={{
              fontFamily: "var(--font-display, var(--font-inter))",
              color: "var(--clinical-text, #0F2238)",
              letterSpacing: "-0.02em",
            }}
          >
            What to expect, step by step.
          </h2>
        </div>

        <ol
          className="relative mx-auto max-w-2xl"
          style={{
            // Vertical rail behind the numbered nodes
            background:
              "linear-gradient(to bottom, var(--clinical-subtle, #E8EDF2) 0%, var(--clinical-subtle, #E8EDF2) 100%) no-repeat",
            backgroundSize: "1px calc(100% - 64px)",
            backgroundPosition: "23px 32px",
          }}
        >
          {steps.map((step, i) => (
            <motion.li
              key={step.n}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.3,
                ease: [0.4, 0, 0.2, 1],
                delay: i * 0.05,
              }}
              className="relative flex gap-6 pb-12 last:pb-0"
            >
              {/* Numbered node */}
              <div
                className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums"
                style={{
                  background: "var(--clinical-primary, #0B5394)",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-mono, ui-monospace)",
                  letterSpacing: "0.04em",
                }}
                aria-hidden
              >
                {String(step.n).padStart(2, "0")}
              </div>

              <div className="flex-1 pt-1.5">
                <h3
                  className="text-lg font-semibold leading-snug"
                  style={{
                    fontFamily: "var(--font-display, var(--font-inter))",
                    color: "var(--clinical-text, #0F2238)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{
                    color: "var(--clinical-muted, #5A6B7E)",
                    fontFamily: "var(--font-body-v2, var(--font-inter))",
                  }}
                >
                  {step.blurb}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
