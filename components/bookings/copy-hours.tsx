"use client";
import { useState } from "react";
import { range, type Block } from "./time";

export function CopyHours({ names, from, hours, on, onCopy, onClose }: { names: string[]; from: number; hours: Block[][]; on: boolean[]; onCopy: (days: number[]) => void; onClose: () => void }) {
  const blocks = hours[from];
  const same = names.map((_, i) => i !== from && on[i] && JSON.stringify(hours[i]) === JSON.stringify(blocks));
  const matched = names.flatMap((name, i) => (same[i] ? [name.slice(0, 3)] : []));
  // Weekdays by default; once some days already match, any other day that is on.
  const [picked, setPicked] = useState(() => names.map((_, i) => i !== from && on[i] && !same[i] && (i < 5 || matched.length > 0)));
  const days = picked.flatMap((v, i) => (v ? [i] : []));
  const list = matched.length > 1 ? `${matched.slice(0, -1).join(", ")} and ${matched.at(-1)}` : matched[0];
  return (
    <div role="dialog" aria-label={`Copy ${names[from]}’s hours`} onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="absolute top-full right-0 z-20 w-[279px] rounded-xl border border-line bg-white p-4 text-left shadow-[0_8px_24px_#00000029]">
      <p className="text-sm font-semibold text-primary">Copy {names[from]}’s hours to</p>
      <p className="mt-1.5 mb-1 text-xs text-muted">{blocks.map(range).join(", ")}</p>
      {matched.length > 0 && (
        <p className="my-2 rounded-[10px] bg-[#f4f2f0] px-2.5 py-2 text-xs leading-4">{list} already {matched.length > 1 ? "have" : "has"} these hours — nothing to copy there.</p>
      )}
      {names.map((name, i) => i !== from && (
        <label key={name} className={`flex h-9 items-center gap-2.5 text-[13px] font-medium ${same[i] ? "text-[#8a8a96]" : ""}`}>
          <input type="checkbox" checked={same[i] || picked[i]} disabled={same[i]} onChange={() => setPicked(picked.map((v, j) => (j === i ? !v : v)))} className="size-[18px] accent-primary" />
          <span className="flex-1">{name}</span>
          {(same[i] || !on[i]) && <span className="text-[11px] text-[#8a8a96]">{same[i] ? "Same hours" : "Turns it on"}</span>}
        </label>
      ))}
      <p className="my-2 text-[11px] text-[#8a8a96]">Replaces the hours on the days you pick.</p>
      <div className="flex justify-end gap-2 text-[13px] font-semibold">
        <button type="button" autoFocus onClick={onClose} className="rounded-[10px] border border-line px-3.5 py-2">Cancel</button>
        <button type="button" disabled={!days.length} onClick={() => onCopy(days)} className="rounded-[10px] bg-primary px-3.5 py-2 text-white disabled:opacity-40">Copy to {days.length === 1 ? names[days[0]] : `${days.length} days`}</button>
      </div>
    </div>
  );
}
