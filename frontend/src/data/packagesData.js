export const PLACEHOLDER_PACKAGES = [
  {
    id: "starter-basket",
    name: "Starter Basket",
    tagline: "Everyday staples for one or two people.",
    frequency: "weekly",
    installmentAmount: 5000,
    installments: 8,
    total: 40000,
    items: [
      { name: "Rice", quantity: "10 kg" },
      { name: "Beans", quantity: "5 kg" },
      { name: "Vegetable oil", quantity: "2 L" },
      { name: "Garri", quantity: "5 kg" },
      { name: "Seasoning and salt pack", quantity: "1 pack" },
    ],
  },
  {
    id: "family-staples",
    name: "Family Staples",
    tagline: "A full month of cooking for a household.",
    frequency: "weekly",
    installmentAmount: 9000,
    installments: 12,
    total: 108000,
    items: [
      { name: "Rice", quantity: "25 kg" },
      { name: "Beans", quantity: "10 kg" },
      { name: "Vegetable oil", quantity: "5 L" },
      { name: "Garri", quantity: "10 kg" },
      { name: "Spaghetti", quantity: "1 carton" },
      { name: "Tomato paste", quantity: "1 carton" },
    ],
  },
  {
    id: "festive-hamper",
    name: "Festive Hamper",
    tagline: "Save through the year, celebrate without stress.",
    frequency: "monthly",
    installmentAmount: 25000,
    installments: 6,
    total: 150000,
    items: [
      { name: "Rice", quantity: "25 kg" },
      { name: "Frozen chicken", quantity: "3 kg" },
      { name: "Vegetable oil", quantity: "5 L" },
      { name: "Semovita", quantity: "10 kg" },
      { name: "Spaghetti", quantity: "1 carton" },
      { name: "Seasoning and spice pack", quantity: "1 pack" },
    ],
  },
  {
    id: "student-pack",
    name: "Student Pack",
    tagline: "Low-cost basics for a term away from home.",
    frequency: "monthly",
    installmentAmount: 8000,
    installments: 4,
    total: 32000,
    items: [
      { name: "Instant noodles", quantity: "1 carton" },
      { name: "Rice", quantity: "5 kg" },
      { name: "Beans", quantity: "3 kg" },
      { name: "Garri", quantity: "3 kg" },
    ],
  },
];

export function getPlaceholderPackageById(id) {
  return PLACEHOLDER_PACKAGES.find((pkg) => pkg.id === id) ?? null;
}
