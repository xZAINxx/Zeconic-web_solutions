import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
export default function NotFound() {
  return (
    <SectionWrapper className="flex min-h-[80svh] flex-col items-start justify-center gap-7">
      <h1 className="section-title">404. Page not found.</h1>
      <p className="text-lg text-textSecondary">
        This link may be out of date. Explore our recent work or return to the
        homepage.
      </p>
      <div className="flex flex-wrap gap-4">
        <Button href="/">Back to home</Button>
        <Button href="/portfolio" variant="secondary">
          View our work
        </Button>
      </div>
    </SectionWrapper>
  );
}
