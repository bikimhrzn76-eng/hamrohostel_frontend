import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth";
import { AppShell } from "./components/layout/AppShell";
import { navFor } from "./lib/modules";
import AdminDashboard from "./pages/AdminDashboard";
import Billing from "./pages/Billing";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Maintenance from "./pages/Maintenance";
import Meals from "./pages/Meals";
import Overview from "./pages/Overview";
import Residents from "./pages/Residents";
import Signup from "./pages/Signup";
import Staff from "./pages/Staff";
import Structure from "./pages/Structure";
import Visitors from "./pages/Visitors";

function Gate({ need, children }) {
  const { user, ready } = useAuth();
  if (!ready) return <div className="splash" role="status"><span className="spin" />Loading…</div>;
  if (need === "user" && !user) return <Navigate to="/login" replace />;
  if (need === "guest" && user) return <Navigate to="/app" replace />;
  return children;
}

// Platform admins get their own screen; everyone else gets the hostel workspace. The API enforces roles on the server too.
function Workspace() {
  const { user } = useAuth();
  if (user.role === "super_admin") return <AdminDashboard />;
  return <AppShell modules={navFor(user)}><Outlet /></AppShell>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Gate need="guest"><Login /></Gate>} />
      <Route path="/signup" element={<Gate need="guest"><Signup /></Gate>} />
      <Route path="/app" element={<Gate need="user"><Workspace /></Gate>}>
        <Route index element={<Overview />} />
        <Route path="structure" element={<Structure />} />
        <Route path="residents" element={<Residents />} />
        <Route path="billing" element={<Billing />} />
        <Route path="visitors" element={<Visitors />} />
        <Route path="meals" element={<Meals />} />
        <Route path="maintenance" element={<Maintenance />} />
        <Route path="staff" element={<Staff />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
