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
import { fdate, today } from "../lib/format";

const ENQUIRY_STATUS = ["new", "visited", "applied", "converted", "lost"];

export default function Residents() {
  const [tab, setTab] = useState("residents");
  const [dialog, setDialog] = useState(null);
  const residents = useFetch("/residents/residents/");
  const enquiries = useFetch("/residents/enquiries/");
  const occupancy = useFetch("/residents/occupancy/");
  const run = useAction();
  const close = () => setDialog(null);
  const refresh = () => { residents.reload(); occupancy.reload(); };
  const vacant = (occupancy.data?.buildings ?? []).flatMap((b) =>
    b.rooms.flatMap((r) => r.beds.filter((x) => x.state === "vacant").map((x) => ({ value: x.id, label: `${b.name} · Room ${r.number} · Bed ${x.label}` }))));
  const bedField = { name: "bed", label: "Bed", type: "select", options: vacant, required: true, hint: vacant.length ? undefined : "No vacant beds. Add rooms first." };
  const post = (path, ok) => run(async () => { await api.post(path); refresh(); }, ok);

  const residentColumns = [
    { header: "Resident", render: (r) => <><strong>{r.full_name}</strong><small>{r.phone}</small></> },
    { header: "Guardian", render: (r) => (r.guardian_name ? <>{r.guardian_name}<small>{r.guardian_phone}</small></> : "—") },
    { header: "Bed", render: (r) => (r.admission
      ? <>{r.admission.bed}<small><Badge tone={r.admission.status === "active" ? "core" : "next"}>{r.admission.status}</Badge></small></>
      : <span className="muted">Not admitted</span>) },
    { header: "", align: "right", render: (r) => {
      const a = r.admission;
      return (
        <div className="row-actions">
          {!a && <Button size="sm" onClick={() => setDialog({ type: "admit", target: r })}>Admit</Button>}
          {a?.status === "reserved" && <Button size="sm" onClick={() => post(`/residents/admissions/${a.id}/activate/`, "Moved in.")}>Move in</Button>}
          {a?.status === "reserved" && <Button size="sm" variant="ghost" onClick={() => setDialog({ type: "end", target: r })}>Cancel</Button>}
          {a?.status === "active" && <Button size="sm" variant="ghost" onClick={() => setDialog({ type: "transfer", target: r })}>Transfer</Button>}
          {a?.status === "active" && <Button size="sm" variant="ghost" onClick={() => setDialog({ type: "end", target: r })}>Move out</Button>}
        </div>
      );
    } },
  ];

  const enquiryColumns = [
    { header: "Name", render: (e) => <><strong>{e.name}</strong><small>{e.phone}</small></> },
    { header: "Notes", render: (e) => e.notes || "—" },
    { header: "Follow up", render: (e) => fdate(e.follow_up_date) },
    { header: "Status", render: (e) => (
      <select className="mini" value={e.status} aria-label={`Status for ${e.name}`}
        onChange={(ev) => run(async () => { await api.patch(`/residents/enquiries/${e.id}/`, { status: ev.target.value }); enquiries.reload(); })}>
        {ENQUIRY_STATUS.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
      </select>) },
    { header: "", align: "right", render: (e) => e.status !== "converted" && (
      <Button size="sm" variant="ghost" onClick={() => run(async () => { await api.post(`/residents/enquiries/${e.id}/convert/`); enquiries.reload(); residents.reload(); }, "Resident created. Admit them from the Residents tab.")}>Convert to resident</Button>) },
  ];

  const target = dialog?.target;
  return (
    <>
      <div className="page-head">
        <div><h1>Residents</h1><p className="lead">From first enquiry to move-out, in one record.</p></div>
        <div className="page-actions">
          {tab === "residents"
            ? <Button onClick={() => setDialog({ type: "resident" })}><Plus size={16} />Add resident</Button>
            : <Button onClick={() => setDialog({ type: "enquiry" })}><Plus size={16} />Add enquiry</Button>}
        </div>
      </div>
      <div className="tabs">
        {[["residents", "Residents"], ["enquiries", "Enquiries"]].map(([id, label]) => (
          <button key={id} className="tab" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      {tab === "residents" ? (
        <DataTable columns={residentColumns} rows={residents.data} loading={residents.loading} error={residents.error} onRetry={residents.reload}
          empty={<EmptyState icon="users" title="No residents yet">Add a resident, or convert an enquiry into one.</EmptyState>} />
      ) : (
        <DataTable columns={enquiryColumns} rows={enquiries.data} loading={enquiries.loading} error={enquiries.error} onRetry={enquiries.reload}
          empty={<EmptyState icon="search" title="No enquiries yet">Record each enquiry so nothing gets lost between a visit and an admission.</EmptyState>} />
      )}

      <FormDialog open={dialog?.type === "resident"} onClose={close} title="Add a resident" submitLabel="Add resident" success="Resident added."
        fields={[
          { name: "full_name", label: "Full name", required: true },
          { name: "phone", label: "Phone", required: true, type: "tel" },
          { name: "email", label: "Email", type: "email", optional: true },
          { name: "guardian_name", label: "Guardian name", optional: true },
          { name: "guardian_phone", label: "Guardian phone", type: "tel", optional: true },
        ]}
        onSubmit={async (v) => { await api.post("/residents/residents/", v); residents.reload(); }} />
      <FormDialog open={dialog?.type === "enquiry"} onClose={close} title="Add an enquiry" submitLabel="Add enquiry" success="Enquiry added."
        initial={{ status: "new" }}
        fields={[
          { name: "name", label: "Name", required: true },
          { name: "phone", label: "Phone", required: true, type: "tel" },
          { name: "notes", label: "Notes", type: "textarea", optional: true },
          { name: "follow_up_date", label: "Follow up on", type: "date", optional: true },
        ]}
        onSubmit={async (v) => { await api.post("/residents/enquiries/", { ...v, follow_up_date: v.follow_up_date || null }); enquiries.reload(); }} />
      <FormDialog open={dialog?.type === "admit"} onClose={close} title={`Admit ${target?.full_name ?? ""}`} submitLabel="Admit" success="Resident admitted."
        initial={{ status: "active", start_date: today() }}
        fields={[
          bedField,
          { name: "status", label: "Admission", type: "select", required: true, options: [{ value: "active", label: "Move in now" }, { value: "reserved", label: "Reserve the bed" }] },
          { name: "start_date", label: "Start date", type: "date", required: true },
          { name: "monthly_rent", label: "Monthly rent (NPR)", type: "number", min: "0", step: "0.01", optional: true, hint: "Leave empty to use the room’s rent." },
        ]}
        onSubmit={async (v) => {
          const body = { resident: target.id, bed: v.bed, start_date: v.start_date };
          if (v.monthly_rent) body.monthly_rent = v.monthly_rent;
          const a = await api.post("/residents/admissions/", body);
          if (v.status === "active") await api.post(`/residents/admissions/${a.id}/activate/`);
          refresh();
        }} />
      <FormDialog open={dialog?.type === "transfer"} onClose={close} title={`Transfer ${target?.full_name ?? ""}`} submitLabel="Transfer" success="Bed changed."
        fields={[bedField]}
        onSubmit={async (v) => { await api.post(`/residents/admissions/${target.admission.id}/transfer/`, { bed: v.bed }); refresh(); }} />
      <FormDialog open={dialog?.type === "end"} onClose={close} title={target?.admission?.status === "reserved" ? "Cancel reservation?" : "Move out?"} submitLabel="Confirm" success="Done."
        intro={`${target?.full_name ?? "This resident"}’s bed will become free. Their billing history is kept.`} fields={[]}
        onSubmit={async () => { await api.post(`/residents/admissions/${target.admission.id}/end/`); refresh(); }} />
    </>
  );
}
