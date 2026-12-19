"use client";
import { useState } from "react";
import { label, type Block } from "./time";

const times = Array.from({ length: 48 }, (_, i) => i * 30);

function TimeSelect({ value, options, disabled, onPick, name }: { value: number; options: number[]; disabled: (t: number) => boolean; onPick: (t: number) => void; name: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button type="button" aria-label={`${name} time`} aria-expanded={open} onClick={(e) => { e.currentTarget.focus(); setOpen(!open); }}
        className={`flex h-[34px] w-[92px] items-center justify-center gap-2 rounded-lg bg-white text-[13px] font-medium ${open ? "border-2 border-primary" : "border border-line"}`}>
        {label(value)}<span aria-hidden className="text-muted">⌄</span>
      </button>
      {open && (
        <div className="absolute top-full left-0 z-20 mt-2 w-[190px] rounded-xl border border-line bg-white p-1.5 shadow-[0_8px_24px_#00000029]">
          <div className="max-h-[198px] overflow-y-auto">
            {options.map((t) => (
              <button key={t} type="button" disabled={disabled(t)} ref={t === value ? (el) => el?.scrollIntoView({ block: "nearest" }) : undefined}
                onClick={() => { onPick(t); setOpen(false); }}
                className={`flex h-[33px] w-full items-center justify-between rounded-lg px-2.5 text-[13px] disabled:text-[#c0bebc] ${t === value ? "bg-[#f4f2f0] font-semibold" : ""}`}>
                {label(t)}<span className="text-[10px]">{disabled(t) ? "In use" : t === value ? "✓" : ""}</span>
              </button>
            ))}
          </div>
          <p className="border-t border-line px-1 pt-1.5 text-[11px] leading-[14px] text-[#8a8a96]">Times already in your hours are greyed out.</p>
        </div>
      )}
    </div>
  );
}

export function AddHours({ blocks, onAdd, onCancel }: { blocks: Block[]; onAdd: (b: Block) => void; onCancel: () => void }) {
  const inUse = (t: number) => blocks.some(([a, b]) => t >= a && t <= b);
  const last = Math.max(8 * 60, ...blocks.map((b) => b[1]));
  const [start, setStart] = useState(Math.min(last + 60, 23 * 60));
  const [end, setEnd] = useState(Math.min(last + 180, 23 * 60 + 30));
  const valid = end > start && !blocks.some(([a, b]) => start <= b && end >= a);
  return (
    <div className="flex w-fit items-center gap-1.5 rounded-xl bg-[#f4f2f0] p-[5px]">
      <TimeSelect name="Start" value={start} options={times} disabled={inUse} onPick={(t) => { setStart(t); if (end <= t) setEnd(Math.min(t + 120, 1410)); }} />
      <span>–</span>
      <TimeSelect name="End" value={end} options={times.filter((t) => t > start)} disabled={inUse} onPick={setEnd} />
      <button type="button" aria-label="Save hours" disabled={!valid} onClick={() => onAdd([start, end])} className="size-7 rounded-lg bg-primary text-white disabled:opacity-40">✓</button>
      <button type="button" aria-label="Cancel" onClick={onCancel} className="size-7 rounded-lg border border-line text-muted">✕</button>
    </div>
  );
}
