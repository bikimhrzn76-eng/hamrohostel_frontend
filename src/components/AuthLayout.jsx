import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import "./AuthLayout.css";

const POINTS = [
  "Rooms, beds and residents in one record.",
  "Rent and deposits kept as a clear ledger.",
  "Wardens, cooks and guardians each see only what they need.",
];

export function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <div className="auth">
      <aside className="auth-side">
        <Link to="/" aria-label="HamroHostel home"><Logo light /></Link>
        <div className="auth-pitch">
          <h2>Know every bed, every bill and every meal.</h2>
          <ul>{POINTS.map((p) => <li key={p}><span className="tick"><Icon name="check" size={14} /></span>{p}</li>)}</ul>
        </div>
        <small>The Smarter Way to Manage Hostel Living.</small>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <Link to="/" className="mobile-logo" aria-label="HamroHostel home"><Logo /></Link>
          <h1>{title}</h1>
          <p className="sub">{subtitle}</p>
          {children}
          <p className="switch">{footer}</p>
        </div>
      </main>
    </div>
  );
}
