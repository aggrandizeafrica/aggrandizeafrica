export type Service = {
  slug: string;
  title: string; // card title
  h1: string;
  seoTitle: string;
  seoDescription: string;
  summary: string; // card text
  ready: boolean; // false = page not written yet; card shows "coming soon"
  body?: ServiceBody;
};

export type ServiceBody = {
  intro: string;
  forWho: string[];
  outcomes: string[];
  modules: { title: string; points: string[] }[];
  formats: { title: string; text: string }[];
  tools: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "digital-sales-training",
    title: "Sales Training in the Digital Age",
    h1: "Digital Sales Training for Teams in Kenya",
    seoTitle: "Digital Sales Training in Kenya",
    seoDescription:
      "Practical digital sales training for Kenyan teams: social selling, LinkedIn, AI-assisted prospecting, CRM and sales funnels. Nairobi-based trainers. Request a proposal.",
    summary:
      "Social selling, LinkedIn optimisation, AI-assisted selling, CRM mastery and digital sales funnels for modern sales teams.",
    ready: true,
    body: {
      intro:
        "Buyers now research suppliers online long before they speak to a salesperson. Teams that still rely only on cold calls and walk-ins lose those buyers to competitors who show up where decisions start. Our digital sales training gives your team the skills, tools and weekly habits to find the right prospects, start better conversations and close more of them, using the platforms your clients already use.",
      forWho: [
        "Sales teams in insurance, banking, real estate and B2B services who need more qualified conversations",
        "Sales managers who want a repeatable prospecting process their team actually follows",
        "Business owners and SME teams who sell through WhatsApp, LinkedIn and social media",
        "Relationship managers and agents moving from walk-in and referral selling to digital channels",
      ],
      outcomes: [
        "Every participant leaves with an optimised LinkedIn profile built around who they help",
        "A written ideal customer profile and target list for each salesperson",
        "Ready-to-use AI prompts for prospect research, outreach messages and follow-ups",
        "A weekly social selling routine with simple activity and pipeline measures",
        "A clear lead capture and follow-up flow, from first enquiry to booked meeting",
      ],
      modules: [
        {
          title: "Social selling foundations",
          points: [
            "How buying has changed and where your clients research",
            "Positioning: who you help, the result, and how",
            "Profile makeover: photo, banner, headline, About and Featured",
          ],
        },
        {
          title: "Prospecting with LinkedIn and AI",
          points: [
            "Defining the ideal customer and the real decision-makers",
            "Boolean search, filters and Sales Navigator basics",
            "Researching prospects in minutes with AI assistants and Perplexity",
          ],
        },
        {
          title: "Conversations that convert",
          points: [
            "Connection requests and first messages with context and a reason",
            "Value-first follow-ups and handling common objections",
            "Storytelling and hooks for posts that attract buyers",
          ],
        },
        {
          title: "Pipeline, CRM and funnels",
          points: [
            "Capturing every lead: forms, sheets and booking links",
            "Tracking stages, follow-up dates and conversion in a simple CRM",
            "Weekly review: the few numbers that predict sales",
          ],
        },
        {
          title: "Responsible AI in sales",
          points: [
            "What never goes into an AI tool, and why",
            "Checking facts before they reach a client",
            "Kenya Data Protection Act, 2019 basics for outreach",
          ],
        },
      ],
      formats: [
        { title: "Half-day workshop", text: "A focused session on one skill, such as LinkedIn profiles or AI prompting." },
        { title: "Two-day programme", text: "The full curriculum with live practice on participants' own accounts." },
        { title: "Six-week programme", text: "Weekly sessions with assignments, coaching and progress tracking between them." },
      ],
      tools: ["LinkedIn and Sales Navigator", "ChatGPT, Claude and Gemini", "Perplexity", "Canva", "Explee", "Google Forms and Sheets", "Calendly", "WhatsApp Business"],
      faqs: [
        {
          q: "Can the training be tailored to our industry?",
          a: "Yes. We review your products, clients and current sales process before the training and build examples, prompts and exercises around them.",
        },
        {
          q: "Do participants need laptops?",
          a: "Yes. Most sessions are hands-on, so participants work on their own LinkedIn profiles, prompts and prospect lists during the training.",
        },
        {
          q: "How do you measure results?",
          a: "We agree activity and pipeline measures with you before training, take a baseline, and review them with the team after the programme.",
        },
        {
          q: "Where is the training delivered?",
          a: "At your premises, at a venue in Nairobi, or online for distributed teams.", // CONFIRM
        },
      ],
    },
  },
  {
    slug: "ai-business-training",
    title: "AI for Business & Workflow Transformation",
    h1: "AI Training for Companies in Kenya",
    seoTitle: "AI Training for Companies in Kenya",
    seoDescription: "Practical AI adoption training for Kenyan teams.",
    summary: "Help your people use AI tools safely and productively in their everyday work, from email and reports to research and planning.",
    ready: false,
  },
  {
    slug: "creative-marketing",
    title: "Creative Marketing Solutions",
    h1: "Creative & Experiential Marketing in Nairobi",
    seoTitle: "Creative & Experiential Marketing Nairobi",
    seoDescription: "Experiential campaigns, brand storytelling, launches and activations.",
    summary: "Experiential campaigns, brand storytelling, product launches and activations that people remember.",
    ready: false,
  },
  {
    slug: "corporate-training-organisational-development",
    title: "Corporate Training & Organisational Development",
    h1: "Corporate Training & Organisational Development in Kenya",
    seoTitle: "Corporate Training & Organisational Development Kenya",
    seoDescription: "Change management, productivity, performance and digital transformation training.",
    summary: "Change management, productivity mindset, performance and digital transformation programmes for growing organisations.",
    ready: false,
  },
  {
    slug: "digital-social-media-marketing",
    title: "Digital & Social Media Marketing",
    h1: "Digital & Social Media Marketing in Nairobi",
    seoTitle: "Digital & Social Media Marketing Nairobi",
    seoDescription: "Social media management, ads, copywriting, reputation and analytics.",
    summary: "Social media management, Meta and LinkedIn ads, copywriting, reputation management and analytics.",
    ready: false,
  },
  {
    slug: "360-business-audit",
    title: "360° Business Audit",
    h1: "360° Business Growth Audit",
    seoTitle: "360° Business Growth Audit",
    seoDescription: "Find the hidden leaks in your sales and marketing.",
    summary: "Our signature review that finds the hidden leaks in your sales and marketing, with a plan to fix them.",
    ready: false,
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
