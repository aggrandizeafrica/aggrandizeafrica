import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container, Eyebrow, ButtonLink, FaqList } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/content/services";
import { site, stats, leaders, testimonials, clientLogos, homeFaqs } from "@/content/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sales & AI Training Company in Kenya | Aggrandize Africa",
    description:
      "Corporate sales training, AI adoption and digital marketing for African businesses. Nairobi-based trainers. Book a free consultation.",
    path: "/",
  }),
  title: { absolute: "Sales & AI Training Company in Kenya | Aggrandize Africa" },
};

const problems = [
  { t: "Your sales team still sells like it's 2015", d: "Buyers research online first. Teams without digital selling skills never enter the conversation." },
  { t: "AI tools are bought but not used", d: "Licences sit idle because nobody showed staff how AI fits their actual work, safely." },
  { t: "Marketing spend with no pipeline to show", d: "Posts and ads that earn likes but not enquiries, and enquiries that are never followed up." },
];

const steps = [
  { t: "Diagnose", d: "We review your sales process, team skills and marketing to find the real gaps." },
  { t: "Design", d: "We build a programme around your products, clients and goals." },
  { t: "Train", d: "Hands-on sessions where your people work on their own accounts and pipelines." },
  { t: "Measure", d: "We agree measures up front and review results with you after training." },
];

const courses = [
  { title: "LinkedIn Mastery", meta: "Beginner · Free" },
  { title: "Meta Mastery Kenya: The Complete Ads Playbook", meta: "Beginner to advanced · KES 2,499" },
  { title: "Psychology of Selling", meta: "Intermediate · KES 1,742" },
]; // CONFIRM prices before launch; later pulled from the database

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand text-white">
        <Container className="grid items-center gap-10 py-14 md:grid-cols-[1.1fr_1fr] md:py-20">
          <div>
            <Eyebrow light>Sales training · AI adoption · Modern marketing</Eyebrow>
            <h1 className="text-[40px] font-bold leading-[1.04] sm:text-[52px] lg:text-[60px]">Making African Businesses GRAND</h1>
            <p className="mt-5 max-w-[34ch] text-[19px] leading-relaxed text-white/90">
              Sales training, AI adoption and modern marketing that grow revenue for African businesses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book-a-call" variant="light">Book a Free Consultation</ButtonLink>
              <ButtonLink href="/academy" variant="outline-light">Browse Courses</ButtonLink>
            </div>
          </div>
          <HeroVisual />
        </Container>
      </section>

      {/* Proof numbers */}
      <section aria-label="Our track record" className="border-b border-line bg-white">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-[34px] font-bold leading-none text-brand">{s.value}</p>
              <p className="mt-2 text-[15px] text-muted">{s.label}</p>
            </div>
          ))}
        </Container>
        {clientLogos.length > 0 && (
          <Container className="flex flex-wrap items-center gap-8 pb-10">
            <p className="text-[14px] font-bold text-muted">Trusted by teams at</p>
            {clientLogos.map((l) => (
              <Image key={l.name} src={l.src} alt={l.name} width={120} height={48} className="h-10 w-auto grayscale" />
            ))}
          </Container>
        )}
      </section>

      {/* Problems */}
      <section className="bg-paper py-16 md:py-20">
        <Container>
          <Eyebrow>Problems we solve</Eyebrow>
          <h2 className="max-w-[22ch] text-[32px] font-bold leading-tight sm:text-[42px]">Growth stalls when skills, tools and pipeline don&apos;t connect</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {problems.map((p) => (
              <div key={p.t} className="rounded-[var(--radius-card)] bg-white p-7">
                <h3 className="text-[21px] font-bold leading-snug text-charcoal">{p.t}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{p.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="py-16 md:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <h2 className="max-w-[20ch] text-[32px] font-bold leading-tight sm:text-[42px]">Six ways we grow your business</h2>
            </div>
            <ButtonLink href="/services" variant="outline">All services</ButtonLink>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const inner = (
                <>
                  <h3 className="text-[20px] font-bold leading-snug text-charcoal group-hover:text-brand">{s.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{s.summary}</p>
                  <p className="mt-5 text-[14px] font-bold text-brand">{s.ready ? "Learn more →" : "Page coming soon"}</p>
                </>
              );
              return s.ready ? (
                <Link key={s.slug} href={`/services/${s.slug}`} className="group bg-white p-7 hover:bg-brand-soft">{inner}</Link>
              ) : (
                <div key={s.slug} className="bg-white p-7">{inner}</div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Audit */}
      <section id="audit" className="bg-charcoal py-16 text-white md:py-20">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-start">
          <div>
            <Eyebrow light>360° Business Audit</Eyebrow>
            <h2 className="text-[32px] font-bold leading-tight sm:text-[42px]">Find the hidden leaks in your sales and marketing</h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-white/80">
              Tell us about your business and we will arrange a short call to scope your audit: where leads are lost,
              where follow-up breaks down, and which fixes will pay back fastest.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white/5 p-6 ring-1 ring-white/10 sm:p-8">
            <LeadForm type="audit" submitLabel="Request my audit" dark />
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section className="py-16 md:py-20">
        <Container>
          <Eyebrow>How we work</Eyebrow>
          <h2 className="text-[32px] font-bold leading-tight sm:text-[42px]">Diagnose, design, train, measure</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className="border-t-4 border-brand pt-5">
                <span className="font-display text-[15px] font-bold text-brand">Step {i + 1}</span>
                <h3 className="mt-1 text-[22px] font-bold text-charcoal">{s.t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Testimonials: renders only once real, approved quotes exist */}
      {testimonials.length > 0 && (
        <section className="bg-brand-soft py-16 md:py-20">
          <Container className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-[var(--radius-card)] bg-white p-7">
                <blockquote className="text-[17px] leading-relaxed text-charcoal">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-[14px] text-muted"><b className="text-charcoal">{t.name}</b>, {t.title}, {t.company}</figcaption>
              </figure>
            ))}
          </Container>
        </section>
      )}

      {/* Academy teaser */}
      <section className="bg-paper py-16 md:py-20">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div>
            <Eyebrow>Aggrandize Academy</Eyebrow>
            <h2 className="text-[32px] font-bold leading-tight sm:text-[42px]">Self-paced courses for the modern professional</h2>
            <p className="mt-5 max-w-[44ch] text-[17px] leading-relaxed text-muted">
              Learn sales, AI and digital marketing at your own pace. Pay with M-Pesa or card and earn a certificate.
            </p>
            <div className="mt-7"><ButtonLink href="/academy">Browse courses</ButtonLink></div>
          </div>
          <ul className="grid gap-3">
            {courses.map((c) => (
              <li key={c.title} className="flex items-center justify-between gap-4 rounded-[var(--radius-card)] bg-white px-6 py-5">
                <span className="font-display text-[18px] font-bold text-charcoal">{c.title}</span>
                <span className="shrink-0 text-[14px] font-semibold text-muted">{c.meta}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Leadership */}
      <section className="py-16 md:py-20">
        <Container>
          <Eyebrow>Leadership</Eyebrow>
          <h2 className="text-[32px] font-bold leading-tight sm:text-[42px]">Trainers who sell, not just teach</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {leaders.map((l) => (
              <article key={l.slug} className="flex gap-5 rounded-[var(--radius-card)] border border-line p-7">
                <div aria-hidden="true" className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand font-display text-[26px] font-bold text-white">
                  {l.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h3 className="text-[22px] font-bold text-charcoal">{l.name}</h3>
                  <p className="text-[15px] font-semibold text-brand">{l.role}</p>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{l.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-16 md:py-20">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-[32px] font-bold leading-tight sm:text-[42px]">Questions we hear often</h2>
          </div>
          <FaqList faqs={homeFaqs} />
        </Container>
        <JsonLd data={faqJsonLd(homeFaqs)} />
      </section>

      {/* Final CTA */}
      <section className="bg-brand py-16 text-white md:py-20">
        <Container className="flex flex-wrap items-center justify-between gap-8">
          <h2 className="max-w-[18ch] text-[34px] font-bold leading-tight sm:text-[46px]">Ready to make your business GRAND?</h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/book-a-call" variant="light">Book a Call</ButtonLink>
            <ButtonLink href={site.whatsapp} variant="outline-light" external>WhatsApp us</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}

/** Branded stand-in until a real training photo is supplied (see README). */
function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="relative aspect-[4/3.4] overflow-hidden rounded-[22px] bg-charcoal">
        <Image
          src="/brand/emblem-red.png"
          alt=""
          width={320}
          height={320}
          priority
          className="absolute -right-16 -top-12 h-[115%] w-auto opacity-90"
        />
        <div className="absolute inset-x-6 bottom-6 space-y-2.5">
          {["Digital sales training", "AI for business", "360° Business Audit"].map((t, i) => (
            <div key={t} className="flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 text-charcoal shadow-lg" style={{ marginLeft: `${i * 18}px` }}>
              <span className="h-2.5 w-2.5 rounded-full bg-brand" />
              <span className="text-[15px] font-bold">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
