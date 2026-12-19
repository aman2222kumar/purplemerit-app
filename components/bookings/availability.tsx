"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { UnsavedModal } from "./unsaved-modal";
import { Icon } from "./icon";
import { AddHours } from "./add-hours";
import { CopyHours } from "./copy-hours";
import { UnavailableModal, type Away } from "./unavailable-modal";
import { range, type Block } from "./time";

const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const hours: Block[][] = [
  [[600, 780], [900, 1080]], [[600, 780], [840, 1080]], [[600, 1080]], [[660, 780], [840, 1080]],
  [[600, 960]], [[660, 840]], [],
];
const rules = [
  ["Break between calls", ["15 min", "30 min", "No break"]],
  ["Notice before a booking", ["24 hours", "12 hours", "48 hours"]],
  ["Book up to", ["30 days ahead", "14 days ahead", "60 days ahead"]],
] as const;
const recommended = rules.map(([, options]) => options[0] as string);
const initial = {
  on: hours.map((h) => h.length > 0), hours, rules: recommended,
  away: [{ from: "2026-10-15", to: "2026-10-18", note: "Travelling" }] as Away[],
};
const card = "rounded-[14px] border border-line";

export function Availability() {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(false);
  const [adding, setAdding] = useState<number | null>(null);
  const [copying, setCopying] = useState<number | null>(null);
  const [picking, setPicking] = useState(false);
  const [tab, setTab] = useState<"availability" | "pricing">("availability");
  const [leaving, setLeaving] = useState<"leave" | "pricing" | null>(null);
  const router = useRouter();
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function proceed() {
    if (leaving === "leave") router.push("/bookings");
    else setTab("pricing");
    setLeaving(null);
  }

  function save() {
    setSaving(true);
    setToast(false);
    setTimeout(() => { setSaved(draft); setSaving(false); setToast(true); setTimeout(() => setToast(false), 4000); }, 800); // no backend
  }

  return (
    <main className="flex min-w-0 max-w-[1180px] flex-1 flex-col gap-6 px-5 pt-7 pb-12 lg:px-10">
      <Link href="/bookings" onClick={(e) => { if (dirty) { e.preventDefault(); setLeaving("leave"); } }} className="flex w-fit items-center gap-1.5 text-[13px] font-medium text-muted"><Icon name="arrow-left" size={14} />Bookings</Link>
      <header className="flex flex-wrap items-center gap-3">
        <div className="mr-auto flex flex-col gap-1.5">
          <h1 className="text-2xl font-semibold text-primary">Availability &amp; pricing</h1>
          <p className="text-sm text-muted">Set when people can book you, and what your calls cost.</p>
        </div>
        <p className="flex items-center gap-2 rounded-[10px] border border-line px-3.5 py-2.5 text-[13px] font-medium"><Icon name="globe" size={14} />Asia/Kolkata (IST)<Icon name="tz-caret" size={12} /></p>
        <button type="button" onClick={save} disabled={!dirty || saving}
          className={`rounded-[10px] px-[18px] py-[11px] text-sm font-semibold text-white ${saving ? "bg-ink" : "bg-primary disabled:bg-[#eceae7] disabled:text-[#a09fa8]"}`}>
          {saving ? "Saving…" : "Save availability"}
        </button>
      </header>

      <div role="tablist" className="flex w-fit gap-1 rounded-xl border border-line p-1 text-sm font-semibold">
        {(["availability", "pricing"] as const).map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => (t === "pricing" && dirty ? setLeaving("pricing") : setTab(t))}
            className={`flex h-9 items-center gap-2 rounded-lg px-5 capitalize ${tab === t ? "bg-primary text-white" : "text-muted"}`}>
            <span aria-hidden className={tab === t ? "invert" : ""}>{t === "availability" ? <Icon name="calendar-action" size={13} /> : "$"}</span>{t}
          </button>
        ))}
      </div>

      {tab === "pricing" && <p className="text-sm text-muted">Pricing is not included in this design.</p>}
      <div className={`flex-col gap-6 xl:flex-row xl:items-start ${tab === "pricing" ? "hidden" : "flex"}`}>
        <section className={`${card} flex min-w-0 flex-1 flex-col gap-[18px] p-6`}>
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold text-primary">Weekly hours</h2>
            <p className="text-[13px] leading-[18px] text-muted">Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s on.</p>
          </div>
          <div className="divide-y divide-line">
            {names.map((day, i) => (
              <div key={day} className="flex items-center gap-4 py-3">
                <label className="flex shrink-0 items-center gap-4 text-sm">
                  <input type="checkbox" checked={draft.on[i]} className="size-5 accent-primary"
                    onChange={() => setDraft({ ...draft, on: draft.on.map((v, j) => (j === i ? !v : v)) })} />
                  <span className={`w-[100px] ${draft.on[i] ? "font-semibold text-primary" : "font-medium text-[#8a8a96]"}`}>{day}</span>
                </label>
                <div className="flex min-h-[34px] flex-1 flex-wrap items-center gap-2">
                  {draft.on[i] ? (
                    <>
                      {draft.hours[i].map((block) => <span key={block[0]} className="rounded-lg border border-[#d8d5cf] px-3 py-[7px] text-[13px] font-medium text-primary">{range(block)}</span>)}
                      {adding === i ? (
                        <div className="basis-full">
                          <AddHours blocks={draft.hours[i]} onCancel={() => setAdding(null)} onAdd={(block) => {
                            setDraft({ ...draft, hours: draft.hours.map((h, j) => (j === i ? [...h, block].sort((x, y) => x[0] - y[0]) : h)) });
                            setAdding(null);
                          }} />
                        </div>
                      ) : <button type="button" aria-label={`Add hours for ${day}`} onClick={() => setAdding(i)} className="size-[30px] rounded-lg border border-line">+</button>}
                    </>
                  ) : <span className="text-[13px] text-[#8a8a96]">Unavailable</span>}
                </div>
                <div className="relative">
                  <button type="button" disabled={!draft.on[i] || !draft.hours[i].length} onClick={() => setCopying(copying === i ? null : i)} className={`text-xs font-medium disabled:opacity-50 ${copying === i ? "text-primary" : "text-[#8a8a96]"}`}>Copy</button>
                  {copying === i && (
                    <CopyHours names={names} from={i} hours={draft.hours} on={draft.on} onClose={() => setCopying(null)} onCopy={(days) => {
                      setDraft({ ...draft, on: draft.on.map((v, j) => v || days.includes(j)), hours: draft.hours.map((h, j) => (days.includes(j) ? draft.hours[i] : h)) });
                      setCopying(null);
                    }} />
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="flex items-start gap-2.5 rounded-[10px] bg-[#f5f6f9] px-3.5 py-3 text-xs leading-[18px]"><Icon name="shield" size={14} />Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.</p>
        </section>

        <aside className="flex w-full flex-col gap-4 xl:w-[360px] xl:shrink-0">
          <div className={`${card} flex flex-col gap-3 p-5`}>
            <h2 className="text-[15px] font-semibold text-primary">Unavailable days</h2>
            <p className="text-xs text-muted">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
            {draft.away.map((a) => (
              <div key={a.from} className="flex items-center gap-3 rounded-[10px] bg-[#f5f6f9] px-3 py-2.5">
                <p className="flex w-11 flex-col items-center font-semibold"><span className="text-[10px] text-[#8a8a96]">{new Date(a.from).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase()}</span><span className="text-[15px] text-primary">{Number(a.from.slice(8))}{a.to !== a.from && `–${Number(a.to.slice(8))}`}</span></p>
                <p className="flex flex-1 flex-col gap-0.5"><span className="text-[13px] font-semibold text-primary">{a.note || "Unavailable"}</span><span className="text-xs text-muted">Unavailable all day</span></p>
                <button type="button" aria-label="Remove" onClick={() => setDraft({ ...draft, away: draft.away.filter((x) => x !== a) })} className="text-xs text-[#8a8a96]">✕</button>
              </div>
            ))}
            <button type="button" onClick={() => setPicking(true)} className="rounded-[10px] border border-line px-3.5 py-2 text-[13px] font-semibold text-primary">Add unavailable days</button>
          </div>
          <div className={`${card} flex flex-col gap-3.5 p-5`}>
            <h2 className="text-[15px] font-semibold text-primary">Booking rules</h2>
            <p className="text-xs text-muted">Recommended settings — most creators keep these.</p>
            {rules.map(([label, options], i) => (
              <label key={label} className="flex items-center justify-between gap-2.5 text-[13px] font-medium">
                {label}
                <select value={draft.rules[i]} onChange={(e) => setDraft({ ...draft, rules: draft.rules.map((v, j) => (j === i ? e.target.value : v)) })}
                  className="rounded-lg bg-[#f5f6f9] px-2.5 py-[7px] text-primary">
                  {options.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
            ))}
            <button type="button" onClick={() => setDraft({ ...draft, rules: recommended })} className="w-fit text-xs font-semibold">Reset to recommended</button>
          </div>
          <div className={`${card} flex flex-col gap-2.5 p-5 text-xs text-muted`}>
            <h2 className="text-[15px] font-semibold text-primary">Barter collaborations</h2>
            <p>Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
            <p className="flex items-center gap-2 text-[13px] font-semibold text-primary"><span className="size-2 shrink-0 rounded-full bg-primary" />Available to you — under 10,000 Instagram followers</p>
            <p>AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.</p>
          </div>
        </aside>
      </div>
      {leaving && (
        <UnsavedModal to={leaving} onStay={() => setLeaving(null)}
          onDiscard={() => { setDraft(saved); proceed(); }}
          onSave={() => { setSaved(draft); proceed(); }} />
      )}
      {picking && <UnavailableModal away={draft.away} onClose={() => setPicking(false)} onAdd={(a) => { setDraft({ ...draft, away: [...draft.away, a].sort((x, y) => x.from.localeCompare(y.from)) }); setPicking(false); }} />}

      {toast && (
        <p role="status" className="fixed bottom-8 left-1/2 z-40 flex w-max max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-xl bg-[#2f9461] px-[18px] py-3 text-[13px] font-medium text-white shadow-[0_8px_24px_#00000040]">
          <span aria-hidden>✓</span>Availability saved · Your booked calls stay as they are
        </p>
      )}

      <div className="fixed right-8 bottom-6 z-10 hidden items-center gap-3 rounded-full border border-line bg-white py-2 pr-2 pl-4 shadow-[0_8px_24px_#0000001f] sm:flex">
        <Icon name="globe" size={14} />
        <p className="text-[11px] text-muted">Your booking page<span className="block text-[13px] font-semibold text-primary">creator.link/aisha</span></p>
        <button type="button" onClick={() => navigator.clipboard?.writeText("creator.link/aisha")} className="rounded-full border border-line px-3.5 py-2 text-[13px] font-semibold">Copy</button>
        <button type="button" className="rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-white">↗ Open</button>
      </div>
    </main>
  );
}
