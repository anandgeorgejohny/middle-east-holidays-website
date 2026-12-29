"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Lock, RefreshCw, LogOut, Inbox, Mail, Phone, MapPin, CalendarDays, Users, Loader2,
} from "lucide-react";
import { Reveal } from "@/components/ui";
import type { Enquiry, EnquiryStatus } from "@/lib/store";

const STATUSES: EnquiryStatus[] = ["new", "contacted", "closed"];
const statusStyles: Record<EnquiryStatus, string> = {
  new: "bg-accent text-[#0f1215] font-bold",
  contacted: "bg-gold/25 text-ink",
  closed: "bg-surface2 text-muted",
};

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [savedToken, setSavedToken] = useState<string | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [state, setState] = useState<"locked" | "loading" | "ready" | "error">("locked");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");

  const load = useCallback(async (authToken: string) => {
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/enquiries", {
        headers: { Authorization: `Bearer ${authToken}` },
        cache: "no-store",
      });
      if (res.status === 401) throw new Error("Invalid admin token. Check ADMIN_TOKEN in your environment.");
      if (!res.ok) throw new Error("Failed to load enquiries.");
      const data = await res.json();
      setEnquiries(data.enquiries ?? []);
      setState("ready");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }, []);

  useEffect(() => {
    const existing = sessionStorage.getItem("mett-admin-token");
    if (existing) {
      setSavedToken(existing);
      void load(existing);
    }
  }, [load]);

  function unlock(e: React.FormEvent) {
    e.preventDefault();
    sessionStorage.setItem("mett-admin-token", token);
    setSavedToken(token);
    void load(token);
  }

  function lock() {
    sessionStorage.removeItem("mett-admin-token");
    setSavedToken(null);
    setToken("");
    setEnquiries([]);
    setState("locked");
  }

  async function changeStatus(id: string, status: EnquiryStatus) {
    if (!savedToken) return;
    setEnquiries((list) => list.map((e) => (e.id === id ? { ...e, status } : e)));
    await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${savedToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }).catch(() => load(savedToken));
  }

  const visible = enquiries.filter((e) => filter === "all" || e.status === filter);
  const counts = {
    all: enquiries.length,
    new: enquiries.filter((e) => e.status === "new").length,
    contacted: enquiries.filter((e) => e.status === "contacted").length,
    closed: enquiries.filter((e) => e.status === "closed").length,
  };

  return (
    <section className="container-x section-pad">
      <Reveal>
        <p className="eyebrow">Admin</p>
        <h1 className="mt-4 font-display text-5xl font-bold text-ink">
          Enquiries inbox
        </h1>
      </Reveal>

      {!savedToken || state === "error" ? (
        <form onSubmit={unlock} className="card mx-auto mt-10 max-w-md p-8">
          <span className="grid h-14 w-14 place-items-center rounded-[10px] bg-accent-soft text-accent-strong">
            <Lock size={26} />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold text-ink">Enter admin token</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            The token is the <code className="rounded bg-surface2 px-1.5 py-0.5">ADMIN_TOKEN</code> environment
            variable. It is kept only in this browser tab&apos;s session storage.
          </p>
          <label htmlFor="admin-token" className="mt-6 block text-xs font-bold uppercase tracking-[0.16em] text-muted">
            Admin token
          </label>
          <input
            id="admin-token"
            type="password"
            required
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="••••••••••••"
            className="input mt-1.5"
            autoComplete="current-password"
          />
          {error && <p role="alert" className="mt-4 rounded-[8px] border border-error/40 bg-error/10 px-4 py-3 text-sm font-medium text-ink">{error}</p>}
          <button type="submit" className="mt-6 w-full btn-primary min-h-[52px] px-6 py-3.5 font-bold transition-transform">
            Unlock inbox
          </button>
        </form>
      ) : (
        <div className="mt-10">
          <div className="flex flex-wrap items-center gap-2">
            {(["all", ...STATUSES] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                aria-pressed={filter === s}
                className="chip capitalize"
              >
                {s} · {counts[s]}
              </button>
            ))}
            <span className="ml-auto flex gap-2">
              <button
                onClick={() => savedToken && load(savedToken)}
                className="btn-secondary"
              >
                {state === "loading" ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />} Refresh
              </button>
              <button
                onClick={lock}
                className="btn-secondary"
              >
                <LogOut size={16} /> Lock
              </button>
            </span>
          </div>

          {state === "loading" && enquiries.length === 0 ? (
            <p className="mt-16 flex items-center justify-center gap-3 text-muted">
              <Loader2 size={20} className="animate-spin text-accent" /> Loading enquiries…
            </p>
          ) : visible.length === 0 ? (
            <div className="card mt-10 border-dashed p-14 text-center">
              <Inbox size={42} className="mx-auto text-accent" />
              <h2 className="mt-4 font-display text-2xl font-bold text-ink">No {filter === "all" ? "" : filter} enquiries yet</h2>
              <p className="mx-auto mt-2 max-w-md text-muted">
                New website enquiries will appear here. Leads also arrive via the
                WhatsApp handoff, so nothing is ever lost.
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-4">
              {visible.map((enquiry, i) => (
                <article key={enquiry.id} className="card p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-ink">{enquiry.name}</h2>
                      <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                        {new Date(enquiry.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`rounded-[6px] px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${statusStyles[enquiry.status]}`}>
                        {enquiry.status}
                      </span>
                      <label className="sr-only" htmlFor={`status-${enquiry.id}`}>Change status for {enquiry.name}</label>
                      <select
                        id={`status-${enquiry.id}`}
                        value={enquiry.status}
                        onChange={(e) => changeStatus(enquiry.id, e.target.value as EnquiryStatus)}
                        className="input !min-h-[44px] w-auto cursor-pointer capitalize"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                    <a href={`mailto:${enquiry.email}`} className="flex min-w-0 items-center gap-1.5 break-all font-medium text-ink hover:text-accent-strong"><Mail size={15} className="text-accent" /> {enquiry.email}</a>
                    {enquiry.phone && <a href={`tel:${enquiry.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-1.5 font-medium text-ink hover:text-accent-strong"><Phone size={15} className="text-accent" /> {enquiry.phone}</a>}
                    {(enquiry.destination || enquiry.packageSlug) && (
                      <span className="flex items-center gap-1.5"><MapPin size={15} className="text-accent" /> {enquiry.packageSlug || enquiry.destination}</span>
                    )}
                    {enquiry.travelDate && <span className="flex items-center gap-1.5"><CalendarDays size={15} className="text-accent" /> {enquiry.travelDate}</span>}
                    <span className="flex items-center gap-1.5"><Users size={15} className="text-accent" /> {enquiry.travellers} travellers</span>
                    {enquiry.budget && <span>Budget: {enquiry.budget}</span>}
                  </div>
                  {enquiry.message && (
                    <p className="mt-4 rounded-[10px] bg-surface2 px-5 py-4 leading-relaxed text-muted">{enquiry.message}</p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
