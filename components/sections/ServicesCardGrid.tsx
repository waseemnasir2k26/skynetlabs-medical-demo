"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";

/**
 * ServicesCardGrid — bespoke medical (2026-05-01).
 *
 * Spec: card-grid 3-column, single-line titles, 2-line subhead, NO icons.
 * "Icons trivialise medicine." Cards sit on bg with hairline border + subtle shadow.
 */
export function ServicesCardGrid() {
  const items = siteConfig.services_v2
    ? siteConfig.services_v2.map((s) => ({ title: s.title, blurb: s.blurb, slug: s.slug ?? "" }))
    : siteConfig.services.map((s) => ({
        title: s.title ?? s.name ?? "",
        blurb: s.blurb ?? s.description ?? "",
        slug: s.slug ?? "",
      }));

  return (
    <section
      id="services"
      className="py-20 md:py-28"
      style={{ background: "var(--clinical-bg, #FAFBFC)" }}
    >
      <div className="container">
        <div className="mb-12 max-w-2xl md:mb-16">
          <p
            className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em]"
            style={{
              color: "var(--clinical-primary, #0B5394)",
              fontFamily: "var(--font-mono, ui-monospace)",
            }}
          >
            Services
          </p>
          <h2
            className="text-3xl font-semibold leading-tight md:text-4xl"
            style={{
              fontFamily: "var(--font-display, var(--font-inter))",
              color: "var(--clinical-text, #0F2238)",
              letterSpacing: "-0.02em",
            }}
          >
            What the practice provides.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <motion.article
              key={s.slug || i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.3,
                ease: [0.4, 0, 0.2, 1],
                delay: (i % 3) * 0.05,
              }}
              className="flex flex-col gap-3 rounded-md p-7 transition-shadow duration-300 hover:shadow-[0_2px_24px_-12px_rgba(11,83,148,0.18)]"
              style={{
                background: "var(--clinical-surface, #FFFFFF)",
                border: "1px solid var(--clinical-subtle, #E8EDF2)",
              }}
            >
              <h3
                className="text-lg font-semibold leading-snug"
                style={{
                  fontFamily: "var(--font-display, var(--font-inter))",
                  color: "var(--clinical-text, #0F2238)",
                  letterSpacing: "-0.01em",
                }}
              >
                {s.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: "var(--clinical-muted, #5A6B7E)",
                  fontFamily: "var(--font-body-v2, var(--font-inter))",
                }}
              >
                {s.blurb}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
