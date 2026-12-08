import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../Icon";
import { Logo } from "../Logo";
import { Button } from "../ui/Button";
import "./Navbar.css";

export const NAV = [["features", "Features"], ["roles", "Who it’s for"], ["pricing", "Pricing"], ["security", "Security"], ["faq", "FAQ"]];

export function Navbar({ user, cta }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav">
      <div className="wrap nav">
        <Link to="/" aria-label="HamroHostel home"><Logo /></Link>
        <nav className={`nav-links${open ? " open" : ""}`} aria-label="Main">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          {!user && <Link to="/login">Log in</Link>}
          <Button to={cta.to}>{cta.label}</Button>
        </nav>
        <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
