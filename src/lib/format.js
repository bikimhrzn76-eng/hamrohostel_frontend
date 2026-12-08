export const money = (v) => `NPR ${Number(v ?? 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
export const fdate = (v) => (v ? new Date(v).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—");
export const fmonth = (v) => new Date(v).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
export const ftime = (v) => (v ? new Date(v).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—");
export const today = () => new Date().toLocaleDateString("sv-SE"); // YYYY-MM-DD in local time
