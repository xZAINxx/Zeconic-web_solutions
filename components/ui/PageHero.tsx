import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function PageHero({ title, blurb }: { title: string; blurb: string }) {
  return (
    <SectionWrapper className="page-intro grid items-end gap-5 !pb-12 !pt-32 md:grid-cols-[6fr_5fr] md:gap-16 md:!pb-16 md:!pt-40">
      <h1 className="text-[clamp(2.6rem,6vw,5.25rem)] font-semibold leading-[1] tracking-[-0.05em]">
        {title}
      </h1>
      <p className="max-w-lg leading-relaxed text-textSecondary md:text-lg">
        {blurb}
      </p>
    </SectionWrapper>
  );
}
