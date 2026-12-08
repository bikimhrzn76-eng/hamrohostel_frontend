import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import { Button } from "../components/ui/Button";
import { EmptyState, Skeleton } from "../components/ui/EmptyState";
import { useFetch } from "../hooks/useFetch";
import { money, today } from "../lib/format";
import { can } from "../lib/roles";

const CLS = { occupied: "o", reserved: "r", vacant: "v" };

function Board({ buildings }) {
  return buildings.map((b) => (
    <section className="occ" key={b.id}>
      <h3>{b.name}</h3>
      <div className="occ-rooms">
        {b.rooms.map((r) => (
          <div className="occ-room" key={r.id}>
            <span>Room {r.number}</span>
            <div className="beds">
              {r.beds.map((bed) => (
                <i key={bed.id} className={`bed ${CLS[bed.state]}`} style={{ animation: "none" }}
                  title={`Bed ${bed.label}: ${bed.state}${bed.resident ? ` (${bed.resident})` : ""}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  ));
}

export default function Overview() {
  const { user } = useAuth();
  const occupancy = useFetch("/residents/occupancy/");
  const finance = useFetch(can(user, ["manager", "accountant"]) ? "/finance/summary/" : null);
  const food = useFetch(can(user, ["manager", "warden", "cook"]) ? `/food/day/?date=${today()}` : null);
  const c = occupancy.data?.counts;
  const tiles = [["Total beds", c?.total], ["Occupied", c?.occupied], ["Vacant", c?.vacant], ["Reserved", c?.reserved]];
  if (finance.data) tiles.push(["Dues outstanding", money(finance.data.outstanding)], ["Collected this month", money(finance.data.collected_month)]);
  if (food.data) tiles.push(["Residents to feed today", food.data.residents]);
  const buildings = occupancy.data?.buildings ?? [];

  return (
    <>
      <h1>Welcome, {user.full_name.split(" ")[0]}</h1>
      <p className="lead">{user.organization?.name}: today at a glance.</p>
      <div className="kpis">
        {tiles.map(([label, value]) => <div className="kpi" key={label}><small>{label}</small><strong>{value ?? <Skeleton width="3rem" height="1.8rem" />}</strong></div>)}
      </div>
      {occupancy.error && <div className="alert" role="alert">{occupancy.error}</div>}
      {occupancy.data && (buildings.length ? (
        <>
          <ul className="occ-legend">
            <li><i className="bed o" style={{ animation: "none" }} />Occupied</li>
            <li><i className="bed r" style={{ animation: "none" }} />Reserved</li>
            <li><i className="bed v" style={{ animation: "none" }} />Vacant</li>
          </ul>
          <Board buildings={buildings} />
        </>
      ) : (
        <>
          <EmptyState icon="bed" title="No rooms or beds yet">Add your buildings and rooms to see occupancy, dues and meal counts here.</EmptyState>
          {can(user, ["manager"]) && <p><Button to="/app/structure">Set up rooms and beds</Button></p>}
        </>
      ))}
    </>
  );
}
