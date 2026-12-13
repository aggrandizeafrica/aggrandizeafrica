import { Container, Eyebrow } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Aggrandize Africa, Westlands, Nairobi",
  description: "Call, WhatsApp or email Aggrandize Africa at One Africa Place, Westlands, Nairobi, or send us a message about training, courses or marketing.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="py-14 md:py-20">
      <Container className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="text-[38px] font-bold leading-[1.05] sm:text-[52px]">Ready to make your business GRAND?</h1>
          <dl className="mt-8 space-y-5 text-[16.5px]">
            <div><dt className="font-bold text-charcoal">Call</dt>{site.phones.map((p) => <dd key={p.tel}><a className="text-brand hover:underline" href={`tel:${p.tel}`}>{p.display}</a></dd>)}</div>
            <div><dt className="font-bold text-charcoal">WhatsApp</dt><dd><a className="text-brand hover:underline" href={site.whatsapp} target="_blank" rel="noopener">{site.phones[0].display}</a></dd></div>
            <div><dt className="font-bold text-charcoal">Email</dt><dd><a className="text-brand hover:underline" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt className="font-bold text-charcoal">Office</dt><dd className="text-muted">{site.address.line}, {site.address.city}</dd></div>
            <div><dt className="font-bold text-charcoal">Hours</dt><dd className="text-muted">{site.hours}</dd></div>
          </dl>
        </div>
        <div className="rounded-[var(--radius-card)] border border-line p-6 sm:p-8">
          <h2 className="mb-6 text-[24px] font-bold text-charcoal">Send us a message</h2>
          <LeadForm type="contact" submitLabel="Send message" />
        </div>
      </Container>
    </section>
  );
}
