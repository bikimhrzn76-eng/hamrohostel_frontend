import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "./Field.css";

export function Field({ label, name, value, onChange, error, hint, optional, type = "text", ...rest }) {
  const [shown, setShown] = useState(false);
  const uid = useId();
  const id = `${uid}-${name}`;
  const note = error ?? hint;
  const isPassword = type === "password";

  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <span className="opt"> (optional)</span>}</label>
      <div className="control">
        <input {...rest} id={id} name={name} type={isPassword && shown ? "text" : type} value={value}
          onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={note ? `${id}-note` : undefined} />
        {isPassword && (
          <button type="button" className="reveal" aria-label={shown ? "Hide password" : "Show password"} aria-pressed={shown} onClick={() => setShown(!shown)}>
            {shown ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {note && <p id={`${id}-note`} className={`msg${error ? " err" : ""}`}>{note}</p>}
    </div>
  );
}

export function Checkbox({ checked, onChange, children }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

export function Select({ label, name, value, onChange, options = [], error, hint, optional, type, placeholder = "Select…", ...rest }) {
  const uid = useId();
  const id = `${uid}-${name}`;
  const note = error ?? hint;
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <span className="opt"> (optional)</span>}</label>
      <select {...rest} id={id} name={name} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {note && <p className={`msg${error ? " err" : ""}`}>{note}</p>}
    </div>
  );
}

export function Textarea({ label, name, value, onChange, error, hint, optional, type, rows = 3, ...rest }) {
  const uid = useId();
  const id = `${uid}-${name}`;
  const note = error ?? hint;
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <span className="opt"> (optional)</span>}</label>
      <textarea {...rest} id={id} name={name} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} />
      {note && <p className={`msg${error ? " err" : ""}`}>{note}</p>}
    </div>
  );
}
