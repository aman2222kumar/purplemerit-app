"use client";
import { useEffect, useState } from "react";
import { Icon } from "./icon";

export type Request = {
  name: string; avatar: number; inset: string; icon: string; type: string; handle: string;
  price: string; left: string; when: string; conflict: boolean;
  since?: string; message?: string;
};

function useEscape(close: () => void) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [close]);
}

const button = "rounded-[10px] border px-[18px] py-[11px] text-sm font-semibold";

export function DetailsPanel({ request: r, onClose, onDecline, onAccept }: { request: Request; onClose: () => void; onDecline: () => void; onAccept: () => void }) {
  useEscape(onClose);
  const first = r.name.split(" ")[0];
  const [date, time] = r.when.split(" · ");
  const rows = [
    ["panel-video", "Call", r.type.replace(/^(\w+)/, "$1 call"), ""],
    ["panel-calendar", "When", `${date} · ${time} IST`, r.conflict ? "1 other request for this time — the first one you accept gets the slot" : ""],
    ["panel-wallet", "Payment", `${r.price} paid`, `Held safely until you accept. Refunded to ${first} automatically if you decline.`],
  ];
  return (
    <div className="fixed inset-0 z-20 flex justify-end bg-black/20" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={`Request from ${r.name}`} onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-[500px] flex-col gap-5 overflow-y-auto rounded-l-2xl bg-white p-7 text-ink shadow-[-8px_0_32px_#00000029]">
        <div className="flex items-start gap-3.5">
          <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-xl font-semibold">{r.name[0]}</span>
          <div className="flex flex-1 flex-col gap-1">
            <h2 className="text-[19px] font-semibold text-primary">{r.name}</h2>
            <p className="text-[13px] text-muted">{r.handle.split(" · ")[0]}{r.since && ` · ${r.since}`}</p>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-medium">
              <span className="rounded-full bg-[#f5f6f9] px-2.5 py-1">{r.handle.split(" · ")[1]}</span>
              <span className="flex items-center gap-1.5 rounded-full bg-[#fff4e5] px-2.5 py-1 text-[#b06810]"><Icon name="clock-orange" size={11} />Respond in {r.left}</span>
            </div>
          </div>
          <button type="button" autoFocus onClick={onClose} aria-label="Close" className="text-muted">✕</button>
        </div>
        <hr className="border-line" />
        <div className="flex flex-col gap-3.5">
          {rows.map(([icon, label, value, note]) => (
            <div key={label} className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f5f6f9]"><Icon name={icon} size={15} /></span>
              <div className="flex flex-col gap-0.5">
                <p className="text-xs text-muted">{label}</p>
                <p className="text-sm font-semibold text-primary">{value}</p>
                {note && <p className="text-xs leading-[17px] text-[#8a8a96]">{note}</p>}
              </div>
            </div>
          ))}
        </div>
        {r.message && (
          <div className="flex flex-col gap-1.5 rounded-xl bg-[#f5f6f9] px-4 py-3.5">
            <p className="text-xs font-semibold text-muted">Message from {first}</p>
            <p className="text-sm leading-[21px]">“{r.message}”</p>
          </div>
        )}
        <div className="mt-auto flex justify-end gap-2.5 border-t border-line pt-4">
          <button type="button" onClick={onDecline} className={`${button} border-[#d94848] text-[#d94848]`}>Decline</button>
          <button type="button" onClick={onAccept} className={`${button} border-primary bg-primary text-white`}>Accept</button>
        </div>
      </div>
    </div>
  );
}

const reasons = ["I’m not available then", "Not something I offer", "Fully booked this week", "Other"];

export function DeclineModal({ request: r, onClose, onConfirm }: { request: Request; onClose: () => void; onConfirm: () => void }) {
  useEscape(onClose);
  const [reason, setReason] = useState(reasons[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const first = r.name.split(" ")[0];
  return (
    <div className="fixed inset-0 z-30 flex overflow-y-auto bg-black/40 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="decline-title" onClick={(e) => e.stopPropagation()}
        className="m-auto flex w-full max-w-[560px] flex-col gap-[18px] rounded-[18px] bg-white p-7 text-ink shadow-[0_8px_24px_#00000033]">
        <div className="flex items-center gap-3">
          <div className="flex flex-1 flex-col gap-[3px]">
            <h2 id="decline-title" className="text-[19px] font-semibold text-primary">Decline {first}’s request?</h2>
            <p className="text-[13px] text-muted">{r.when.replace(/ – .*?(AM|PM)/, " $1")} · {r.type} · {r.price}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="text-[15px] text-muted">✕</button>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-[13px] font-semibold">Reason</p>
          <div className="flex flex-wrap gap-2">
            {reasons.map((x) => (
              <button key={x} type="button" aria-pressed={x === reason} onClick={() => setReason(x)}
                className={`rounded-full border px-3 py-[7px] text-[13px] font-medium ${x === reason ? "border-primary bg-primary text-white" : "border-line"}`}>{x}</button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="note" className="text-[13px] font-semibold">Message for {first} <span className="font-normal text-[#8a8a96]">(optional)</span></label>
          <p className="text-xs text-muted">{first} will see this. A short note on why helps.</p>
          <div className="rounded-[10px] border-[1.5px] border-primary px-3.5 pt-3 pb-2.5">
            <textarea id="note" autoFocus rows={2} maxLength={300} value={message} onChange={(e) => setMessage(e.target.value)}
              placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`}
              className="w-full resize-none text-sm leading-[21px] placeholder:text-[#a09fa8] focus:outline-none" />
            <p className="text-right text-[11px] text-[#8a8a96]">{message.length} / 300</p>
          </div>
        </div>
        <label className="flex items-start gap-2.5">
          <input type="checkbox" checked={sendLink} onChange={(e) => setSendLink(e.target.checked)} className="size-[18px] shrink-0 accent-primary" />
          <span className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-primary">Send my booking link so {first} can pick another time</span>
            <span className="text-xs text-muted">They’ll see your open times for the next 30 days.</span>
          </span>
        </label>
        <p className="flex items-center gap-2 rounded-[10px] bg-[#f5f6f9] px-3 py-2.5 text-xs">
          <Icon name="modal-wallet" size={14} />{first} gets {first === "Priya" ? "her" : "his"} {r.price} back automatically. The slot opens up for others.
        </p>
        <div className="flex justify-end gap-2.5">
          <button type="button" onClick={onClose} className={`${button} border-line text-primary`}>Cancel</button>
          <button type="button" onClick={onConfirm} className={`${button} border-[#d94848] bg-[#d94848] text-white`}>Decline request</button>
        </div>
      </div>
    </div>
  );
}
