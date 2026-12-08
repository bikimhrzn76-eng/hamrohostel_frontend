import { useState } from "react";
import { Plus } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { DataTable } from "../components/ui/DataTable";
import { EmptyState } from "../components/ui/EmptyState";
import { FormDialog } from "../components/ui/FormDialog";
import { useAction } from "../hooks/useAction";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { ftime } from "../lib/format";

const LEAVE_TONE = { pending: "next", approved: "core", rejected: "planned", returned: "neutral" };

export default function Visitors() {
  const [tab, setTab] = useState("visitors");
  const [dialog, setDialog] = useState(null);
  const visitors = useFetch("/operations/visitors/");
  const leave = useFetch("/operations/leave/");
  const residents = useFetch("/residents/residents/?active=1");
  const run = useAction();
  const close = () => setDialog(null);
  const residentField = { name: "resident", label: "Resident", type: "select", required: true, options: (residents.data ?? []).map((r) => ({ value: r.id, label: r.full_name })) };
  const act = (list, path, ok) => run(async () => { await api.post(path); list.reload(); }, ok);

  const visitorColumns = [
    { header: "Visitor", render: (v) => <><strong>{v.visitor_name}</strong><small>{v.phone}</small></> },
    { header: "Visiting", render: (v) => v.resident_name },
    { header: "Purpose", render: (v) => v.purpose || "—" },
    { header: "In", render: (v) => ftime(v.checked_in_at) },
    { header: "Out", render: (v) => (v.inside ? <Badge tone="next">Inside</Badge> : ftime(v.checked_out_at)) },
    { header: "", align: "right", render: (v) => v.inside && <Button size="sm" variant="ghost" onClick={() => act(visitors, `/operations/visitors/${v.id}/check_out/`, "Checked out.")}>Check out</Button> },
  ];
  const leaveColumns = [
    { header: "Resident", render: (l) => <strong>{l.resident_name}</strong> },
    { header: "Reason", render: (l) => l.reason },
    { header: "Leaves", render: (l) => ftime(l.leave_from) },
    { header: "Expected back", render: (l) => ftime(l.expected_return) },
    { header: "Status", render: (l) => <><Badge tone={LEAVE_TONE[l.status]}>{l.status}</Badge>{l.overdue && <> <Badge tone="danger">Overdue</Badge></>}</> },
    { header: "", align: "right", render: (l) => (
      <div className="row-actions">
        {l.status === "pending" && <Button size="sm" onClick={() => act(leave, `/operations/leave/${l.id}/approve/`, "Leave approved.")}>Approve</Button>}
        {l.status === "pending" && <Button size="sm" variant="ghost" onClick={() => act(leave, `/operations/leave/${l.id}/reject/`, "Leave rejected.")}>Reject</Button>}
        {l.status === "approved" && <Button size="sm" variant="ghost" onClick={() => act(leave, `/operations/leave/${l.id}/mark_returned/`, "Marked as returned.")}>Mark returned</Button>}
      </div>) },
  ];

  return (
    <>
      <div className="page-head">
        <div><h1>Visitors and leave</h1><p className="lead">Know who is inside, who is out, and who is overdue.</p></div>
        <div className="page-actions">
          {tab === "visitors"
            ? <Button onClick={() => setDialog("visitor")}><Plus size={16} />Check in visitor</Button>
            : <Button onClick={() => setDialog("leave")}><Plus size={16} />New leave request</Button>}
        </div>
      </div>
      <div className="tabs">
        {[["visitors", "Visitors"], ["leave", "Leave requests"]].map(([id, label]) => (
          <button key={id} className="tab" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      {tab === "visitors" ? (
        <DataTable columns={visitorColumns} rows={visitors.data} loading={visitors.loading} error={visitors.error} onRetry={visitors.reload}
          empty={<EmptyState icon="door" title="No visitors recorded">Check visitors in at the gate and they will appear here.</EmptyState>} />
      ) : (
        <DataTable columns={leaveColumns} rows={leave.data} loading={leave.loading} error={leave.error} onRetry={leave.reload}
          empty={<EmptyState icon="clipboard" title="No leave requests">Requests you record will appear here, with overdue returns flagged.</EmptyState>} />
      )}
      <FormDialog open={dialog === "visitor"} onClose={close} title="Check in a visitor" submitLabel="Check in" success="Visitor checked in."
        fields={[
          { ...residentField, label: "Visiting" },
          { name: "visitor_name", label: "Visitor name", required: true },
          { name: "phone", label: "Phone", type: "tel", optional: true },
          { name: "purpose", label: "Purpose", optional: true },
        ]}
        onSubmit={async (v) => { await api.post("/operations/visitors/", v); visitors.reload(); }} />
      <FormDialog open={dialog === "leave"} onClose={close} title="New leave request" submitLabel="Create request" success="Leave request created."
        fields={[
          residentField,
          { name: "reason", label: "Reason", required: true },
          { name: "leave_from", label: "Leaving", type: "datetime-local", required: true },
          { name: "expected_return", label: "Expected back", type: "datetime-local", required: true },
        ]}
        onSubmit={async (v) => { await api.post("/operations/leave/", v); leave.reload(); }} />
    </>
  );
}
