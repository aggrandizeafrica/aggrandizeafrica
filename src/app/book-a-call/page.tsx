import { Container, Eyebrow } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Free Consultation",
  description: "Book a free consultation with Aggrandize Africa about sales training, AI adoption or marketing for your team, or request a training proposal.",
  path: "/book-a-call",
});

export default function BookACallPage() {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <Eyebrow>Book a call</Eyebrow>
        <h1 className="max-w-[20ch] text-[38px] font-bold leading-[1.05] sm:text-[52px]">Let&apos;s talk about your team&apos;s growth</h1>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div className="min-h-[640px] overflow-hidden rounded-[var(--radius-card)] border border-line">
            {site.calendlyUrl ? (
              <iframe title="Book a time with Aggrandize Africa" src={site.calendlyUrl} className="h-[700px] w-full" loading="lazy" />
            ) : (
              <div className="flex h-full flex-col justify-center bg-paper p-8">
                <h2 className="text-[24px] font-bold text-charcoal">Pick a time</h2>
                <p className="mt-3 text-[16px] text-muted">Online booking is being set up. Use the form, or call or WhatsApp us on {site.phones[0].display}.</p>
              </div>
            )}
          </div>
          <div>
            <h2 className="mb-6 text-[24px] font-bold text-charcoal">Or request a proposal</h2>
            <LeadForm type="proposal" submitLabel="Request proposal" />
          </div>
        </div>
      </Container>
    </section>
  );
}
