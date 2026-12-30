import { PageHero } from "@/components/ui/PageHero";

export default function ContactHero() {
  return (
    <PageHero
      eyebrow="Contact"
      title={
        <>
          Let’s talk about <span className="aurora-text">your project.</span>
        </>
      }
      blurb="Send a few details and we’ll get back to you within one business day."
    />
  );
}
