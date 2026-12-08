import { useEffect, useRef } from "react";
import "./Modal.css";

export function Modal({ open, onClose, title, children, actions, wide }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className={`modal${wide ? " wide" : ""}`} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="modal-body">
        <h2>{title}</h2>
        <div className="modal-text">{children}</div>
        <div className="modal-actions">{actions}</div>
      </div>
    </dialog>
  );
}
