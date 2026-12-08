import { useState } from "react";
import { Plus } from "lucide-react";
import { useAuth } from "../auth";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { DataTable } from "../components/ui/DataTable";
import { EmptyState, Skeleton } from "../components/ui/EmptyState";
import { FormDialog } from "../components/ui/FormDialog";
import { Modal } from "../components/ui/Modal";
import { useToast } from "../components/ui/Toast";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { fdate, fmonth, ftime, money, today } from "../lib/format";
import { can } from "../lib/roles";

const INVOICE_TONE = { paid: "core", partial: "next", open: "neutral", void: "planned" };
const METHODS = [["cash", "Cash"], ["bank", "Bank transfer"], ["esewa", "eSewa"], ["khalti", "Khalti"], ["other", "Other"]].map(([value, label]) => ({ value, label }));

export default function Billing() {
  const { user } = useAuth();
  const toast = useToast();
  const privileged = can(user, ["manager"]);
  const [tab, setTab] = useState("balances");
  const [dialog, setDialog] = useState(null);
  const [statementFor, setStatementFor] = useState(null);
  const summary = useFetch("/finance/summary/");
  const balances = useFetch("/finance/balances/");
  const invoices = useFetch(tab === "invoices" ? "/finance/invoices/" : null);
  const payments = useFetch(tab === "payments" ? "/finance/payments/" : null);
  const residents = useFetch("/residents/residents/");
  const statement = useFetch(statementFor ? `/finance/statement/${statementFor}/` : null);
  const close = () => setDialog(null);
  const refresh = () => { summary.reload(); balances.reload(); invoices.reload(); payments.reload(); };
  const residentOptions = (residents.data ?? []).map((r) => ({ value: r.id, label: r.full_name }));
  const target = dialog?.target;
  const amount = { name: "amount", label: "Amount (NPR)", type: "number", min: "0.01", step: "0.01", required: true };

  const balanceColumns = [
    { header: "Resident", render: (b) => <><strong>{b.name}</strong><small>{b.bed ?? "No active bed"}</small></> },
    { header: "Balance", align: "right", render: (b) => (Number(b.balance) > 0 ? <Badge tone="danger">{money(b.balance)} due</Badge> : Number(b.balance) < 0 ? <Badge tone="core">{money(-b.balance)} credit</Badge> : "Settled") },
    { header: "Deposit held", align: "right", render: (b) => money(b.deposit_held) },
    { header: "", align: "right", render: (b) => <Button size="sm" variant="ghost" onClick={() => setStatementFor(b.resident)}>Statement</Button> },
  ];
  const invoiceColumns = [
    { header: "Month", render: (i) => fmonth(i.period) },
    { header: "Resident", render: (i) => <strong>{i.resident_name}</strong> },
    { header: "Amount", align: "right", render: (i) => money(i.amount) },
    { header: "Paid", align: "right", render: (i) => money(i.paid) },
    { header: "Status", render: (i) => <Badge tone={INVOICE_TONE[i.status]}>{i.status}</Badge> },
    { header: "", align: "right", render: (i) => (
      <div className="row-actions">
        {(i.status === "open" || i.status === "partial") && <Button size="sm" onClick={() => setDialog({ type: "pay", target: i })}>Receive payment</Button>}
        {privileged && i.status === "open" && <Button size="sm" variant="ghost" onClick={() => setDialog({ type: "void", target: i })}>Void</Button>}
      </div>) },
  ];
  const paymentColumns = [
    { header: "Received", render: (p) => fdate(p.received_on) },
    { header: "Resident", render: (p) => <strong>{p.resident_name}</strong> },
    { header: "Method", render: (p) => <>{METHODS.find((m) => m.value === p.method)?.label}{p.reference && <small>{p.reference}</small>}</> },
    { header: "Amount", align: "right", render: (p) => money(p.amount) },
    { header: "Status", render: (p) => (p.reversed ? <Badge tone="planned">Reversed</Badge> : <Badge tone="core">Recorded</Badge>) },
    { header: "", align: "right", render: (p) => privileged && !p.reversed && <Button size="sm" variant="ghost" onClick={() => setDialog({ type: "reverse", target: p })}>Reverse</Button> },
  ];
  const statementColumns = [
    { header: "Date", render: (e) => ftime(e.date) },
    { header: "Description", render: (e) => e.description || e.kind },
    { header: "Amount", align: "right", render: (e) => money(e.amount) },
    { header: "Balance", align: "right", render: (e) => (e.balance === null ? "—" : money(e.balance)) },
  ];
  const stats = [["Dues outstanding", summary.data && money(summary.data.outstanding)], ["Collected this month", summary.data && money(summary.data.collected_month)], ["Residents with dues", summary.data?.residents_with_dues]];

  return (
    <>
      <div className="page-head">
        <div><h1>Billing and ledger</h1><p className="lead">Invoices, payments and deposits, kept as a ledger. Corrections are added, never overwritten.</p></div>
        <div className="page-actions">
          <Button variant="ghost" onClick={() => setDialog({ type: "generate" })}>Generate rent invoices</Button>
          <Button variant="ghost" onClick={() => setDialog({ type: "entry" })}>Add entry</Button>
          <Button onClick={() => setDialog({ type: "pay" })}><Plus size={16} />Record payment</Button>
        </div>
      </div>
      <div className="kpis" style={{ margin: "0 0 1.5rem" }}>
        {stats.map(([label, value]) => <div className="kpi" key={label}><small>{label}</small><strong>{value ?? <Skeleton width="4rem" height="1.8rem" />}</strong></div>)}
      </div>
      <div className="tabs">
        {[["balances", "Balances"], ["invoices", "Invoices"], ["payments", "Payments"]].map(([id, label]) => (
          <button key={id} className="tab" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      {tab === "balances" && <DataTable columns={balanceColumns} rows={balances.data} loading={balances.loading} error={balances.error} onRetry={balances.reload}
        empty={<EmptyState icon="wallet" title="Nothing to bill yet">Admit residents, then generate rent invoices for a month.</EmptyState>} />}
      {tab === "invoices" && <DataTable columns={invoiceColumns} rows={invoices.data} loading={invoices.loading} error={invoices.error} onRetry={invoices.reload}
        empty={<EmptyState icon="receipt" title="No invoices yet">Use “Generate rent invoices” to bill every active resident for a month.</EmptyState>} />}
      {tab === "payments" && <DataTable columns={paymentColumns} rows={payments.data} loading={payments.loading} error={payments.error} onRetry={payments.reload}
        empty={<EmptyState icon="wallet" title="No payments yet">Payments you record will appear here.</EmptyState>} />}

      <FormDialog open={dialog?.type === "generate"} onClose={close} title="Generate rent invoices" submitLabel="Generate"
        intro="Every active resident is billed their monthly rent. Residents already invoiced for the month are skipped."
        initial={{ period: today().slice(0, 7) }} fields={[{ name: "period", label: "Month", type: "month", required: true }]}
        onSubmit={async (v) => {
          const r = await api.post("/finance/invoices/generate/", v);
          toast.success(`${r.created} invoice${r.created === 1 ? "" : "s"} created${r.skipped ? `, ${r.skipped} already existed` : ""}.`);
          refresh();
        }} />
      <FormDialog open={dialog?.type === "pay"} onClose={close} title={target ? `Payment from ${target.resident_name}` : "Record a payment"} submitLabel="Record payment" success="Payment recorded."
        initial={{ method: "cash", received_on: today(), amount: target ? String(Number(target.amount) - Number(target.paid)) : "" }}
        fields={[
          ...(target ? [] : [{ name: "resident", label: "Resident", type: "select", options: residentOptions, required: true }]),
          amount,
          { name: "method", label: "Method", type: "select", options: METHODS, required: true },
          { name: "reference", label: "Reference", optional: true, hint: "Receipt or transaction number" },
          { name: "received_on", label: "Received on", type: "date", required: true },
        ]}
        onSubmit={async (v) => { await api.post("/finance/payments/", { ...v, resident: target?.resident ?? v.resident, invoice: target?.id }); refresh(); }} />
      <FormDialog open={dialog?.type === "entry"} onClose={close} title="Add a ledger entry" submitLabel="Add entry" success="Entry added."
        fields={[
          { name: "resident", label: "Resident", type: "select", options: residentOptions, required: true },
          { name: "kind", label: "Type", type: "select", required: true, options: [
            { value: "charge", label: "Extra charge" }, { value: "credit", label: "Discount or credit" }, { value: "deposit", label: "Deposit received" },
            ...(privileged ? [{ value: "deposit_refund", label: "Deposit refund" }] : []),
          ] },
          amount,
          { name: "description", label: "Description", required: true, placeholder: "Laundry, security deposit…" },
        ]}
        onSubmit={async (v) => { await api.post("/finance/ledger/adjust/", v); refresh(); }} />
      <FormDialog open={dialog?.type === "reverse"} onClose={close} title="Reverse this payment?" submitLabel="Reverse payment" success="Payment reversed."
        intro="The payment stays in the history. A reversal entry is added and the resident owes the amount again."
        fields={[{ name: "reason", label: "Reason", required: true }]}
        onSubmit={async (v) => { await api.post(`/finance/payments/${target.id}/reverse/`, v); refresh(); }} />
      <FormDialog open={dialog?.type === "void"} onClose={close} title="Void this invoice?" submitLabel="Void invoice" success="Invoice voided."
        intro="The charge is cancelled with a reversal entry in the ledger. This cannot be undone." fields={[]}
        onSubmit={async () => { await api.post(`/finance/invoices/${target.id}/void/`); refresh(); }} />

      <Modal open={!!statementFor} wide onClose={() => setStatementFor(null)} title={statement.data ? `Statement: ${statement.data.resident.name}` : "Statement"}
        actions={<Button variant="ghost" onClick={() => setStatementFor(null)}>Close</Button>}>
        {statement.data && (
          <>
            <p>Balance <strong>{money(statement.data.balance)}</strong> · Deposit held <strong>{money(statement.data.deposit_held)}</strong></p>
            <DataTable columns={statementColumns} rows={statement.data.entries} loading={statement.loading}
              empty={<EmptyState icon="receipt" title="No entries yet">Charges and payments will appear here.</EmptyState>} />
          </>
        )}
        {statement.error && <div className="alert" role="alert">{statement.error}</div>}
      </Modal>
    </>
  );
}
