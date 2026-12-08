import { useState } from "react";
import { X } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Field } from "../components/ui/Field";
import { FormDialog } from "../components/ui/FormDialog";
import { Skeleton } from "../components/ui/EmptyState";
import { useAction } from "../hooks/useAction";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { today } from "../lib/format";

const LABEL = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" };

function MealCard({ meal, date, onChange, onOptOut }) {
  const run = useAction();
  const [menu, setMenu] = useState(meal.menu);
  const [prepared, setPrepared] = useState(meal.prepared ?? "");
  const [leftover, setLeftover] = useState(meal.leftover ?? "");
  const save = () => run(async () => { await api.put("/food/day/", { date, meal: meal.meal, menu, prepared, leftover }); onChange(); }, `${LABEL[meal.meal]} saved.`);

  return (
    <section className="meal-card">
      <h3>{LABEL[meal.meal]}</h3>
      <p className="meal-count"><strong>{meal.expected}</strong> expected</p>
      {meal.opted_out.length > 0 && (
        <ul className="optouts" aria-label="Opted out">
          {meal.opted_out.map((o) => (
            <li key={o.id}>{o.name}
              <button aria-label={`Remove opt-out for ${o.name}`} onClick={() => run(async () => { await api.del(`/food/optouts/${o.id}/`); onChange(); })}><X size={12} /></button>
            </li>
          ))}
        </ul>
      )}
      <Field label="Menu" name={`menu-${meal.meal}`} value={menu} onChange={setMenu} placeholder="Dal bhat, tarkari, achar" optional />
      <div className="row">
        <Field label="Prepared" name={`prepared-${meal.meal}`} type="number" min="0" value={prepared} onChange={setPrepared} optional />
        <Field label="Leftover" name={`leftover-${meal.meal}`} type="number" min="0" value={leftover} onChange={setLeftover} optional />
      </div>
      <div className="meal-actions">
        <Button size="sm" variant="ghost" onClick={() => onOptOut(meal.meal)}>Opt out a resident</Button>
        <span>{meal.wastage_pct !== null && <Badge tone={meal.wastage_pct > 10 ? "danger" : "core"}>{meal.wastage_pct}% wasted</Badge>} <Button size="sm" onClick={save}>Save</Button></span>
      </div>
    </section>
  );
}

export default function Meals() {
  const [date, setDate] = useState(today());
  const [optMeal, setOptMeal] = useState(null);
  const day = useFetch(`/food/day/?date=${date}`);
  const summary = useFetch("/food/summary/");
  const residents = useFetch("/residents/residents/?active=1");
  const refresh = () => { day.reload(); summary.reload(); };

  return (
    <>
      <div className="page-head">
        <div><h1>Meals and kitchen</h1><p className="lead">Plan the headcount for each meal and track what gets wasted.</p></div>
        <div className="page-actions" style={{ alignItems: "flex-end" }}>
          <Field label="Day" name="day" type="date" value={date} onChange={(v) => v && setDate(v)} />
        </div>
      </div>
      <p className="muted">
        {summary.data?.wastage_pct != null
          ? `Over the last ${summary.data.days} days: ${summary.data.prepared} portions prepared, ${summary.data.leftover} left over (${summary.data.wastage_pct}% wasted).`
          : "Record portions prepared and leftover to see your waste rate here."}
      </p>
      {day.error && <div className="alert" role="alert">{day.error}</div>}
      <div className="meal-grid">
        {day.loading && !day.data
          ? [0, 1, 2].map((i) => <div className="meal-card" key={i}><Skeleton height="9rem" /></div>)
          : (day.data?.meals ?? []).map((m) => <MealCard key={`${date}-${m.meal}-${m.expected}-${m.prepared}-${m.leftover}`} meal={m} date={date} onChange={refresh} onOptOut={setOptMeal} />)}
      </div>
      <FormDialog open={!!optMeal} onClose={() => setOptMeal(null)} title={`Opt a resident out of ${optMeal ? LABEL[optMeal].toLowerCase() : ""}`} submitLabel="Opt out" success="Headcount updated."
        intro={`For ${date}. The expected headcount drops by one.`}
        fields={[{ name: "resident", label: "Resident", type: "select", required: true, options: (residents.data ?? []).map((r) => ({ value: r.id, label: r.full_name })) }]}
        onSubmit={async (v) => { await api.post("/food/optouts/", { resident: v.resident, date, meal: optMeal }); refresh(); }} />
    </>
  );
}
