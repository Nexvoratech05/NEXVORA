"use client";

import { FormEvent, useState } from "react";
import { TurnstileWidget } from "@/components/TurnstileWidget";

export function BookingRequestForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.get("fullName"),
          email: form.get("email"),
          phone: form.get("phone"),
          subject: "Free consultation request",
          message: `Preferred time: ${form.get("time")}.\n\nBusiness context: ${form.get("message")}`,
          consent: form.get("consent") === "on",
          honeypot: "",
          turnstileToken,
        }),
      });
      const result = (await response.json()) as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Unable to send your request.");

      setStatus("success");
      setMessage("Thanks. Your consultation request has been received. We will reply using your preferred contact details.");
      setTurnstileToken(null);
      setTurnstileReset((value) => value + 1);
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your request.");
      setTurnstileToken(null);
      setTurnstileReset((value) => value + 1);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full name" name="fullName" required />
        <Field label="Work email" name="email" type="email" required />
        <Field label="Phone or WhatsApp" name="phone" />
        <label className="text-sm font-medium text-navy-950">
          Preferred time
          <select name="time" className="mt-1.5 min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3">
            <option>Weekday morning (PKT)</option>
            <option>Weekday afternoon (PKT)</option>
            <option>Weekday evening (PKT)</option>
            <option>Please suggest a time by email</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium text-navy-950">
        What would you like to discuss?
        <textarea required minLength={20} maxLength={2000} name="message" className="mt-1.5 min-h-32 w-full rounded-lg border border-gray-300 p-3" placeholder="Tell us about your goals, current process, or project idea." />
      </label>
      <label className="flex gap-2 text-sm text-gray-700">
        <input required name="consent" type="checkbox" className="mt-1" />
        I agree that NEXVORA may use these details to respond to my request.
      </label>
      <TurnstileWidget onTokenChange={setTurnstileToken} resetSignal={turnstileReset} />
      {message && <p role="status" className={`rounded-lg p-3 text-sm ${status === "success" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>{message}</p>}
      <button disabled={status === "submitting"} className="min-h-11 rounded-btn bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
        {status === "submitting" ? "Sending request…" : "Request Consultation"}
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="text-sm font-medium text-navy-950">
      {label}
      <input required={required} name={name} type={type} className="mt-1.5 min-h-11 w-full rounded-lg border border-gray-300 px-3" />
    </label>
  );
}
