import Link from "next/link";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1240px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`mb-3 text-[15px] font-bold ${light ? "text-white/80" : "text-brand"}`}>{children}</p>;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "light" | "outline-light";
  external?: boolean;
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    outline: "border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-white",
    light: "bg-white text-brand hover:bg-brand-soft",
    "outline-light": "border-2 border-white text-white hover:bg-white hover:text-brand",
  }[variant];
  const cls = `inline-flex min-h-12 items-center justify-center rounded-full px-7 text-[16px] font-bold transition-colors ${styles}`;
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener">{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[19px] font-semibold text-charcoal">
            {f.q}
            <span aria-hidden="true" className="text-2xl text-brand transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-[70ch] text-[16px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
