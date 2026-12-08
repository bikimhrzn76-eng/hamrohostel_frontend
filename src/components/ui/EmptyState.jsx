import { Icon } from "../Icon";
import "./EmptyState.css";

export function EmptyState({ icon, title, children }) {
  return (
    <div className="empty">
      <span className="icon-tile"><Icon name={icon} /></span>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

export const Skeleton = ({ width = "100%", height = "1rem" }) => <span className="skeleton" style={{ width, height }} />;
