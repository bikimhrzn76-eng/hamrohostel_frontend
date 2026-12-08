import { Button } from "./Button";
import { Skeleton } from "./EmptyState";
import "./DataTable.css";

/** columns: [{ header, render(row), align? }]. Shows loading, error and empty states. */
export function DataTable({ columns, rows, loading, error, empty, onRetry }) {
  if (error) {
    return <div className="alert" role="alert">{error} {onRetry && <Button size="sm" variant="ghost" onClick={onRetry}>Try again</Button>}</div>;
  }
  if (!loading && rows && rows.length === 0 && empty) return empty;
  return (
    <div className="dt">
      <div className="dt-scroll">
        <table>
          <thead><tr>{columns.map((c, i) => <th key={i} className={c.align === "right" ? "r" : ""}>{c.header}</th>)}</tr></thead>
          <tbody>
            {loading || !rows
              ? Array.from({ length: 4 }, (_, i) => <tr key={i}><td colSpan={columns.length}><Skeleton height="1.4rem" /></td></tr>)
              : rows.map((row, ri) => (
                  <tr key={row.id ?? ri}>
                    {columns.map((c, i) => <td key={i} className={c.align === "right" ? "r" : ""}>{c.render(row)}</td>)}
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
