import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useAuth } from "../auth";
import { AppShell } from "../components/layout/AppShell";
import { api } from "../lib/api";
import { Button } from "../components/ui/Button";
import { EmptyState, Skeleton } from "../components/ui/EmptyState";
import "./AdminDashboard.css";

const MODULES = [
  { to: "/app", end: true, icon: "building", label: "Registered hostels" },
  { icon: "users", label: "Users" }, { icon: "wallet", label: "Plans and subscriptions" },
  { icon: "shield", label: "Verification queue" }, { icon: "clipboard", label: "Audit logs" }, { icon: "chat", label: "Support tickets" },
];
const PAGE_SIZE = 10;
const date = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function AdminDashboard() {
  const { user } = useAuth();
  const [overview, setOverview] = useState(null);
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [ordering, setOrdering] = useState("newest");
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { api.get("/admin/overview/").then(setOverview).catch(() => {}); }, [reload]);

  useEffect(() => {
    const timer = setTimeout(() => { setQuery(search.trim()); setPage(1); }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");
    api.get(`/admin/organizations/?${new URLSearchParams({ q: query, ordering, page })}`)
      .then((d) => alive && setData(d))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [query, ordering, page, reload]);

  const stats = [
    ["Registered hostels", overview?.hostels], ["New this week", overview?.hostels_7d], ["New in 30 days", overview?.hostels_30d],
    ["Cities", overview?.cities], ["Users", overview?.users],
  ];
  const rows = data?.results ?? [];
  const from = (page - 1) * PAGE_SIZE + 1;

  return (
    <AppShell modules={MODULES}>
      <h1>Registered hostels</h1>
      <p className="lead">Welcome, {user.full_name.split(" ")[0]}. Every hostel that has signed up appears here.</p>

      <div className="kpis five">
        {stats.map(([label, value]) => (
          <div className="kpi" key={label}><small>{label}</small><strong>{value ?? <Skeleton width="3rem" height="1.8rem" />}</strong></div>
        ))}
      </div>

      <div className="toolbar">
        <label className="search">
          <span className="sr-only">Search hostels</span>
          <Search size={18} />
          <input type="search" placeholder="Search by hostel, city or owner" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        <label>
          <span className="sr-only">Sort by</span>
          <select className="select" value={ordering} onChange={(e) => { setOrdering(e.target.value); setPage(1); }}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name (A to Z)</option>
          </select>
        </label>
      </div>

      {error ? (
        <div className="alert" role="alert">{error} <Button size="sm" variant="ghost" onClick={() => setReload((n) => n + 1)}>Try again</Button></div>
      ) : !loading && rows.length === 0 ? (
        <EmptyState icon="building" title={query ? `No hostels match “${query}”` : "No hostels registered yet"}>
          {query ? "Try a different hostel name, city or owner." : "New hostels will appear here as soon as an owner signs up."}
        </EmptyState>
      ) : (
        <div className="table-card">
          <div className="table-scroll">
            <table className="tbl">
              <caption className="sr-only">Registered hostels</caption>
              <thead><tr><th>Hostel</th><th>Owner</th><th>Users</th><th>Registered</th></tr></thead>
              <tbody>
                {loading
                  ? Array.from({ length: 5 }, (_, i) => <tr key={i}><td colSpan={4}><Skeleton height="1.4rem" /></td></tr>)
                  : rows.map((h) => (
                      <tr key={h.id}>
                        <td><span className="cell-main">{h.name}</span><span className="cell-sub">{h.city}</span></td>
                        <td>
                          {h.owner ? <><span className="cell-main">{h.owner.full_name}</span><span className="cell-sub">{h.owner.phone}{h.owner.email && ` · ${h.owner.email}`}</span></> : <span className="cell-sub">No owner</span>}
                        </td>
                        <td>{h.members}</td>
                        <td>{date(h.created_at)}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
          <div className="pager">
            <span>{data && rows.length ? `Showing ${from} to ${from + rows.length - 1} of ${data.count}` : "\u00a0"}</span>
            <div>
              <Button size="sm" variant="ghost" disabled={loading || !data?.previous} onClick={() => setPage((p) => p - 1)}><ChevronLeft size={16} />Previous</Button>
              <Button size="sm" variant="ghost" disabled={loading || !data?.next} onClick={() => setPage((p) => p + 1)}>Next<ChevronRight size={16} /></Button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
