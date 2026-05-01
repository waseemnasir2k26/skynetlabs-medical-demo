"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";

/**
 * CaseStudyClinical — bespoke medical (2026-05-01).
 *
 * Spec: anonymised outcome narrative. Lives between Process and Testimonials.
 * Restrained type. NO decorative quotation marks. NO italics on body.
 */
export function CaseStudyClinical() {
  const cs = siteConfig.case_study;
  if (!cs) return null;

  const title =
    "title" in cs && (cs as { title?: string }).title
      ? (cs as { title?: string }).title
      : "Patient outcome — anonymised";

  return (
    <section
      className="py-20 md:py-28"
      style={{ background: "var(--clinical-bg, #FAFBFC)" }}
    >
      <div className="container">
        <div className="grid gap-12 md:grid-cols-12 md:items-center md:gap-16">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="md:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md">
              <Image
                src={cs.photo_url}
                alt="Clinical setting"
                fill
                className="object-cover"
                loading="lazy"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>
          </motion.div>

          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1], delay: 0.05 }}
            className="md:col-span-7"
          >
            <p
              className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em]"
              style={{
                color: "var(--clinical-primary, #0B5394)",
                fontFamily: "var(--font-mono, ui-monospace)",
              }}
            >
              Case study · anonymised
            </p>
            <h2
              className="text-3xl font-semibold leading-tight md:text-[34px]"
              style={{
                fontFamily: "var(--font-display, var(--font-inter))",
                color: "var(--clinical-text, #0F2238)",
                letterSpacing: "-0.02em",
              }}
            >
              {title}
            </h2>
            <p
              className="mt-6 text-base leading-relaxed md:text-[17px]"
              style={{
                color: "var(--clinical-text, #0F2238)",
                fontFamily: "var(--font-body-v2, var(--font-inter))",
                opacity: 0.85,
              }}
            >
              {cs.quote}
            </p>

            {/* Outcome stats — restrained, no decorative dividers */}
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t pt-8" style={{ borderColor: "var(--clinical-subtle, #E8EDF2)" }}>
              {cs.stats.map((stat, i) => (
                <div key={i}>
                  <dt
                    className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em]"
                    style={{
                      color: "var(--clinical-muted, #5A6B7E)",
                      fontFamily: "var(--font-mono, ui-monospace)",
                    }}
                  >
                    {stat.label}
                  </dt>
                  <dd
                    className="text-2xl font-semibold tabular-nums md:text-3xl"
                    style={{
                      color: "var(--clinical-primary, #0B5394)",
                      fontFamily: "var(--font-display, var(--font-inter))",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
