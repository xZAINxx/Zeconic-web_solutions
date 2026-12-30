export type Service = {
  id: string;
  projectType: "website" | "ai-chatbot" | "social-media";

  title: string;
  tagline: string;
  description: string;

  features: { title: string; description: string }[];
  idealFor: string[];
  process: string[];
};

export const services: Service[] = [
  {
    id: "web-development",
    projectType: "website",

    title: "Web development",
    tagline:
      "Show your services, publish your work and give customers a way to request a quote.",
    description:
      "We design and build business websites, landing pages and web applications with React and Next.js.",
    features: [
      {
        title: "Business websites",
        description:
          "Separate pages for your services, past work and contact details.",
      },
      {
        title: "Landing pages",
        description:
          "Single-purpose pages designed to capture leads or promote a specific offer.",
      },
      {
        title: "Web applications",
        description:
          "Custom applications with databases, sign-in and dashboards.",
      },
      {
        title: "Mobile-first design",
        description:
          "We test layouts and forms on phones, tablets and desktops.",
      },
    ],
    idealFor: [
      "Landscapers & contractors",
      "HVAC & plumbing companies",
      "Salons & spas",
      "Restaurants & food businesses",
      "Real estate agents",
      "Any local service business",
    ],
    process: [
      "Discovery & planning",
      "Design mockups",
      "Development",
      "Revisions",
      "Launch",
    ],
  },
  {
    id: "ai-chatbots",
    projectType: "ai-chatbot",

    title: "AI chatbots",
    tagline:
      "Answer recurring questions and book appointments through your website.",
    description:
      "We use your service descriptions, pricing and policies to build a chatbot. You review its answers before it goes live.",
    features: [
      {
        title: "Lead capture",
        description:
          "Ask what a visitor needs and collect contact details for your team.",
      },
      {
        title: "FAQ automation",
        description:
          "Answer questions about opening hours, availability and service areas.",
      },
      {
        title: "Appointment booking",
        description: "Let visitors choose an available time in the chat.",
      },
      {
        title: "Business information",
        description: "Uses the service details and pricing you approve.",
      },
    ],
    idealFor: [
      "Teams answering recurring questions",
      "Service businesses with appointment scheduling",
      "E-commerce stores",
      "After-hours services",
    ],
    process: [
      "Define use cases",
      "Train on your content",
      "Build & embed",
      "Test & tune",
      "Monitor & improve",
    ],
  },
  {
    id: "social-media",
    projectType: "social-media",

    title: "Social media setup",
    tagline:
      "Launch your business profiles with matching photos, bios and a first set of posts.",
    description:
      "We set up profiles for a new business or update existing pages to match a new name, website or visual identity.",
    features: [
      {
        title: "Profile creation",
        description:
          "Instagram, Facebook, and TikTok pages set up and fully configured.",
      },
      {
        title: "Brand consistency",
        description:
          "Profile photos, cover images, and bios that match your website brand.",
      },
      {
        title: "Launch posts",
        description:
          "An opening set of posts introducing your business and services.",
      },
      {
        title: "Posting schedule",
        description:
          "A simple content plan so you know what to post and how often.",
      },
    ],
    idealFor: [
      "New businesses launching their presence",
      "Existing businesses rebranding",
      "Businesses with no social presence",
      "Local shops opening a new location",
    ],
    process: [
      "Brand intake",
      "Profile setup",
      "Visual branding",
      "Content creation",
      "Launch",
    ],
  },
];
