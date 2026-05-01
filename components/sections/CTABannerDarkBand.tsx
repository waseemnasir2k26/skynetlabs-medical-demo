"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";
import { AppointmentTimeSlot } from "./AppointmentTimeSlot";

/**
 * CTABannerDarkBand — bespoke medical (2026-05-01).
 *
 * Spec: dark-band — clinical-blue (#0B5394) background, white type, embedded
 * appointment widget on the right (the niche flourish repeated from hero).
 */
export function CTABannerDarkBand() {
  const { owner } = siteConfig;

  return (
    <section
      id="contact"
      className="py-20 md:py-28"
      style={{ background: "var(--clinical-primary, #0B5394)" }}
    >
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2 md:items-start md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <p
              className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em]"
              style={{
                color: "rgba(255,255,255,0.72)",
                fontFamily: "var(--font-mono, ui-monospace)",
              }}
            >
              Establish care
            </p>
            <h2
              className="text-3xl font-semibold leading-tight md:text-[44px]"
              style={{
                fontFamily: "var(--font-display, var(--font-inter))",
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
              }}
            >
              The practice maintains a small panel.
            </h2>
            <p
              className="mt-5 max-w-md text-base leading-relaxed"
              style={{
                color: "rgba(255,255,255,0.78)",
                fontFamily: "var(--font-body-v2, var(--font-inter))",
              }}
            >
              Twelve patients per physician. New-patient consultations begin with a brief
              introductory conversation before scheduling.
            </p>

            <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
              {owner.contact_phone && (
                <a
                  href={`tel:${owner.contact_phone}`}
                  className="inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90"
                  style={{
                    background: "#FFFFFF",
                    color: "var(--clinical-primary, #0B5394)",
                    fontFamily: "var(--font-body-v2, var(--font-inter))",
                  }}
                >
                  Call {owner.contact_phone}
                </a>
              )}
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium transition-colors hover:bg-white/10"
                style={{
                  border: "1px solid rgba(255,255,255,0.3)",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-body-v2, var(--font-inter))",
                }}
              >
                Send a secure message
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
          >
            <AppointmentTimeSlot variant="dark" heading="Same-week openings" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
