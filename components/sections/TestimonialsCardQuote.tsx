"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";

/**
 * TestimonialsCardQuote — bespoke medical (2026-05-01).
 *
 * Spec: card-quote, MUTED. NO big decorative quotation marks.
 * Restrained typography. First name + condition + city.
 * No avatars (real photos can't be guaranteed in demo; restraint > stock).
 */
export function TestimonialsCardQuote() {
  const items = siteConfig.testimonials_v2 ?? siteConfig.testimonials;
  if (items.length === 0) return null;

  return (
    <section
      className="py-20 md:py-28"
      style={{ background: "var(--clinical-bg, #FAFBFC)" }}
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
            From the practice
          </p>
          <h2
            className="text-3xl font-semibold leading-tight md:text-4xl"
            style={{
              fontFamily: "var(--font-display, var(--font-inter))",
              color: "var(--clinical-text, #0F2238)",
              letterSpacing: "-0.02em",
            }}
          >
            Patient narratives.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {items.slice(0, 3).map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.3,
                ease: [0.4, 0, 0.2, 1],
                delay: i * 0.06,
              }}
              className="flex h-full flex-col rounded-md p-7"
              style={{
                background: "var(--clinical-surface, #FFFFFF)",
                border: "1px solid var(--clinical-subtle, #E8EDF2)",
              }}
            >
              <blockquote
                className="text-[15px] leading-relaxed"
                style={{
                  color: "var(--clinical-text, #0F2238)",
                  fontFamily: "var(--font-body-v2, var(--font-inter))",
                }}
              >
                {t.quote}
              </blockquote>

              <figcaption
                className="mt-6 border-t pt-4"
                style={{ borderColor: "var(--clinical-subtle, #E8EDF2)" }}
              >
                <p
                  className="text-xs font-semibold tracking-[0.04em]"
                  style={{
                    color: "var(--clinical-text, #0F2238)",
                    fontFamily: "var(--font-body-v2, var(--font-inter))",
                  }}
                >
                  {t.name}
                </p>
                <p
                  className="mt-1 text-[11px] uppercase tracking-[0.18em]"
                  style={{
                    color: "var(--clinical-muted, #5A6B7E)",
                    fontFamily: "var(--font-mono, ui-monospace)",
                  }}
                >
                  {t.role}
                  {t.city ? ` · ${t.city}` : ""}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
