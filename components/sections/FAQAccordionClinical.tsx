"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/config";
import { buildFaqJsonLd } from "@/lib/seo";

/**
 * FAQAccordionClinical — bespoke medical (2026-05-01).
 *
 * Spec: accordion-clinical. Restrained. Hairline rules. + indicator rotates.
 * Subtle-fade only. Closed by default. Injects FAQPage schema.
 */
export function FAQAccordionClinical() {
  const faqs = siteConfig.faqs ?? [];
  const [open, setOpen] = React.useState<number | null>(null);

  const jsonLd = buildFaqJsonLd(faqs);

  if (faqs.length === 0) return null;

  return (
    <section
      className="py-20 md:py-28"
      style={{ background: "var(--clinical-surface, #FFFFFF)" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 md:mb-14">
            <p
              className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em]"
              style={{
                color: "var(--clinical-primary, #0B5394)",
                fontFamily: "var(--font-mono, ui-monospace)",
              }}
            >
              Frequently asked
            </p>
            <h2
              className="text-3xl font-semibold leading-tight md:text-4xl"
              style={{
                fontFamily: "var(--font-display, var(--font-inter))",
                color: "var(--clinical-text, #0F2238)",
                letterSpacing: "-0.02em",
              }}
            >
              Questions before you reach out.
            </h2>
          </div>

          <div style={{ borderTop: "1px solid var(--clinical-subtle, #E8EDF2)" }}>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1], delay: i * 0.02 }}
                  style={{ borderBottom: "1px solid var(--clinical-subtle, #E8EDF2)" }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:bg-[rgba(11,83,148,0.02)]"
                  >
                    <span
                      className="text-[15px] font-medium leading-snug"
                      style={{
                        color: "var(--clinical-text, #0F2238)",
                        fontFamily: "var(--font-body-v2, var(--font-inter))",
                      }}
                    >
                      {f.q}
                    </span>
                    <span
                      className="mt-0.5 shrink-0 text-base transition-transform duration-300"
                      style={{
                        color: "var(--clinical-primary, #0B5394)",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                        fontFamily: "var(--font-mono, ui-monospace)",
                      }}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className="pb-6 pr-10 text-sm leading-relaxed"
                          style={{
                            color: "var(--clinical-muted, #5A6B7E)",
                            fontFamily: "var(--font-body-v2, var(--font-inter))",
                          }}
                        >
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
