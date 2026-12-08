import { useState } from "react";
import { Plus } from "lucide-react";
import { useAuth } from "../auth";
import { Button } from "../components/ui/Button";
import { DataTable } from "../components/ui/DataTable";
import { EmptyState } from "../components/ui/EmptyState";
import { FormDialog } from "../components/ui/FormDialog";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { money } from "../lib/format";
import { can } from "../lib/roles";

export default function Structure() {
  const { user } = useAuth();
  const writable = can(user, ["manager"]);
  const rooms = useFetch("/structure/rooms/");
  const buildings = useFetch("/structure/buildings/");
  const [dialog, setDialog] = useState(null);
  const close = () => setDialog(null);
  const refresh = () => { rooms.reload(); buildings.reload(); };
  const buildingOptions = (buildings.data ?? []).map((b) => ({ value: b.id, label: b.name }));

  const columns = [
    { header: "Building", render: (r) => <strong>{r.building_name}</strong> },
    { header: "Room", render: (r) => r.number },
    { header: "Floor", render: (r) => r.floor },
    { header: "Monthly rent", render: (r) => money(r.monthly_rent) },
    { header: "Beds", render: (r) => r.bed_count },
  ];

  return (
    <>
      <div className="page-head">
        <div><h1>Rooms and beds</h1><p className="lead">Set up your buildings and rooms. Beds are created with each room.</p></div>
        {writable && (
          <div className="page-actions">
            <Button variant="ghost" onClick={() => setDialog("building")}><Plus size={16} />Add building</Button>
            <Button onClick={() => setDialog("room")} disabled={!buildingOptions.length}><Plus size={16} />Add room</Button>
          </div>
        )}
      </div>
      <DataTable columns={columns} rows={rooms.data} loading={rooms.loading} error={rooms.error} onRetry={rooms.reload}
        empty={<EmptyState icon="bed" title="No rooms yet">{writable ? "Add a building first, then add its rooms." : "Your manager has not added any rooms yet."}</EmptyState>} />

      <FormDialog open={dialog === "building"} onClose={close} title="Add a building" submitLabel="Add building" success="Building added."
        fields={[{ name: "name", label: "Building name", required: true, placeholder: "Block A" }]}
        onSubmit={async (v) => { await api.post("/structure/buildings/", v); refresh(); }} />
      <FormDialog open={dialog === "room"} onClose={close} title="Add a room" submitLabel="Add room" success="Room added."
        initial={{ floor: 1, beds_to_add: 2 }}
        fields={[
          { name: "building", label: "Building", type: "select", options: buildingOptions, required: true },
          { name: "number", label: "Room number", required: true, placeholder: "101" },
          { name: "floor", label: "Floor", type: "number", min: "0", required: true },
          { name: "monthly_rent", label: "Monthly rent per bed (NPR)", type: "number", min: "0", step: "0.01", required: true },
          { name: "beds_to_add", label: "Number of beds", type: "number", min: "1", max: "12", required: true },
        ]}
        onSubmit={async (v) => { await api.post("/structure/rooms/", v); refresh(); }} />
    </>
  );
}
