import { Link } from "react-router-dom";
import { Logo } from "../Logo";
import { NAV } from "./Navbar";
import "./Footer.css";

export function Footer({ user }) {
  return (
    <footer className="wrap footer">
      <div className="foot-brand">
        <Logo size={26} />
        <p>The Smarter Way to Manage Hostel Living.</p>
      </div>
      <nav aria-label="Footer">
        {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        {!user && <Link to="/login">Log in</Link>}
      </nav>
      <small>© 2026 HamroHostel. All rights reserved.</small>
    </footer>
  );
}
