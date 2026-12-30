import { SectionWrapper } from "@/components/ui/SectionWrapper";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  blurb?: string;
};

export function PageHero({ eyebrow, title, blurb }: Props) {
  return (
    <SectionWrapper className="page-aura !max-w-none border-b border-white/10 !pb-12 !pt-32 text-center md:!pb-16 md:!pt-40">
      <p className="eyebrow text-primary">{eyebrow}</p>
      <h1 className="mx-auto mt-4 max-w-5xl text-[clamp(2.3rem,5vw,4rem)] font-semibold leading-[1.08] tracking-[-0.05em]">
        {title}
      </h1>
      {blurb && (
        <p className="mx-auto mt-5 max-w-xl text-balance leading-relaxed text-textSecondary">
          {blurb}
        </p>
      )}
    </SectionWrapper>
  );
}
