import "./Logo.css";

export function Logo({ light = false, size = 30 }) {
  const ink = light ? "#fff" : "var(--navy)";
  return (
    <span className={`logo${light ? " light" : ""}`}>
      <svg width={size * 1.2} height={size} viewBox="0 0 48 40" aria-hidden="true">
        <path d="M5 19 24 5l19 14" fill="none" stroke={ink} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="21" y="11" width="3.6" height="3.6" rx=".8" fill="var(--amber)" />
        <rect x="26" y="11" width="3.6" height="3.6" rx=".8" fill="var(--amber)" />
        <circle cx="15" cy="22" r="3" fill={ink} />
        <rect x="12" y="25" width="24" height="5" rx="2.5" fill={ink} />
        <path d="M3 37c11-5 25-8 43-3" fill="none" stroke="var(--teal)" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="logo-word">Hamro<b>Hostel</b></span>
    </span>
  );
}
