"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * AppointmentTimeSlot — niche flourish for medical.
 *
 * Real, working booking widget:
 *   1. Date row (next 5 weekdays).
 *   2. Time-slot grid (mock JSON keyed by date).
 *   3. Clicking a slot opens a 4-field intake (name / phone / email / reason).
 *   4. Submit → inline confirmation state.
 *
 * Subtle-fade motion. No marketing copy. No emoji. No icons that trivialise.
 */

type TimeSlot = { time: string; available: boolean };

type Variant = "light" | "dark";

type Props = {
  variant?: Variant;
  heading?: string;
  className?: string;
};

// Mock availability — deterministic so SSR + client agree.
function buildAvailability(): { dates: { iso: string; label: string; weekday: string }[]; slots: Record<string, TimeSlot[]> } {
  const TIMES = ["8:00", "9:30", "10:30", "11:00", "1:15", "2:15", "3:30", "4:00"];
  const dates: { iso: string; label: string; weekday: string }[] = [];
  const slots: Record<string, TimeSlot[]> = {};

  // Fixed reference date so SSR stays deterministic.
  const start = new Date("2026-05-04T00:00:00");
  let added = 0;
  const cursor = new Date(start);
  while (added < 5) {
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) {
      const iso = cursor.toISOString().slice(0, 10);
      const weekday = cursor.toLocaleDateString("en-US", { weekday: "short" });
      const label = cursor.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      dates.push({ iso, label, weekday });

      // Deterministic availability pattern: every 3rd slot taken.
      slots[iso] = TIMES.map((t, i) => ({
        time: t,
        available: (i + added) % 3 !== 0,
      }));
      added += 1;
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return { dates, slots };
}

export function AppointmentTimeSlot({ variant = "light", heading, className }: Props) {
  const { dates, slots } = React.useMemo(buildAvailability, []);
  const [selectedDate, setSelectedDate] = React.useState<string>(dates[0].iso);
  const [selectedSlot, setSelectedSlot] = React.useState<string | null>(null);
  const [form, setForm] = React.useState({ name: "", phone: "", email: "", reason: "" });
  const [submitted, setSubmitted] = React.useState(false);

  const isDark = variant === "dark";
  const surface = isDark ? "rgba(255,255,255,0.06)" : "var(--surface, #FFFFFF)";
  const border = isDark ? "rgba(255,255,255,0.16)" : "rgba(15,34,56,0.12)";
  const textColor = isDark ? "#FFFFFF" : "var(--ink, #0F2238)";
  const muted = isDark ? "rgba(255,255,255,0.65)" : "rgba(15,34,56,0.62)";
  const accent = isDark ? "#56C2D6" : "var(--accent2, #0B5394)";
  const slotBg = isDark ? "rgba(255,255,255,0.04)" : "#FAFBFC";
  const slotActiveBg = isDark ? "#FFFFFF" : "#0B5394";
  const slotActiveText = isDark ? "#0B5394" : "#FFFFFF";
  const slotDisabledOpacity = 0.32;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className={className}
      style={{
        background: surface,
        border: `1px solid ${border}`,
        borderRadius: "0.5rem",
        padding: "1.5rem",
        color: textColor,
        fontFamily: "var(--font-body-v2, var(--font-body))",
      }}
    >
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: muted, fontFamily: "var(--font-mono, ui-monospace)" }}
          >
            {heading ?? "Next available appointments"}
          </p>
          <p
            className="mt-1 text-sm"
            style={{ color: muted }}
          >
            Select a date and time. A 4-field intake follows.
          </p>
        </div>
      </div>

      {/* Date row */}
      <div className="mt-5 grid grid-cols-5 gap-2" role="tablist" aria-label="Available dates">
        {dates.map((d) => {
          const active = d.iso === selectedDate;
          return (
            <button
              key={d.iso}
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedDate(d.iso);
                setSelectedSlot(null);
              }}
              className="flex flex-col items-center justify-center py-2 text-center transition-colors"
              style={{
                borderRadius: "0.25rem",
                border: `1px solid ${active ? accent : border}`,
                background: active ? (isDark ? "rgba(86,194,214,0.12)" : "rgba(11,83,148,0.06)") : "transparent",
                color: textColor,
              }}
              type="button"
            >
              <span
                className="text-[10px] font-medium uppercase tracking-[0.14em]"
                style={{ color: muted }}
              >
                {d.weekday}
              </span>
              <span className="mt-0.5 text-sm font-semibold" style={{ color: textColor }}>
                {d.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Time grid */}
      <div className="mt-4 grid grid-cols-4 gap-2">
        {slots[selectedDate].map((slot) => {
          const active = selectedSlot === slot.time;
          return (
            <button
              key={slot.time}
              type="button"
              disabled={!slot.available}
              onClick={() => setSelectedSlot(slot.time)}
              aria-label={`${slot.time}${slot.available ? "" : " unavailable"}`}
              className="py-2 text-sm transition-colors"
              style={{
                borderRadius: "0.25rem",
                border: `1px solid ${active ? slotActiveBg : border}`,
                background: active ? slotActiveBg : slotBg,
                color: active ? slotActiveText : textColor,
                opacity: slot.available ? 1 : slotDisabledOpacity,
                cursor: slot.available ? "pointer" : "not-allowed",
                fontFamily: "var(--font-mono, ui-monospace)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {slot.time}
            </button>
          );
        })}
      </div>

      {/* Intake form */}
      <AnimatePresence initial={false}>
        {selectedSlot && !submitted && (
          <motion.form
            key="intake"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            <p
              className="sm:col-span-2 text-xs"
              style={{ color: muted }}
            >
              Confirm appointment for{" "}
              <span style={{ color: textColor, fontFamily: "var(--font-mono, ui-monospace)" }}>
                {dates.find((d) => d.iso === selectedDate)?.label} · {selectedSlot}
              </span>
            </p>
            <FormField label="Name" name="name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} variant={variant} required />
            <FormField label="Phone" name="phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} variant={variant} type="tel" required />
            <FormField label="Email" name="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} variant={variant} type="email" required />
            <FormField label="Reason for visit" name="reason" value={form.reason} onChange={(v) => setForm({ ...form, reason: v })} variant={variant} />
            <button
              type="submit"
              className="sm:col-span-2 w-full py-3 text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                borderRadius: "0.25rem",
                background: isDark ? "#FFFFFF" : "#0B5394",
                color: isDark ? "#0B5394" : "#FFFFFF",
              }}
            >
              Request appointment
            </button>
            <p className="sm:col-span-2 text-[11px]" style={{ color: muted }}>
              This is a demo widget. No data is submitted or stored.
            </p>
          </motion.form>
        )}

        {submitted && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="mt-5"
            style={{
              borderRadius: "0.25rem",
              border: `1px solid ${border}`,
              padding: "1rem 1.25rem",
              background: slotBg,
            }}
          >
            <p className="text-sm font-semibold" style={{ color: textColor }}>
              Appointment request received.
            </p>
            <p className="mt-1 text-xs" style={{ color: muted }}>
              The practice will confirm by phone within one business hour.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FormField({
  label,
  name,
  value,
  onChange,
  variant,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  variant: Variant;
  type?: string;
  required?: boolean;
}) {
  const isDark = variant === "dark";
  const border = isDark ? "rgba(255,255,255,0.2)" : "rgba(15,34,56,0.18)";
  const labelColor = isDark ? "rgba(255,255,255,0.7)" : "rgba(15,34,56,0.7)";
  const inputBg = isDark ? "rgba(255,255,255,0.05)" : "#FFFFFF";
  const textColor = isDark ? "#FFFFFF" : "#0F2238";

  return (
    <label className="flex flex-col gap-1">
      <span
        className="text-[10px] font-semibold uppercase tracking-[0.14em]"
        style={{ color: labelColor, fontFamily: "var(--font-mono, ui-monospace)" }}
      >
        {label}
        {required ? " *" : ""}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 text-sm outline-none transition-colors"
        style={{
          background: inputBg,
          color: textColor,
          border: `1px solid ${border}`,
          borderRadius: "0.25rem",
        }}
      />
    </label>
  );
}
