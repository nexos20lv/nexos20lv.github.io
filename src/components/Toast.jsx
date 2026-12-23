import { Check, X } from "lucide-react";

export default function Toast({ message, onClose, tone = "info" }) {
  if (!message) return null;
  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      <div className={`toast${tone === "error" ? " toast-error" : ""}`} role="status">
        <span className="toast-mark" aria-hidden="true">
          {tone === "error" ? "!" : <Check size={13} />}
        </span>
        <span className="toast-text">{message}</span>
        <button type="button" className="toast-close" onClick={onClose} aria-label="Fermer">
          <X size={12} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
