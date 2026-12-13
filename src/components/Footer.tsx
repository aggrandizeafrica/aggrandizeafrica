import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="bg-charcoal pb-24 text-white md:pb-0">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
        <div>
          <Image src="/brand/logo-white.png" alt="Aggrandize Africa, Revolutionizing Africa" width={120} height={164} />
          <p className="mt-5 max-w-xs text-[15px] text-white/75">{site.signature}.</p>
        </div>
        <div>
          <h2 className="text-[15px] font-bold">Services</h2>
          <ul className="mt-3 space-y-2 text-[15px] text-white/75">
            {services.map((s) => (
              <li key={s.slug}>
                {s.ready ? (
                  <Link href={`/services/${s.slug}`} className="hover:text-white">{s.title}</Link>
                ) : (
                  <span>{s.title}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[15px] font-bold">Company</h2>
          <ul className="mt-3 space-y-2 text-[15px] text-white/75">
            <li><Link href="/academy" className="hover:text-white">Academy</Link></li>
            <li><Link href="/book-a-call" className="hover:text-white">Book a call</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-[15px] font-bold">Visit or call</h2>
          <address className="mt-3 space-y-2 text-[15px] not-italic text-white/75">
            <p>{site.address.line}, {site.address.city}</p>
            {site.phones.map((p) => (
              <p key={p.tel}><a href={`tel:${p.tel}`} className="hover:text-white">{p.display}</a></p>
            ))}
            <p><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1240px] px-4 py-5 text-[13px] text-white/60 sm:px-6">
          © {new Date().getFullYear()} {site.name}. {site.slogan}.
        </p>
      </div>
    </footer>
  );
}
