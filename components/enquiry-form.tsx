"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Send, Loader2 } from "lucide-react";
import { destinations, packages, activities } from "@/lib/data";

export interface EnquiryPrefill {
  destination?: string;
  packageSlug?: string;
  activity?: string;
  travelDate?: string;
  travellers?: string;
  budget?: string;
}

const inputCls = "input";
const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-muted";

export function EnquiryForm({ prefill = {} }: { prefill?: EnquiryPrefill }) {
  const activity = activities.find((a) => a.slug === prefill.activity);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: prefill.destination ?? "",
    packageSlug: prefill.packageSlug ?? "",
    travelDate: prefill.travelDate ?? "",
    travellers: prefill.travellers ?? "2",
    budget: prefill.budget ?? "",
    message: activity ? `I'm interested in the ${activity.title} activity.` : "",
    website: "", // honeypot
  });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [handoff, setHandoff] = useState<{ whatsapp: string; mailto: string } | null>(null);

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, travellers: Number(form.travellers) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try WhatsApp instead.");
      setHandoff(data.handoff ?? null);
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  return (
    <div className="relative" data-cta-hide>
        {state === "done" ? (
          <div className="card border-accent p-8 text-center" role="status">
            <CheckCircle2 size={48} className="mx-auto text-accent" />
            <h3 className="mt-4 font-display text-2xl font-bold text-ink">Enquiry received, {form.name.split(" ")[0]}!</h3>
            <p className="mx-auto mt-2 max-w-md text-muted">
              Our travel team will get back to you shortly. Want a faster reply?
              Send the same details straight to us on WhatsApp:
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {handoff && (
                <>
                  <a href={handoff.whatsapp} target="_blank" rel="noreferrer" className="btn-primary min-h-[48px] !px-6">
                    <MessageCircle size={18} /> Continue on WhatsApp
                  </a>
                  <a href={handoff.mailto} className="btn-secondary min-h-[48px] !px-6">
                    <Mail size={18} /> Send by email
                  </a>
                </>
              )}
            </div>
          </div>
        ) : (
          <form
            method="post"
            action="/api/enquiries"
            onSubmit={submit}
            className="card p-6 sm:p-8"
            aria-label="Travel enquiry form"
          >
            {/* Honeypot — hidden from humans, catches bots */}
            <input
              type="text" name="website" value={form.website} onChange={set("website")}
              tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="eq-name" className={labelCls}>Your name *</label>
                <input id="eq-name" required value={form.name} onChange={set("name")} placeholder="Full name" className={inputCls} autoComplete="name" />
              </div>
              <div>
                <label htmlFor="eq-email" className={labelCls}>Email *</label>
                <input id="eq-email" type="email" required value={form.email} onChange={set("email")} placeholder="you@example.com" className={inputCls} autoComplete="email" />
              </div>
              <div>
                <label htmlFor="eq-phone" className={labelCls}>Phone / WhatsApp</label>
                <input id="eq-phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="+971 …" className={inputCls} autoComplete="tel" />
              </div>
              <div>
                <label htmlFor="eq-destination" className={labelCls}>Destination</label>
                <select id="eq-destination" value={form.destination} onChange={set("destination")} className={`${inputCls} cursor-pointer`}>
                  <option value="">Not sure yet — advise me</option>
                  {destinations.map((d) => (
                    <option key={d.slug} value={d.country}>{d.country} — {d.city}</option>
                  ))}
                  <option value="Other">Somewhere else (UAE / Asia / CIS / Europe / GCC)</option>
                </select>
              </div>
              <div>
                <label htmlFor="eq-package" className={labelCls}>Package</label>
                <select id="eq-package" value={form.packageSlug} onChange={set("packageSlug")} className={`${inputCls} cursor-pointer`}>
                  <option value="">Customised trip</option>
                  {packages.map((p) => (
                    <option key={p.slug} value={p.slug}>{p.title} — from {p.priceAed} AED</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2">
                <div>
                  <label htmlFor="eq-date" className={labelCls}>Travel date</label>
                  <input id="eq-date" type="date" value={form.travelDate} onChange={set("travelDate")} className={inputCls} />
                </div>
                <div>
                  <label htmlFor="eq-travellers" className={labelCls}>Travellers</label>
                  <select id="eq-travellers" value={form.travellers} onChange={set("travellers")} className={`${inputCls} cursor-pointer`}>
                    {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
                    <option value="7">7+ group</option>
                  </select>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="eq-budget" className={labelCls}>Budget (optional)</label>
                <input id="eq-budget" value={form.budget} onChange={set("budget")} placeholder="e.g. around 1,200 AED per person" className={inputCls} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="eq-message" className={labelCls}>Tell us about your trip</label>
                <textarea id="eq-message" rows={4} value={form.message} onChange={set("message")} placeholder="Dates, interests, private or group, anything that helps us plan…" className={`${inputCls} resize-none`} />
              </div>
            </div>

            {state === "error" && (
              <p role="alert" className="mt-4 rounded-[8px] border border-error/40 bg-error/10 px-4 py-3 text-sm font-medium text-ink">
                {error} Your details were not sent — please check the fields and
                try again, or reach us on WhatsApp at +971 52 633 6559.
              </p>
            )}

            <button
              type="submit"
              disabled={state === "sending"}
              className="btn-primary mt-6 min-h-[52px] w-full !px-6"
            >
              {state === "sending" ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <><Send size={18} /> Send enquiry</>}
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted">
              By sending, you agree we may contact you about this enquiry on
              WhatsApp/email. No spam, ever — our team replies personally.
            </p>
          </form>
        )}
    </div>
  );
}
