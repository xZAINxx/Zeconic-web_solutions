export type Project = {
  id: string;
  name: string;
  url: string;
  displayUrl: string;
  industry: string;
  description: string;
  detail: string;
  screenshotPath: string;
  mobilePath: string;
};

export const studioProject: Project = {
  id: "zeconic",
  name: "Zeconic Project Solutions",
  url: "https://zeconic.com",
  displayUrl: "zeconic.com",
  industry: "Construction consulting",
  description:
    "Contractors can inspect a sample quantity takeoff, compare trades and ask for a quote from the same page.",
  detail:
    "The sample switches between a takeoff, a schedule and a submittal log. On a phone the drawing sits below the quote link, keeping the first action in reach.",
  screenshotPath: "/screenshots/zeconic.webp",
  mobilePath: "/screenshots/zeconic-mobile.webp",
};

export const projects: Project[] = [
  {
    id: "zahelle",
    name: "Zahelle",
    url: "https://zahelle.com",
    displayUrl: "zahelle.com",
    industry: "Home textiles",
    description:
      "A towel collection in English and French. Close-up photography lets shoppers see the weave and finish before they choose.",
    detail:
      "On wide screens, the product and its story sit side by side. On mobile, the language switch stays at the top and the full-width photograph follows the introduction.",
    screenshotPath: "/screenshots/zahelle.webp",
    mobilePath: "/screenshots/zahelle-mobile.webp",
  },
  {
    id: "walicont",
    name: "Walicont",
    url: "https://walicont.com",
    displayUrl: "walicont.com",
    industry: "Industrial contracting",
    description:
      "A Saudi contractor shows its HVAC and mechanical installations so project owners can see the work before requesting a consultation.",
    detail:
      "The desktop layout pairs a project photograph with the service description. The mobile version places the same consultation link directly below the introduction.",
    screenshotPath: "/screenshots/walicont.webp",
    mobilePath: "/screenshots/walicont-mobile.webp",
  },
  {
    id: "atif-solutions",
    name: "Atif Solutions",
    url: "https://atifsolutionsca.com",
    displayUrl: "atifsolutionsca.com",
    industry: "Software development",
    description:
      "A Toronto studio gives prospective clients two ways in. Explore past software projects or start a conversation about a new one.",
    detail:
      "The list of apps, websites and internal tools moves above the headline on smaller screens. Both project links stay together so a visitor can compare options.",
    screenshotPath: "/screenshots/atifsolutions.webp",
    mobilePath: "/screenshots/atifsolutions-mobile.webp",
  },
  {
    id: "whjitti",
    name: "Whjitti",
    url: "https://whjitti.com",
    displayUrl: "whjitti.com",
    industry: "Government document services",
    description:
      "Arabic navigation guides individuals and businesses to the right paperwork service, with a direct way to ask for help.",
    detail:
      "The right-to-left layout carries through to the navigation, service list and contact actions. On a phone, the services stack in reading order.",
    screenshotPath: "/screenshots/whjitti.webp",
    mobilePath: "/screenshots/whjitti-mobile.webp",
  },
];
