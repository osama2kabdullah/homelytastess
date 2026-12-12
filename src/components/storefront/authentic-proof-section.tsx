import { SectionHeading } from "@/components/shared/section-heading";
import { ReelsGallery } from "@/components/storefront/reels-gallery";

export function AuthenticProofSection() {
  return (
    <section
      id="our-process"
      className="mx-auto max-w-[1320px] border-t border-border px-4 py-12 sm:px-6 md:py-16"
    >
      <SectionHeading
        title="আমাদের কাজের কিছু মুহূর্ত"
      />
      <ReelsGallery />
    </section>
  );
}
