"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Mail, MessageCircle, Send, Loader2 } from "lucide-react";
import { destinations, packages, activities } from "@/lib/data";
import { EASE } from "./ui";

export interface EnquiryPrefill {
  destination?: string;
  packageSlug?: string;
  activity?: string;
  travelDate?: string;
  travellers?: string;
  budget?: string;
}

const inputCls =
  "neu-inset min-h-[48px] w-full rounded-2xl px-4 py-3 text-base text-ink placeholder:text-muted transition-colors focus:outline-none sm:text-sm";
const labelCls = "mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-muted";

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
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="rounded-[2rem] border border-accent bg-accent-soft p-8 text-center"
            role="status"
          >
            <CheckCircle2 size={48} className="mx-auto text-accent" />
            <h3 className="mt-4 font-display text-3xl text-ink">Enquiry received, {form.name.split(" ")[0]}!</h3>
            <p className="mx-auto mt-2 max-w-md text-muted">
              Our travel team will get back to you shortly. Want a faster reply?
              Send the same details straight to us on WhatsApp:
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {handoff && (
                <>
                  <a href={handoff.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white transition-transform hover:scale-[1.04] active:scale-95">
                    <MessageCircle size={18} /> Continue on WhatsApp
                  </a>
                  <a href={handoff.mailto} className="flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-semibold text-ink transition-transform hover:scale-[1.04] active:scale-95">
                    <Mail size={18} /> Send by email
                  </a>
                </>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            method="post"
            action="/api/enquiries"
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            className="rounded-[2rem] border border-line bg-surface/80 p-6 shadow-xl backdrop-blur sm:p-8"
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
              <p role="alert" className="mt-4 rounded-2xl bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-300">
                {error} Your details were not sent — please check the fields and
                try again, or reach us on WhatsApp at +971 52 633 6559.
              </p>
            )}

            <button
              type="submit"
              disabled={state === "sending"}
              className="liquid-glass liquid-green mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold disabled:opacity-60"
            >
              {state === "sending" ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <><Send size={18} /> Send enquiry</>}
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted">
              By sending, you agree we may contact you about this enquiry on
              WhatsApp/email. No spam, ever — our team replies personally.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
