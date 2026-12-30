import { PageHero } from "@/components/ui/PageHero";

export default function ServicesHero() {
  return (
    <PageHero
      eyebrow="Services"
      title={
        <>
          Websites, chatbots{" "}
          <span className="aurora-text">and social media.</span>
        </>
      }
      blurb="Choose a service or combine them. We’ll tailor the work to the way your customers find and contact you."
    />
  );
}
