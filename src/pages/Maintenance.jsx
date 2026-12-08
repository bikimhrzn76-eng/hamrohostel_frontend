import { useState } from "react";
import { Plus } from "lucide-react";
import { useAuth } from "../auth";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { DataTable } from "../components/ui/DataTable";
import { EmptyState } from "../components/ui/EmptyState";
import { FormDialog } from "../components/ui/FormDialog";
import { useAction } from "../hooks/useAction";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { fdate, money } from "../lib/format";
import { can } from "../lib/roles";

const PRIORITY_TONE = { high: "danger", normal: "neutral", low: "planned" };
const STATUS_TONE = { open: "next", in_progress: "core", done: "planned" };
const FLAG = { service_overdue: ["danger", "Service overdue"], service_soon: ["next", "Service due soon"], warranty_expiring: ["next", "Warranty ending"] };

export default function Maintenance() {
  const { user } = useAuth();
  const canManage = can(user, ["manager", "warden"]);
  const [tab, setTab] = useState("tickets");
  const [dialog, setDialog] = useState(null);
  const tickets = useFetch("/maintenance/tickets/");
  const assets = useFetch(canManage || tab === "assets" ? "/maintenance/assets/" : null);
  const staff = useFetch(can(user, ["manager"]) ? "/staff/" : null);
  const run = useAction();
  const close = () => setDialog(null);
  const assetOptions = (assets.data ?? []).map((a) => ({ value: a.id, label: a.name }));
  const technicians = (staff.data ?? []).filter((s) => s.role === "maintenance" && s.is_active).map((s) => ({ value: s.id, label: s.full_name }));
  const target = dialog?.target;

  const ticketColumns = [
    { header: "Ticket", render: (t) => <><strong>{t.title}</strong>{t.description && <small>{t.description}</small>}</> },
    { header: "Priority", render: (t) => <Badge tone={PRIORITY_TONE[t.priority]}>{t.priority}</Badge> },
    { header: "Status", render: (t) => <Badge tone={STATUS_TONE[t.status]}>{t.status.replace("_", " ")}</Badge> },
    { header: "Asset", render: (t) => t.asset_name ?? "—" },
    { header: "Assigned", render: (t) => t.assigned_name ?? "—" },
    { header: "Cost", align: "right", render: (t) => (t.cost ? money(t.cost) : "—") },
    { header: "", align: "right", render: (t) => (
      <div className="row-actions">
        {t.status === "open" && <Button size="sm" variant="ghost" onClick={() => run(async () => { await api.post(`/maintenance/tickets/${t.id}/start/`); tickets.reload(); }, "Work started.")}>Start</Button>}
        {t.status !== "done" && <Button size="sm" onClick={() => setDialog({ type: "complete", target: t })}>Complete</Button>}
      </div>) },
  ];
  const assetColumns = [
    { header: "Asset", render: (a) => <><strong>{a.name}</strong><small>{a.location}</small></> },
    { header: "Warranty until", render: (a) => fdate(a.warranty_until) },
    { header: "Last service", render: (a) => fdate(a.last_service_on) },
    { header: "Next service", render: (a) => <>{fdate(a.next_service_on)}{a.flags.map((f) => <small key={f}><Badge tone={FLAG[f][0]}>{FLAG[f][1]}</Badge></small>)}</> },
    { header: "Interval", align: "right", render: (a) => (a.service_interval_days ? `${a.service_interval_days} days` : "—") },
  ];

  return (
    <>
      <div className="page-head">
        <div><h1>Maintenance</h1><p className="lead">Repair tickets and the assets behind them, with service reminders.</p></div>
        <div className="page-actions">
          {tab === "tickets"
            ? <Button onClick={() => setDialog({ type: "ticket" })}><Plus size={16} />New ticket</Button>
            : canManage && <Button onClick={() => setDialog({ type: "asset" })}><Plus size={16} />Add asset</Button>}
        </div>
      </div>
      <div className="tabs">
        {[["tickets", "Tickets"], ["assets", "Assets"]].map(([id, label]) => <button key={id} className="tab" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>)}
      </div>
      {tab === "tickets" ? (
        <DataTable columns={ticketColumns} rows={tickets.data} loading={tickets.loading} error={tickets.error} onRetry={tickets.reload}
          empty={<EmptyState icon="wrench" title="No tickets">Report a fault and it becomes a ticket with an owner and a status.</EmptyState>} />
      ) : (
        <DataTable columns={assetColumns} rows={assets.data} loading={assets.loading} error={assets.error} onRetry={assets.reload}
          empty={<EmptyState icon="box" title="No assets yet">Add pumps, geysers, generators and other equipment to track warranties and service dates.</EmptyState>} />
      )}

      <FormDialog open={dialog?.type === "ticket"} onClose={close} title="New maintenance ticket" submitLabel="Create ticket" success="Ticket created."
        initial={{ priority: "normal" }}
        fields={[
          { name: "title", label: "What needs fixing?", required: true },
          { name: "description", label: "Details", type: "textarea", optional: true },
          { name: "priority", label: "Priority", type: "select", required: true, options: [{ value: "low", label: "Low" }, { value: "normal", label: "Normal" }, { value: "high", label: "High" }] },
          ...(assetOptions.length ? [{ name: "asset", label: "Asset", type: "select", options: assetOptions, optional: true }] : []),
          ...(technicians.length ? [{ name: "assigned_to", label: "Assign to", type: "select", options: technicians, optional: true }] : []),
        ]}
        onSubmit={async (v) => { await api.post("/maintenance/tickets/", v); tickets.reload(); }} />
      <FormDialog open={dialog?.type === "complete"} onClose={close} title="Complete this ticket" submitLabel="Mark done" success="Ticket completed."
        intro={target?.asset_name ? `This counts as a service for ${target.asset_name} and resets its next service date.` : undefined}
        fields={[{ name: "cost", label: "Repair cost (NPR)", type: "number", min: "0", step: "0.01", optional: true }]}
        onSubmit={async (v) => { await api.post(`/maintenance/tickets/${target.id}/complete/`, v); tickets.reload(); assets.reload(); }} />
      <FormDialog open={dialog?.type === "asset"} onClose={close} title="Add an asset" submitLabel="Add asset" success="Asset added."
        fields={[
          { name: "name", label: "Asset name", required: true, placeholder: "Water pump" },
          { name: "location", label: "Location", optional: true },
          { name: "purchased_on", label: "Purchased on", type: "date", optional: true },
          { name: "warranty_until", label: "Warranty until", type: "date", optional: true },
          { name: "service_interval_days", label: "Service every (days)", type: "number", min: "1", optional: true },
          { name: "last_service_on", label: "Last serviced on", type: "date", optional: true },
        ]}
        onSubmit={async (v) => {
          const body = Object.fromEntries(Object.entries(v).filter(([, x]) => x !== ""));
          await api.post("/maintenance/assets/", body);
          assets.reload();
        }} />
    </>
  );
}
