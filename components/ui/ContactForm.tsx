"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { CONTACT_LIMITS, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { profile } from "@/data/profile";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const empty: ContactInput = { name: "", email: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();

  const update = (field: keyof ContactInput, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validateContact(trimmed(next)));
    if (status === "error") setStatus("idle");
  };

  const blur = (field: keyof ContactInput) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateContact(trimmed(values)));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = trimmed(values);
    const found = validateContact(data);
    setErrors(found);
    setTouched({ name: true, email: true, message: true });

    const firstInvalid = (Object.keys(found) as (keyof ContactInput)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const honeypot = (formRef.current?.elements.namedItem("company") as HTMLInputElement | null)?.value ?? "";
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company: honeypot }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors };

      if (!res.ok) {
        if (body.errors) setErrors(body.errors);
        throw new Error(body.error ?? "Something went wrong. Please try again.");
      }
      setStatus("success");
      setValues(empty);
      setTouched({});
    } catch (err) {
      setStatus("error");
      setServerMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  const fieldId = (f: string) => `${uid}-${f}`;
  const showError = (f: keyof ContactInput) => (touched[f] ? errors[f] : undefined);

  return (
    <div className="card p-5 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <span className="grid size-14 place-items-center rounded-full bg-accent/10 text-accent">
              <CircleCheck className="size-7" aria-hidden />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-fg">Message sent — thank you!</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              I&apos;ve received your message and will get back to you as soon as I can.
            </p>
            <Button variant="secondary" size="sm" className="mt-6" onClick={() => setStatus("idle")}>
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate
            aria-describedby={`${uid}-form-status`}
            className="space-y-5"
          >
            <div>
              <h3 className="text-lg font-semibold text-fg">Send a message</h3>
              <p className="mt-1 text-sm text-muted">All fields are required.</p>
            </div>

            <Field
              id={fieldId("name")}
              label="Name"
              error={showError("name")}
              input={
                <input
                  id={fieldId("name")}
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={CONTACT_LIMITS.nameMax}
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  onBlur={() => blur("name")}
                  aria-invalid={!!showError("name")}
                  aria-describedby={showError("name") ? `${fieldId("name")}-error` : undefined}
                  className={inputClass(!!showError("name"))}
                  placeholder="Your name"
                />
              }
            />

            <Field
              id={fieldId("email")}
              label="Email"
              error={showError("email")}
              input={
                <input
                  id={fieldId("email")}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={CONTACT_LIMITS.emailMax}
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  onBlur={() => blur("email")}
                  aria-invalid={!!showError("email")}
                  aria-describedby={showError("email") ? `${fieldId("email")}-error` : undefined}
                  className={inputClass(!!showError("email"))}
                  placeholder="you@example.com"
                />
              }
            />

            <Field
              id={fieldId("message")}
              label="Message"
              error={showError("message")}
              hint={`${values.message.length}/${CONTACT_LIMITS.messageMax}`}
              input={
                <textarea
                  id={fieldId("message")}
                  name="message"
                  rows={5}
                  maxLength={CONTACT_LIMITS.messageMax}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  onBlur={() => blur("message")}
                  aria-invalid={!!showError("message")}
                  aria-describedby={showError("message") ? `${fieldId("message")}-error` : undefined}
                  className={cn(inputClass(!!showError("message")), "h-auto resize-y py-3 leading-relaxed")}
                  placeholder="What would you like to talk about?"
                />
              }
            />

            {/* Honeypot: hidden from people, tempting for bots. */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor={fieldId("company")}>Company</label>
              <input id={fieldId("company")} name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div id={`${uid}-form-status`} aria-live="polite">
              {status === "error" ? (
                <p className="flex items-start gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger-fg">
                  <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                  <span>
                    {serverMessage}{" "}
                    <a href={`mailto:${profile.email}`} className="underline underline-offset-2 hover:text-fg">
                      Or email me directly.
                    </a>
                  </span>
                </p>
              ) : null}
            </div>

            <Button type="submit" className="w-full sm:w-auto" disabled={status === "submitting"}>
              {status === "submitting" ? (
                <>
                  <LoaderCircle className="animate-spin" aria-hidden />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <Send aria-hidden />
                </>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function trimmed(v: ContactInput): ContactInput {
  return { name: v.name.trim(), email: v.email.trim(), message: v.message.trim() };
}

function inputClass(invalid: boolean) {
  return cn(
    "h-11 w-full rounded-xl border bg-shade/25 px-4 text-[0.9375rem] text-fg placeholder:text-subtle/80 transition-colors focus:outline-none focus-visible:outline-none",
    invalid
      ? "border-danger/60 focus:border-danger"
      : "border-line-strong hover:border-tint/20 focus:border-accent/70 focus:bg-shade/40 focus:ring-2 focus:ring-accent/20",
  );
}

function Field({
  id,
  label,
  error,
  hint,
  input,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  input: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-fg/90">
          {label}
        </label>
        {hint ? <span className="font-mono text-[11px] text-subtle">{hint}</span> : null}
      </div>
      {input}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
