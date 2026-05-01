"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";
import { renderItalic } from "@/lib/markdown-italic";
import { AppointmentTimeSlot } from "./AppointmentTimeSlot";

/**
 * HeroPhotoSplitEditorial — bespoke medical hero (2026-05-01).
 *
 * Spec (briefs/medical.md → Hero treatment):
 *   - Left 55%: large editorial physician portrait (clinical-bright lighting)
 *   - Right 45%: white surface with display headline, subhead, two CTAs
 *   - NO floating cards over the photo. Negative space matters.
 *   - Display font ≤ 56px desktop. Subtle-fade motion only.
 *
 * AppointmentTimeSlot lives BELOW the headline block (right column) so
 * there is no card-over-photo collision. Repeats in CTABanner.
 */
export function HeroPhotoSplitEditorial() {
  const { hero, copy, owner } = siteConfig;

  const h1Text = copy?.h1 ?? hero?.h1 ?? siteConfig.brand.tagline;
  const subText = copy?.sub ?? hero?.sub ?? siteConfig.brand.tagline;
  const primaryCtaLabel = copy?.primary_cta ?? "Request an appointment";
  const photoSrc = hero?.src ?? "/hero/medical-physician.jpg";

  return (
    <section
      id="hero"
      className="relative isolate"
      style={{ background: "var(--clinical-bg, #FAFBFC)" }}
    >
      {/* Sentinel for sticky-tel observer */}
      <div id="hero-sentinel" className="absolute bottom-0 left-0 h-1 w-full" aria-hidden />

      <div className="grid min-h-[88vh] grid-cols-1 lg:grid-cols-[55fr_45fr]">
        {/* Left — physician portrait */}
        <div className="relative aspect-[4/5] w-full lg:aspect-auto lg:min-h-[88vh]">
          <Image
            src={photoSrc}
            alt="Attending physician, consulting room"
            fill
            priority
            fetchPriority="high"
            className="object-cover"
            sizes="(min-width: 1024px) 55vw, 100vw"
          />
          {/* Faint cool wash — keeps clinical-bright palette over Unsplash variance */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,83,148,0.04) 0%, rgba(11,83,148,0) 40%, rgba(15,34,56,0.06) 100%)",
            }}
          />
        </div>

        {/* Right — editorial type block */}
        <div
          className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 lg:py-20"
          style={{ background: "var(--clinical-surface, #FFFFFF)" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-xl"
          >
            <p
              className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em]"
              style={{
                color: "var(--clinical-primary, #0B5394)",
                fontFamily: "var(--font-mono, ui-monospace)",
              }}
            >
              {siteConfig.niche_label} · {siteConfig.location.city}, {siteConfig.location.region}
            </p>

            <h1
              className="text-[34px] font-semibold leading-[1.1] sm:text-[42px] lg:text-[52px]"
              style={{
                fontFamily: "var(--font-display, var(--font-inter))",
                color: "var(--clinical-text, #0F2238)",
                letterSpacing: "-0.02em",
                fontWeight: 600,
              }}
            >
              {renderItalic(h1Text)}
            </h1>

            <p
              className="mt-6 text-base leading-relaxed sm:text-lg"
              style={{
                color: "var(--clinical-muted, #5A6B7E)",
                fontFamily: "var(--font-body-v2, var(--font-inter))",
                maxWidth: "44ch",
              }}
            >
              {subText}
            </p>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90"
                style={{
                  background: "var(--clinical-primary, #0B5394)",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-body-v2, var(--font-inter))",
                }}
              >
                {primaryCtaLabel}
              </a>
              {owner.contact_phone && (
                <a
                  href={`tel:${owner.contact_phone}`}
                  className="inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium transition-colors hover:bg-clinical-subtle"
                  style={{
                    border: "1px solid rgba(15,34,56,0.18)",
                    color: "var(--clinical-text, #0F2238)",
                    fontFamily: "var(--font-body-v2, var(--font-inter))",
                  }}
                >
                  {owner.contact_phone}
                </a>
              )}
            </div>
          </motion.div>

          {/* Appointment widget — niche flourish, lives in hero */}
          <motion.div
            id="appointment"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1], delay: 0.15 }}
            className="mt-10 max-w-xl"
          >
            <AppointmentTimeSlot variant="light" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
