const NAV = [
  { to: "/app", end: true, icon: "building", label: "Overview" },
  { to: "/app/structure", icon: "bed", label: "Rooms and beds", roles: ["manager", "warden"] },
  { to: "/app/residents", icon: "users", label: "Residents", roles: ["manager", "warden"] },
  { to: "/app/billing", icon: "wallet", label: "Billing and ledger", roles: ["manager", "accountant"] },
  { to: "/app/visitors", icon: "door", label: "Visitors and leave", roles: ["manager", "warden"] },
  { to: "/app/meals", icon: "meal", label: "Meals and kitchen", roles: ["manager", "warden", "cook"] },
  { to: "/app/maintenance", icon: "wrench", label: "Maintenance", roles: ["manager", "warden", "maintenance"] },
  { to: "/app/staff", icon: "shield", label: "Staff", roles: ["manager"] },
];
const SOON = [["sparkles", "Insights and AI assistant"], ["clipboard", "Inspections and quality"], ["store", "Marketplace"], ["heart", "Support centre"], ["chat", "Community"]];

/** Sidebar items for a user: the modules their role may use, plus the roadmap for owners. */
export function navFor(user) {
  const items = NAV.filter((n) => !n.roles || user.role === "owner" || n.roles.includes(user.role));
  return user.role === "owner" ? [...items, ...SOON.map(([icon, label]) => ({ icon, label }))] : items;
}
