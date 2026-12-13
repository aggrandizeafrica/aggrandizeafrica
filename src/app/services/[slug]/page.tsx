import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow, ButtonLink, FaqList } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { services, getService } from "@/content/services";
import { leaders } from "@/content/site";
import { pageMetadata, faqJsonLd, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.filter((s) => s.ready).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s || !s.ready || !s.body) notFound();
  const b = s.body;
  const path = `/services/${s.slug}`;

  return (
    <>
      <section className="bg-charcoal text-white">
        <Container className="py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-white/70">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link> /</li>
              <li><Link href="/services" className="hover:text-white">Services</Link> /</li>
              <li aria-current="page" className="text-white">{s.title}</li>
            </ol>
          </nav>
          <h1 className="max-w-[20ch] text-[38px] font-bold leading-[1.05] sm:text-[52px]">{s.h1}</h1>
          <p className="mt-6 max-w-[62ch] text-[18px] leading-relaxed text-white/85">{b.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#proposal">Request a Training Proposal</ButtonLink>
            <ButtonLink href="/book-a-call" variant="outline-light">Book a call</ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <Eyebrow>Who it&apos;s for</Eyebrow>
            <h2 className="text-[30px] font-bold leading-tight">Built for teams whose buyers are already online</h2>
            <ul className="mt-6 space-y-3">
              {b.forWho.map((x) => (
                <li key={x} className="flex gap-3 text-[16.5px] leading-relaxed text-ink"><span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] bg-brand-soft p-7 sm:p-9">
            <Eyebrow>What your team leaves with</Eyebrow>
            <ul className="space-y-4">
              {b.outcomes.map((x) => (
                <li key={x} className="flex gap-3 text-[16.5px] font-semibold leading-relaxed text-charcoal">
                  <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" className="mt-0.5 shrink-0 text-brand"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 md:py-20">
        <Container>
          <Eyebrow>Curriculum</Eyebrow>
          <h2 className="text-[30px] font-bold leading-tight sm:text-[40px]">Five modules, all hands-on</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {b.modules.map((m, i) => (
              <li key={m.title} className="rounded-[var(--radius-card)] bg-white p-7">
                <span className="font-display text-[14px] font-bold text-brand">Module {i + 1}</span>
                <h3 className="mt-1 text-[21px] font-bold text-charcoal">{m.title}</h3>
                <ul className="mt-4 space-y-2 text-[15.5px] leading-relaxed text-muted">
                  {m.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow>Formats</Eyebrow>
            <h2 className="text-[30px] font-bold leading-tight">Delivered the way your team works</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {b.formats.map((f) => (
                <div key={f.title} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <h3 className="text-[18px] font-bold text-charcoal">{f.title}</h3>
                  <p className="text-[16px] text-muted">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Tools covered</Eyebrow>
            <ul className="flex flex-wrap gap-2">
              {b.tools.map((t) => <li key={t} className="rounded-full border border-line px-4 py-2 text-[15px] font-semibold text-charcoal">{t}</li>)}
            </ul>
            <Eyebrow>
              <span className="mt-10 block">Your trainers</span>
            </Eyebrow>
            <ul className="space-y-4">
              {leaders.map((l) => (
                <li key={l.slug}>
                  <p className="font-display text-[18px] font-bold text-charcoal">{l.name}</p>
                  <p className="text-[14.5px] text-muted">{l.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 md:py-20">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-[30px] font-bold leading-tight">Before you book</h2>
          </div>
          <FaqList faqs={b.faqs} />
        </Container>
      </section>

      <section id="proposal" className="bg-charcoal py-16 text-white md:py-20">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow light>Request a proposal</Eyebrow>
            <h2 className="text-[32px] font-bold leading-tight sm:text-[40px]">Tell us about your team</h2>
            <p className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-white/80">
              Share a few details and we will come back within one working day with questions and a proposed programme.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white/5 p-6 ring-1 ring-white/10 sm:p-8">
            <LeadForm type="proposal" submitLabel="Request proposal" dark />
          </div>
        </Container>
      </section>

      <JsonLd
        data={[
          serviceJsonLd({ name: s.h1, description: s.seoDescription, path }),
          faqJsonLd(b.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.title, path },
          ]),
        ]}
      />
    </>
  );
}
