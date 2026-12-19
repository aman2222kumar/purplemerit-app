/* eslint-disable @next/next/no-img-element */
export function UploadFailed({ onCancel, onRetry }: { onCancel: () => void; onRetry: () => void }) {
  return (
    <div className="fixed inset-0 z-20 flex overflow-y-auto p-4" onKeyDown={(e) => e.key === "Escape" && onCancel()}>
      <div role="alertdialog" aria-modal="true" aria-label="Upload failed" className="m-auto flex w-full max-w-[440px] flex-col items-center rounded-[20px] bg-white p-8 font-[Inter] text-ink shadow-[0_12px_40px_#00000040]">
        <h2 className="text-[22px] font-bold">Upload failed</h2>
        <p className="mt-5 text-[13px] text-muted">Check your connection and try again.</p>
        <div className="mt-5 flex aspect-square w-full flex-col items-center justify-center gap-4 rounded-xl bg-base">
          <span className="flex size-14 items-center justify-center rounded-full bg-white text-2xl">⚠</span>
          <p className="text-sm font-medium">Upload failed</p>
        </div>
        <div className="mt-5 grid w-full grid-cols-[1fr_206px] gap-3 text-sm">
          <button type="button" onClick={onCancel} className="font-medium text-muted">Cancel</button>
          <button type="button" autoFocus onClick={onRetry} className="h-12 rounded-lg bg-primary font-medium text-white">Try Again</button>
        </div>
      </div>
    </div>
  );
}
