import { Container, ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container className="max-w-[640px] text-center">
        <p className="font-display text-[72px] font-bold leading-none text-brand">404</p>
        <h1 className="mt-4 text-[32px] font-bold">This page isn&apos;t here</h1>
        <p className="mt-3 text-[17px] text-muted">It may have moved when we rebuilt the site.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/services">Our services</ButtonLink>
          <ButtonLink href="/academy" variant="outline">Academy</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
