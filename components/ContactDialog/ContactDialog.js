import { useEffect, useRef, useState } from "react";
import { site } from "../../lib/site";
import styles from "./ContactDialog.module.scss";

// A modal contact form built on the native <dialog>: Esc closes it, focus is
// kept inside while open and returned to the opener afterwards. The same
// shell is meant to host the chatbot later.

const EMPTY = { name: "", email: "", message: "", company: "" };

const CloseIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M6 6l12 12 M18 6L6 18" />
  </svg>
);

const ContactDialog = ({ open, onClose }) => {
  const ref = useRef(null);
  const firstField = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      firstField.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Reset to a fresh form shortly after closing following a send.
  useEffect(() => {
    if (open || status !== "sent") return;
    const id = setTimeout(() => {
      setValues(EMPTY);
      setStatus("idle");
    }, 300);
    return () => clearTimeout(id);
  }, [open, status]);

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("sent");
      } else if (res.status === 400 && data.fields) {
        setErrors(data.fields);
        setStatus("idle");
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
  };

  // Clicking the dimmed backdrop (the dialog element itself) closes it.
  const onBackdrop = (e) => {
    if (e.target === ref.current) onClose();
  };

  const field = (name, label, props = {}) => {
    const id = `contact-${name}`;
    const errId = `${id}-error`;
    const Tag = props.multiline ? "textarea" : "input";
    const { multiline, ...rest } = props;
    return (
      <div className={styles.field}>
        <label htmlFor={id}>{label}</label>
        <Tag
          id={id}
          name={name}
          value={values[name]}
          onChange={update(name)}
          aria-invalid={errors[name] ? true : undefined}
          aria-describedby={errors[name] ? errId : undefined}
          {...rest}
        />
        {errors[name] && (
          <span id={errId} className={styles.error}>
            {errors[name]}
          </span>
        )}
      </div>
    );
  };

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="contact-title-dialog"
      onClose={onClose}
      onClick={onBackdrop}
    >
      <div className={styles.panel}>
        <div className={styles.head}>
          <h2 id="contact-title-dialog" className={styles.title}>
            {status === "sent" ? "Message sent" : "Let’s chat"}
          </h2>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>

        {status === "sent" ? (
          <div className={styles.done} role="status">
            <p>
              Thanks, {values.name.split(" ")[0] || "there"}. I&rsquo;ll reply
              to <strong>{values.email}</strong>.
            </p>
            <button type="button" className={styles.submit} onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={submit} noValidate>
            <p className={styles.intro}>
              Tell me what you&rsquo;re working on and I&rsquo;ll get back to
              you by email.
            </p>
            {field("name", "Name", {
              ref: firstField,
              autoComplete: "name",
              maxLength: 100,
              required: true,
            })}
            {field("email", "Email", {
              type: "email",
              autoComplete: "email",
              maxLength: 200,
              required: true,
            })}
            {field("message", "Message", {
              multiline: true,
              rows: 5,
              maxLength: 5000,
              required: true,
            })}

            {/* Honeypot: hidden from people and screen readers; bots fill it. */}
            <div className={styles.trap} aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={values.company}
                onChange={update("company")}
              />
            </div>

            {status === "failed" && (
              <p className={styles.failed} role="alert">
                The message couldn&rsquo;t be sent right now. Email me directly
                at <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            )}

            <button
              type="submit"
              className={styles.submit}
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
};

export default ContactDialog;
