"use client";
import { useState } from "react";
import { Icon } from "./icon";

export type Away = { from: string; to: string; note: string };
const TODAY = "2026-10-12"; // the design's sample date
const booked = [
  { date: "2026-10-21", name: "Ananya Rao", info: "Wed, Oct 21 · 6:00 PM · Voice" },
  { date: "2026-10-22", name: "Mamaearth", info: "Thu, Oct 22 · 2:00 PM · Video" },
];
const iso = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d)).toISOString().slice(0, 10);
const format = (s: string, o: Intl.DateTimeFormatOptions) => new Date(s).toLocaleDateString("en-US", { ...o, timeZone: "UTC" });
const long = (s: string) => format(s, { weekday: "short", month: "short", day: "numeric" });

export function UnavailableModal({ away, onAdd, onClose }: { away: Away[]; onAdd: (a: Away) => void; onClose: () => void }) {
  const [month, setMonth] = useState(9); // 0 = January 2026
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [note, setNote] = useState("");
  const taken = (d: string) => away.some((a) => d >= a.from && d <= a.to);
  const offset = (new Date(Date.UTC(2026, month, 1)).getUTCDay() + 6) % 7;
  const length = new Date(Date.UTC(2026, month + 1, 0)).getUTCDate();
  const end = to || from;
  const count = from ? (Date.parse(end) - Date.parse(from)) / 86_400_000 + 1 : 0;
  const clashes = booked.filter((c) => from && c.date >= from && c.date <= end);
  const first = iso(2026, month, 1);
  const last = iso(2026, month, length);

  function pick(d: string) {
    const overlaps = away.some((a) => a.from <= d && a.to >= from);
    if (!from || to || d < from || overlaps) { setFrom(d); setTo(""); } else setTo(d);
  }

  return (
    <div className="fixed inset-0 z-30 flex overflow-y-auto bg-black/40 p-4" onClick={onClose} onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="away-title" onClick={(e) => e.stopPropagation()}
        className="m-auto flex w-full max-w-[560px] flex-col gap-[18px] rounded-[18px] bg-white p-7 shadow-[0_8px_24px_#00000033]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="away-title" className="text-xl font-semibold text-primary">Add unavailable days</h2>
            <p className="mt-1 text-[13px] text-muted">Pick the days you’re not available. No one can book you on these days.</p>
          </div>
          <button type="button" autoFocus onClick={onClose} aria-label="Close" className="text-muted">✕</button>
        </div>
        <div className="rounded-xl border border-line p-3">
          <div className="flex items-center justify-between text-sm font-semibold">
            <button type="button" aria-label="Previous month" disabled={month <= 9} onClick={() => setMonth(month - 1)} className="size-8 disabled:opacity-30">‹</button>
            {format(first, { month: "long", year: "numeric" })}
            <button type="button" aria-label="Next month" onClick={() => setMonth(month + 1)} className="size-8">›</button>
          </div>
          <div className="grid grid-cols-7 gap-y-1.5 text-center text-[13px]">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span key={d} className="py-1 text-[11px] text-[#8a8a96]">{d}</span>)}
            {Array.from({ length: offset }, (_, i) => <span key={`blank-${i}`} />)}
            {Array.from({ length }, (_, i) => {
              const d = iso(2026, month, i + 1);
              const edge = d === from || d === to;
              const inside = d > from && d < to;
              return (
                <button key={d} type="button" disabled={d < TODAY || taken(d)} onClick={() => pick(d)} aria-pressed={edge || inside}
                  className={`h-9 font-medium disabled:font-normal disabled:text-[#c0bebc] ${edge ? "bg-primary font-semibold text-white" : inside ? "bg-line font-semibold" : ""} ${d === from ? "rounded-l-lg" : ""} ${d === end ? "rounded-r-lg" : ""}`}>
                  {i + 1}
                </button>
              );
            })}
          </div>
          {away.filter((a) => a.from <= last && a.to >= first).map((a) => (
            <p key={a.from} className="mt-2 px-1 text-[11px] text-[#8a8a96]">{format(a.from, { month: "short", day: "numeric" })}–{format(a.to, { day: "numeric" })} is already unavailable ({a.note || "No note"})</p>
          ))}
        </div>
        {from && (
          <p className="flex items-center gap-2 rounded-[10px] bg-[#f4f2f0] px-3.5 py-2.5 text-[13px] font-semibold">
            <Icon name="calendar-action" size={13} />{to && to !== from ? `${long(from)} – ${long(to)}` : long(from)} · {count} {count === 1 ? "day" : "days"} unavailable
          </p>
        )}
        <label className="flex flex-col gap-1.5 text-xs font-semibold">
          Note for yourself (optional)
          <input value={note} onChange={(e) => setNote(e.target.value)} className="h-10 rounded-[10px] border border-line px-3 text-sm font-normal" />
        </label>
        {clashes.length > 0 && (
          <div className="flex flex-col gap-2 rounded-xl bg-[#fff4e5] p-4 text-[13px] text-[#b06810]">
            <p className="font-semibold">⚠ {clashes.length} booked {clashes.length === 1 ? "call falls" : "calls fall"} on these days</p>
            {clashes.map((c) => <p key={c.name} className="text-muted"><b className="mr-2 font-semibold text-primary">{c.name}</b>{c.info}</p>)}
            <p className="leading-[19px]">These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.</p>
          </div>
        )}
        <div className="flex justify-end gap-2.5 text-sm font-semibold">
          <button type="button" onClick={onClose} className="rounded-[10px] border border-line px-[18px] py-[11px]">Cancel</button>
          <button type="button" disabled={!from} onClick={() => onAdd({ from, to: end, note: note.trim() })} className="rounded-[10px] bg-primary px-[18px] py-[11px] text-white disabled:opacity-40">Add unavailable days</button>
        </div>
      </div>
    </div>
  );
}
