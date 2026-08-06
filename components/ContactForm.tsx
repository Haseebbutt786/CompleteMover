"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

const serviceOptions = [
  "Same-day courier",
  "House removals",
  "Office / commercial move",
  "Man & van",
  "Storage & packing",
  "Other / not sure",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-start gap-3 rounded-xl border border-cargo/30 bg-cargo/10 p-8"
      >
        <CheckCircle2 className="text-cargo" size={32} />
        <h3 className="font-display text-xl font-bold text-paper">Request received</h3>
        <p className="text-sm text-paper/60">
          Thanks — a member of the team will confirm your quote within one working hour during
          business hours. For anything urgent, call or WhatsApp us directly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 font-mono text-xs uppercase tracking-wide text-cargo underline underline-offset-4"
        >
          Send another request
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" />
      </div>

      <Field label="Email" name="email" type="email" required autoComplete="email" />

      <div>
        <label htmlFor="service" className="label-tag mb-2 block">
          Service needed
        </label>
        <select
          id="service"
          name="service"
          required
          className="w-full rounded-xl border border-paper/20 bg-ink-800 px-4 py-3 text-sm text-paper outline-none transition-colors placeholder:text-paper/30 focus:border-cargo"
        >
          <option value="">Select a service</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Pickup postcode" name="pickup" placeholder="e.g. RM9 6RA" />
        <Field label="Drop-off postcode" name="dropoff" placeholder="e.g. SW1A 1AA" />
      </div>

      <div>
        <label htmlFor="message" className="label-tag mb-2 block">
          Job details
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us what's moving, roughly when, and any access notes (stairs, parking, lift, etc.)"
          className="w-full resize-none rounded-xl border border-paper/20 bg-ink-800 px-4 py-3 text-sm text-paper outline-none transition-colors placeholder:text-paper/30 focus:border-cargo"
        />
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 rounded-xl border border-cargo/30 bg-cargo/10 px-4 py-3 text-sm text-cargo-light">
          <AlertCircle size={16} className="shrink-0" />
          {errorMsg}
        </div>
      )}

      <button type="submit" disabled={status === "submitting"} className="btn-primary w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending…
          </>
        ) : (
          "Request my quote"
        )}
      </button>
      <p className="text-xs text-paper/40">
        By submitting, you agree to be contacted about your enquiry. We never share your details.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="label-tag mb-2 block">
        {label}
        {required && <span className="text-cargo"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-paper/20 bg-ink-800 px-4 py-3 text-sm text-paper outline-none transition-colors placeholder:text-paper/30 focus:border-cargo"
      />
    </div>
  );
}
