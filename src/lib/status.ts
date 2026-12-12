export const STATUSES = [
  { value: "enquire", label: "Ask for availability" },
  { value: "available", label: "In stock" },
  { value: "out_of_stock", label: "Out of stock" },
  { value: "coming_soon", label: "Coming soon" },
] as const;
export type Status = (typeof STATUSES)[number]["value"];
