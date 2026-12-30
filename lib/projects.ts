export type Project = {
  id: string;
  name: string;
  url: string;
  displayUrl: string;
  description: string;
  screenshotPath: string;
};

export const projects: Project[] = [
  {
    id: "atif-solutions",
    name: "Atif Solutions",
    url: "https://atifsolutionsca.com",
    displayUrl: "atifsolutionsca.com",
    description:
      "A Toronto studio lays out its mobile, web and software services alongside links to its work and client list.",
    screenshotPath: "/screenshots/atifsolutions.png",
  },
  {
    id: "zahelle",
    name: "Zahelle",
    url: "https://zahelle.com",
    displayUrl: "zahelle.com",
    description:
      "An English and French collection site pairs close-up product photography with the story behind a cotton towel line.",
    screenshotPath: "/screenshots/zahelle.png",
  },
  {
    id: "walicont",
    name: "Walicont",
    url: "https://walicont.com",
    displayUrl: "walicont.com",
    description:
      "A mechanical contractor presents its HVAC and industrial projects in Saudi Arabia and invites visitors to request a consultation.",
    screenshotPath: "/screenshots/walicont.png",
  },
  {
    id: "whjitti",
    name: "Whjitti",
    url: "https://whjitti.com",
    displayUrl: "whjitti.com",
    description:
      "An Arabic-language site with right-to-left navigation for people and businesses looking for help with government paperwork.",
    screenshotPath: "/screenshots/whjitti.png",
  },
];
