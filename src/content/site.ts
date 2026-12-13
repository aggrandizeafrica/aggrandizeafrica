// Single source of truth for business facts used across the site.
// Anything marked CONFIRM must be checked by Aggrandize Africa before launch.

export const site = {
  name: "Aggrandize Africa Group Ltd",
  shortName: "Aggrandize Africa",
  slogan: "Revolutionizing Africa",
  signature: "Making African Businesses GRAND",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aggrandizeafrica.co.ke",
  email: "info@aggrandizeafrica.co.ke",
  phones: [
    { display: "+254 728 702 369", tel: "+254728702369" },
    { display: "+254 725 563 793", tel: "+254725563793" },
  ],
  whatsapp: "https://wa.me/254728702369",
  address: {
    line: "One Africa Place, Westlands", // CONFIRM street line (e.g. Waiyaki Way)
    city: "Nairobi",
    country: "KE",
  },
  hours: "Monday to Friday, 8am to 6pm", // CONFIRM
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  social: {
    // CONFIRM and fill in; used for Organization schema sameAs
    linkedin: "",
    facebook: "",
    instagram: "",
    tiktok: "",
  },
} as const;

// Figures shown in the proof bar. Source: current website and leadership bios.
// CONFIRM every number before launch; remove any that cannot be backed up.
export const stats = [
  { value: "5,000+", label: "learners on our courses" },
  { value: "1,000+", label: "professionals trained across Kenya, Uganda and Tanzania" },
  { value: "6", label: "service areas, from sales training to AI adoption" },
  { value: "Nairobi", label: "based, delivering across East Africa" },
];

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/academy", label: "Academy" },
  { href: "/contact", label: "Contact" },
];

export type Leader = {
  slug: string;
  name: string;
  role: string;
  summary: string;
};

export const leaders: Leader[] = [
  {
    slug: "cephas-gathii",
    name: "Cephas Gathii",
    role: "CEO & Lead Sales Trainer",
    summary:
      "Top 40 Under 40 honouree. Trains teams on LinkedIn Sales Navigator, AI chatbots, CRM automation and digital selling.",
  },
  {
    slug: "reuben-kingori",
    name: "Reuben King'ori",
    role: "Founding Partner & Director of Sales Training",
    summary:
      "Sales psychology specialist, Tony Elumelu Foundation alumnus and founder of Promote Kenya Ltd. Has trained 1,000+ professionals across Kenya, Uganda and Tanzania.",
  },
];

// Leave empty until you have written permission. Sections hide when empty.
export const testimonials: { quote: string; name: string; title: string; company: string }[] = [];
export const clientLogos: { name: string; src: string }[] = [];

export const homeFaqs = [
  {
    q: "What does Aggrandize Africa do?",
    a: "We are a Nairobi-based business growth company. We train sales teams in digital and AI-assisted selling, help organisations adopt AI in their daily work, and run creative and digital marketing for African businesses.",
  },
  {
    q: "Do you train corporate teams or individuals?",
    a: "Both. Companies book tailored programmes for their teams through a training proposal, and individuals can enrol in self-paced courses in the Aggrandize Academy.",
  },
  {
    q: "Where do you deliver training?",
    a: "Our office is at One Africa Place, Westlands, Nairobi. We train in person at client premises and at venues in Nairobi, and online for teams elsewhere.", // CONFIRM formats
  },
  {
    q: "How do I pay for an Academy course?",
    a: "Courses are paid in Kenyan shillings by M-Pesa or card. Some courses are free.", // CONFIRM once payments are live
  },
  {
    q: "What is the 360° Business Audit?",
    a: "It is our structured review of your sales and marketing to find where leads and revenue are leaking, followed by a practical plan to fix the biggest gaps. Request one through the audit form.",
  },
];
