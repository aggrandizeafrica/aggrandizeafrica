import Link from "next/link";
import { site } from "@/content/site";

/** Sticky bottom bar on phones: Call · WhatsApp · Book a Call. */
export function MobileBar() {
  const cls = "flex flex-1 items-center justify-center gap-2 py-3.5 text-[15px] font-bold";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <a href={`tel:${site.phones[0].tel}`} className={`${cls} text-charcoal`}>Call</a>
      <a href={site.whatsapp} className={`${cls} border-x border-line text-charcoal`} target="_blank" rel="noopener">
        WhatsApp
      </a>
      <Link href="/book-a-call" className={`${cls} bg-brand text-white`}>Book a Call</Link>
    </div>
  );
}
