import { Container, Eyebrow, ButtonLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

// Placeholder until the Academy (catalogue, accounts, payments, certificates) is built in phase 3.
export const metadata = pageMetadata({
  title: "Aggrandize Academy",
  description: "Online sales, AI and digital marketing courses from Aggrandize Africa.",
  path: "/academy",
  noindex: true,
});

export default function AcademyPage() {
  return (
    <section className="py-20 md:py-28">
      <Container className="max-w-[760px] text-center">
        <Eyebrow>Aggrandize Academy</Eyebrow>
        <h1 className="text-[38px] font-bold leading-[1.05] sm:text-[52px]">Our new course platform is on its way</h1>
        <p className="mx-auto mt-6 max-w-[52ch] text-[18px] leading-relaxed text-muted">
          Self-paced courses in sales, AI and digital marketing, with M-Pesa payments, progress tracking and certificates.
          Want to be told when it opens, or enrol your whole team?
        </p>
        <div className="mt-8 flex justify-center gap-3"><ButtonLink href="/contact">Get in touch</ButtonLink></div>
      </Container>
    </section>
  );
}
