import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-6 max-w-2xl mx-auto md:mb-8">
      {eyebrow && (
        <p className="mb-1.5 text-md text-center font-semibold tracking-wide text-[#16A34A]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-[24px] text-center font-semibold leading-[1.3] text-foreground md:text-[30px]">
        {title}
      </h2>
      {description && (
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
