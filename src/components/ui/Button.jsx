import { Link } from "react-router-dom";
import "./Button.css";

export function Button({ to, href, variant = "primary", size = "md", block, loading, className = "", children, ...rest }) {
  const cls = `btn btn-${variant} btn-${size}${block ? " btn-block" : ""} ${className}`.trim();
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return (
    <button className={cls} {...rest} disabled={loading || rest.disabled}>
      {loading && <span className="spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
