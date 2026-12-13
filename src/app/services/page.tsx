import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sales, AI & Marketing Services in Kenya",
  description: "Digital sales training, AI adoption, corporate training, creative and digital marketing, and the 360° Business Audit from Aggrandize Africa, Nairobi.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <Eyebrow>Services</Eyebrow>
        <h1 className="max-w-[20ch] text-[38px] font-bold leading-[1.05] sm:text-[52px]">Six ways we grow African businesses</h1>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {services.map((s) => {
            const inner = (
              <>
                <h2 className="text-[23px] font-bold text-charcoal group-hover:text-brand">{s.title}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{s.summary}</p>
                <p className="mt-5 text-[14px] font-bold text-brand">{s.ready ? "Learn more →" : "Page coming soon"}</p>
              </>
            );
            return s.ready ? (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group rounded-[var(--radius-card)] border border-line p-8 hover:border-brand">{inner}</Link>
            ) : (
              <div key={s.slug} className="rounded-[var(--radius-card)] border border-line p-8">{inner}</div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
