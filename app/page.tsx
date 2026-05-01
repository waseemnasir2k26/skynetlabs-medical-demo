// Medical bespoke (2026-05-01) — sectionOrder per briefs/medical.md
// 1.Hero(photo-split-editorial) 2.TrustStrip(credential-row) 3.Services(card-grid)
// 4.Process(timeline-vertical) 5.CaseStudy(anonymised) 6.Testimonials(card-quote)
// 7.FAQ(accordion-clinical) 8.CTABanner(dark-band w/ AppointmentTimeSlot)
// CaseStudy moved between Process and Testimonials per brief rationale.

import { HeroPhotoSplitEditorial } from "@/components/sections/HeroPhotoSplitEditorial";
import { TrustStripCredentialRow } from "@/components/sections/TrustStripCredentialRow";
import { ServicesCardGrid } from "@/components/sections/ServicesCardGrid";
import { ProcessTimelineVertical } from "@/components/sections/ProcessTimelineVertical";
import { CaseStudyClinical } from "@/components/sections/CaseStudyClinical";
import { TestimonialsCardQuote } from "@/components/sections/TestimonialsCardQuote";
import { FAQAccordionClinical } from "@/components/sections/FAQAccordionClinical";
import { CTABannerDarkBand } from "@/components/sections/CTABannerDarkBand";

export default function HomePage() {
  return (
    <>
      <HeroPhotoSplitEditorial />
      <TrustStripCredentialRow />
      <ServicesCardGrid />
      <ProcessTimelineVertical />
      <CaseStudyClinical />
      <TestimonialsCardQuote />
      <FAQAccordionClinical />
      <CTABannerDarkBand />
    </>
  );
}
