"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";

/**
 * TrustStripCredentialRow — bespoke medical (2026-05-01).
 *
 * Spec: text-based "Board Certified, ACGME, Mayo Clinic-trained" credentials
 * with subtle visual treatment. NO playful icons. Hairline divider above + below.
 * Density slightly increased vs default — credentials are the value prop in medical.
 */
export function TrustStripCredentialRow() {
  const items: string[] = siteConfig.trust_strip ?? [];

  return (
    <section
      aria-label="Credentials and affiliations"
      style={{
        background: "var(--clinical-surface, #FFFFFF)",
        borderTop: "1px solid var(--clinical-subtle, #E8EDF2)",
        borderBottom: "1px solid var(--clinical-subtle, #E8EDF2)",
      }}
    >
      <div className="container py-7 md:py-9">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="mb-5 text-center text-[10px] font-semibold uppercase tracking-[0.22em]"
          style={{
            color: "var(--clinical-muted, #5A6B7E)",
            fontFamily: "var(--font-mono, ui-monospace)",
          }}
        >
          Credentials &amp; affiliations
        </motion.p>

        <motion.ul
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1], delay: 0.05 }}
          className="flex flex-wrap items-center justify-center gap-y-3"
        >
          {items.map((item, i) => (
            <li key={i} className="flex items-center">
              <span
                className="px-4 text-[13px] font-medium tracking-[0.01em]"
                style={{
                  color: "var(--clinical-text, #0F2238)",
                  fontFamily: "var(--font-body-v2, var(--font-inter))",
                }}
              >
                {item}
              </span>
              {i < items.length - 1 && (
                <span
                  aria-hidden
                  className="hidden md:inline-block"
                  style={{
                    width: "1px",
                    height: "12px",
                    background: "var(--clinical-subtle, #E8EDF2)",
                  }}
                />
              )}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
