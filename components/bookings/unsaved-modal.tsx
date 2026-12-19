"use client";

type Props = { to: "leave" | "pricing"; onDiscard: () => void; onSave: () => void; onStay: () => void };

export function UnsavedModal({ to, onDiscard, onSave, onStay }: Props) {
  const tab = to === "pricing";
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-4" onKeyDown={(e) => e.key === "Escape" && onStay()}>
      <div role="alertdialog" aria-modal="true" aria-labelledby="unsaved-title" className="w-full max-w-[440px] rounded-[18px] bg-white p-6 shadow-[0_8px_24px_#00000033]">
        <h2 id="unsaved-title" className="text-[19px] font-semibold text-primary">Save changes to availability?</h2>
        <p className="mt-3 text-sm leading-[21px] text-muted">
          {tab ? "You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost." : "You changed your weekly hours. If you leave now, these changes won’t be saved."}
        </p>
        <div className="mt-4 grid grid-cols-[192px_1fr] gap-2.5 text-sm font-semibold">
          <button type="button" onClick={onDiscard} className="h-[42px] rounded-[10px] border border-line">Discard</button>
          <button type="button" autoFocus onClick={onSave} className="h-10 rounded-[10px] bg-primary text-white">{tab ? "Save availability" : "Save and leave"}</button>
        </div>
        <button type="button" onClick={onStay} className="mt-4 w-full text-[13px] font-semibold">{tab ? "Stay on Availability" : "Keep editing"}</button>
      </div>
    </div>
  );
}
