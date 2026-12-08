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

const ROLES = [["manager", "Manager"], ["warden", "Warden"], ["accountant", "Accountant"], ["cook", "Cook"], ["maintenance", "Maintenance staff"]];

export default function Staff() {
  const { user } = useAuth();
  const isOwner = user.role === "owner";
  const staff = useFetch("/staff/");
  const run = useAction();
  const [open, setOpen] = useState(false);

  const columns = [
    { header: "Name", render: (s) => <><strong>{s.full_name}</strong><small>{s.email}</small></> },
    { header: "Phone", render: (s) => s.phone },
    { header: "Role", render: (s) => ROLES.find(([v]) => v === s.role)?.[1] ?? s.role },
    { header: "Status", render: (s) => (s.is_active ? <Badge tone="core">Active</Badge> : <Badge tone="planned">Deactivated</Badge>) },
    { header: "", align: "right", render: (s) => isOwner && (
      <Button size="sm" variant="ghost" onClick={() => run(async () => { await api.patch(`/staff/${s.id}/`, { is_active: !s.is_active }); staff.reload(); }, s.is_active ? "Account deactivated." : "Account reactivated.")}>
        {s.is_active ? "Deactivate" : "Reactivate"}
      </Button>) },
  ];

  return (
    <>
      <div className="page-head">
        <div><h1>Staff</h1><p className="lead">Each person sees only the modules their role needs.</p></div>
        {isOwner && <div className="page-actions"><Button onClick={() => setOpen(true)}><Plus size={16} />Add staff member</Button></div>}
      </div>
      <DataTable columns={columns} rows={staff.data} loading={staff.loading} error={staff.error} onRetry={staff.reload}
        empty={<EmptyState icon="shield" title="No staff accounts yet">{isOwner ? "Add your manager, wardens, accountant, cook and maintenance staff." : "The owner has not added staff yet."}</EmptyState>} />
      <FormDialog open={open} onClose={() => setOpen(false)} title="Add a staff member" submitLabel="Create account" success="Staff account created."
        initial={{ role: "warden" }}
        fields={[
          { name: "full_name", label: "Full name", required: true },
          { name: "phone", label: "Mobile number", type: "tel", required: true, hint: "They log in with this number." },
          { name: "email", label: "Email", type: "email", optional: true },
          { name: "role", label: "Role", type: "select", required: true, options: ROLES.map(([value, label]) => ({ value, label })) },
          { name: "password", label: "Temporary password", type: "password", required: true, minLength: 8 },
        ]}
        onSubmit={async (v) => { await api.post("/staff/", v); staff.reload(); }} />
    </>
  );
}
