import { useEffect, useId, useState } from "react";
import { Button } from "./Button";
import { Field, Select, Textarea } from "./Field";
import { Modal } from "./Modal";
import { useToast } from "./Toast";

/** A modal form. fields: [{ name, label, type, options, required, hint, optional, ...input attributes }].
 *  onSubmit(values) should call the API and throw on failure; errors are shown on the matching fields. */
export function FormDialog({ open, onClose, title, intro, fields, initial = {}, submitLabel = "Save", success, onSubmit }) {
  const toast = useToast();
  const formId = useId();
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) { setValues(initial); setErrors({}); setBanner(""); }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (name) => (value) => setValues((v) => ({ ...v, [name]: value }));

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setErrors({});
    setBanner("");
    try {
      await onSubmit(values);
      if (success) toast.success(success);
      onClose();
    } catch (err) {
      const fieldErrors = err.fields ?? {};
      const known = new Set(fields.map((f) => f.name));
      const other = Object.entries(fieldErrors).filter(([k]) => !known.has(k)).map(([, v]) => v)[0];
      setErrors(fieldErrors);
      setBanner(other ?? (Object.keys(fieldErrors).length ? "" : err.message));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={title}
      actions={<><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit" form={formId} loading={busy}>{submitLabel}</Button></>}>
      <form id={formId} onSubmit={submit}>
        {intro && <p>{intro}</p>}
        {banner && <div className="alert" role="alert">{banner}</div>}
        {fields.map((f) => {
          const props = { ...f, value: values[f.name] ?? "", onChange: set(f.name), error: errors[f.name] };
          const Input = f.type === "select" ? Select : f.type === "textarea" ? Textarea : Field;
          return <Input key={f.name} {...props} />;
        })}
      </form>
    </Modal>
  );
}
