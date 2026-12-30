export const options = [
  {
    id: "pages",
    label: "Separate pages for my services",
    detail: "multiple pages",
    tier: 1,
  },
  {
    id: "editor",
    label: "An editor for text and photos",
    detail: "a content editor",
    tier: 1,
  },
  { id: "analytics", label: "Visitor analytics", detail: "analytics", tier: 1 },
  {
    id: "chat",
    label: "A chatbot for questions or bookings",
    detail: "a chatbot",
    tier: 2,
  },
  {
    id: "accounts",
    label: "Sign-in for customers",
    detail: "customer accounts",
    tier: 2,
  },
] as const;

export function getScope(ids: string[]) {
  const selected = options.filter((option) => ids.includes(option.id));
  const tier = Math.max(0, ...selected.map((option) => option.tier));
  return { tier, selected };
}
