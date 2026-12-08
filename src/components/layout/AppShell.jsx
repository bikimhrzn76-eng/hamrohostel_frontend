import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ChevronDown, LogOut } from "lucide-react";
import { useAuth } from "../../auth";
import { Icon } from "../Icon";
import { Logo } from "../Logo";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Dropdown } from "../ui/Dropdown";
import { Modal } from "../ui/Modal";
import { useToast } from "../ui/Toast";
import "./AppShell.css";

const ROLE = {
  super_admin: "Platform super admin", owner: "Hostel owner", manager: "Hostel manager", warden: "Warden",
  accountant: "Accountant", cook: "Cook", maintenance: "Maintenance staff", resident: "Resident", guardian: "Guardian", seeker: "Hostel seeker",
};

/** Sidebar + topbar for every signed-in screen. modules: [{ to?, end?, icon, label }] (no `to` means coming soon). */
export function AppShell({ modules, children }) {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const org = user.organization;
  const initials = user.full_name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  async function leave() {
    await logout();
    toast.success("You’ve been logged out.");
    navigate("/");
  }

  return (
    <div className="app">
      <aside className="side">
        <Logo light size={26} />
        <nav aria-label="Modules">
          {modules.map((m) =>
            m.to ? (
              <NavLink key={m.label} to={m.to} end={m.end}><Icon name={m.icon} size={18} />{m.label}</NavLink>
            ) : (
              <span key={m.label} className="soon" aria-disabled="true"><Icon name={m.icon} size={18} />{m.label}<em>Soon</em></span>
            ),
          )}
        </nav>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <div>
            <strong>{org ? org.name : "Platform administration"}</strong>
            <small>{org ? org.city : "HamroHostel"}</small>
          </div>
          <Dropdown trigger={<><span className="avatar" aria-hidden="true">{initials}</span><span className="who">{user.full_name}</span><ChevronDown size={16} /></>}>
            <div className="dd-head">
              <strong>{user.full_name}</strong>
              <small>{user.email ?? user.phone}</small>
              <Badge tone="core">{ROLE[user.role] ?? user.role}</Badge>
            </div>
            <button className="dd-item" role="menuitem" onClick={() => setConfirming(true)}><LogOut size={16} />Log out</button>
          </Dropdown>
        </header>
        <main className="content">{children}</main>
      </div>
      <Modal open={confirming} onClose={() => setConfirming(false)} title="Log out of HamroHostel?"
        actions={<><Button variant="ghost" onClick={() => setConfirming(false)}>Cancel</Button><Button variant="navy" onClick={leave}>Log out</Button></>}>
        You will need to log in again to see your workspace.
      </Modal>
    </div>
  );
}
