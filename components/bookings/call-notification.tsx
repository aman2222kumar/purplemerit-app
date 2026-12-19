"use client";
import { useState } from "react";
import { useCall } from "./use-call";
import { Icon } from "./icon";

export function CallNotification() {
  const call = useCall();
  const live = call === "started";
  const [closed, setClosed] = useState(false);
  if ((!live && call !== "soon") || closed) return null;
  const snooze = () => { setClosed(true); setTimeout(() => setClosed(false), 5 * 60_000); };
  return (
    <div role="alert" className="fixed top-5 right-5 z-40 flex w-[360px] max-w-[calc(100vw-40px)] flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-[0_12px_32px_#0000002e]">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-[15px] font-semibold">K</span>
        <div className="flex flex-1 flex-col gap-[3px]">
          {live ? <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.4px] text-[#be2828]"><span className="size-2 rounded-full bg-[#d94848]" />LIVE NOW</p>
            : <p className="text-[11px] font-semibold tracking-[0.4px] text-muted">STARTS IN 10 MIN</p>}
          <p className="text-[15px] font-semibold text-primary">{live ? "Kabir is waiting — your call has started" : "Your call with Kabir is coming up"}</p>
          <p className="text-xs text-muted">Kabir Singh · Video · 30 min</p>
        </div>
        <button type="button" onClick={() => setClosed(true)} aria-label="Close" className="text-[13px] text-[#8a8a96]">✕</button>
      </div>
      <div className="flex gap-2 text-[13px] font-semibold">
        <button type="button" onClick={live ? () => setClosed(true) : snooze} className="flex-1 rounded-[10px] border border-line py-2 text-primary">{live ? "Dismiss" : "Remind me in 5 min"}</button>
        <button type="button" className={`flex flex-1 items-center justify-center gap-2 rounded-[10px] py-2 text-white ${live ? "bg-[#d94848]" : "bg-primary"}`}><Icon name="join-video" size={14} />{live ? "Join now" : "Open lobby"}</button>
      </div>
    </div>
  );
}
