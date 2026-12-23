import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import Toast from "./Toast.jsx";

// Endpoint du relais (Cloudflare Worker) fourni au build via VITE_CONTACT_ENDPOINT.
// Aucun secret ni webhook Discord n'est présent dans le code front.
const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT || "").trim();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactForm({ t }) {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({});
  const [sendError, setSendError] = useState("");
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);
  const formRef = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function showToast(message) {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2800);
  }

  function validate(values) {
    const next = {};
    if (!values.name.trim()) next.name = t.form.nameRequired;
    if (!EMAIL_RE.test(values.email.trim())) next.email = t.form.emailInvalid;
    if (values.message.trim().length < 10) next.message = t.form.messageShort;
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      message: String(data.get("message") || ""),
      website: String(data.get("website") || ""),
    };

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSendError("");
    if (Object.keys(nextErrors).length > 0) return;

    if (!CONTACT_ENDPOINT) {
      setStatus("error");
      setSendError(t.form.unavailable);
      return;
    }

    setStatus("sending");

    if (values.website) {
      // Honeypot rempli : on ignore silencieusement.
      setStatus("success");
      return;
    }

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          website: values.website,
        }),
      });

      if (!res.ok) {
        setStatus("error");
        setSendError(res.status === 429 ? t.form.tooMany : t.form.sendError);
        return;
      }

      setStatus("success");
      showToast(t.form.toast);
      form.reset();
    } catch {
      setStatus("error");
      setSendError(t.form.network);
    }
  }

  if (status === "success") {
    return (
      <>
        <div className="panel form-success" role="status" aria-live="polite">
          <span className="form-success-mark" aria-hidden="true">
            <Check size={18} />
          </span>
          <div>
            <h3>{t.form.successTitle}</h3>
            <p>{t.form.successText}</p>
            <button
              type="button"
              className="text-btn"
              onClick={() => setStatus("idle")}
            >
              {t.form.again}
              <ArrowUpRight size={12} aria-hidden="true" />
            </button>
          </div>
        </div>
        <Toast message={toast} onClose={() => setToast("")} />
      </>
    );
  }

  return (
    <>
    <form
      className="contact-form panel"
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-title"
    >
      <div className="panel-head">
        <div>
          <span className="eyebrow">{t.form.kicker}</span>
          <h3 id="contact-form-title">{t.form.title}</h3>
        </div>
        <span className="status-tag status-active">
          <span className="sq" aria-hidden="true" />
          {t.form.tag}
        </span>
      </div>
      <div className="panel-pad form-stack">
        {status === "error" && sendError ? (
          <div className="form-error" role="alert">
            <span className="form-error-mark" aria-hidden="true">
              !
            </span>
            <span>{sendError}</span>
          </div>
        ) : null}

        <div className="form-grid-2">
          <div className={`field${errors.name ? " has-error" : ""}`}>
            <label htmlFor="cf-name">
              {t.form.name} <em aria-hidden="true">*</em>
            </label>
            <input
              id="cf-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder={t.form.namePh}
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "cf-name-err" : undefined}
            />
            {errors.name ? (
              <span className="field-error" id="cf-name-err">
                {errors.name}
              </span>
            ) : null}
          </div>

          <div className={`field${errors.email ? " has-error" : ""}`}>
            <label htmlFor="cf-email">
              {t.form.email} <em aria-hidden="true">*</em>
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder={t.form.emailPh}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "cf-email-err" : undefined}
            />
            {errors.email ? (
              <span className="field-error" id="cf-email-err">
                {errors.email}
              </span>
            ) : null}
          </div>
        </div>

        <div className={`field${errors.message ? " has-error" : ""}`}>
          <label htmlFor="cf-message">
            {t.form.message} <em aria-hidden="true">*</em>
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={5}
            placeholder={t.form.messagePh}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "cf-message-err" : undefined}
          />
          {errors.message ? (
            <span className="field-error" id="cf-message-err">
              {errors.message}
            </span>
          ) : null}
        </div>

        <div className="hp-field" aria-hidden="true">
          <label htmlFor="cf-website">Website</label>
          <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="form-foot">
          <p className="form-hint">{t.form.hint}</p>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={status === "sending"}
          >
            {status === "sending" ? t.form.sending : t.form.send}
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
    <Toast message={toast} onClose={() => setToast("")} />
    </>
  );
}
