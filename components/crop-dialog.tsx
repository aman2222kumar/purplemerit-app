"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";

const BOX = 376; // preview size in the design
const RING = 280; // crop circle

export function CropDialog({ src, onCancel, onSave }: { src: string; onCancel: () => void; onSave: (url: string) => void }) {
  const img = useRef<HTMLImageElement>(null);
  const [natural, setNatural] = useState({ w: 1, h: 1 });
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const scale = Math.max(BOX / natural.w, BOX / natural.h) * zoom;
  const w = natural.w * scale;
  const h = natural.h * scale;
  const clamp = (v: number, size: number) => Math.min(Math.max(v, -(size - BOX) / 2), (size - BOX) / 2);
  const x = clamp(pos.x, w);
  const y = clamp(pos.y, h);

  function save() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = RING;
    const left = (BOX - w) / 2 + x - (BOX - RING) / 2;
    const top = (BOX - h) / 2 + y - (BOX - RING) / 2;
    canvas.getContext("2d")!.drawImage(img.current!, left, top, w, h);
    onSave(canvas.toDataURL("image/png"));
  }

  return (
    <div className="fixed inset-0 z-10 flex overflow-auto bg-white/[.17] p-4">
      <div role="dialog" aria-modal="true" aria-label="Crop your photo"
        className="m-auto flex w-full max-w-[440px] flex-col items-center gap-5 rounded-[20px] bg-white p-8 font-[Inter] text-ink shadow-[0_12px_40px_#00000040]">
        <h2 className="text-[22px] font-bold">Crop your photo</h2>
        <p className="text-center text-[13px] text-muted">For best results, use a PNG or JPG image at least 300 × 300px.</p>
        {/* Fixed 376px preview; the dialog scrolls on very narrow screens. */}
        <div className="relative size-[376px] shrink-0 cursor-move touch-none select-none overflow-hidden rounded-xl"
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) setPos({ x: x + e.movementX, y: y + e.movementY });
          }}>
          <img ref={img} src={src} alt="" draggable={false}
            onLoad={(e) => setNatural({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
            className="absolute max-w-none"
            style={{ width: w, height: h, left: (BOX - w) / 2 + x, top: (BOX - h) / 2 + y }} />
          <div className="absolute left-12 top-12 size-[280px] rounded-full border-2 border-white shadow-[0_0_0_200px_#00000066]" />
        </div>
        <div className="flex w-full items-center gap-3.5">
          <img src="/figma/zoom-small.svg" alt="" className="size-4" />
          <input type="range" min={1} max={3} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))}
            aria-label="Zoom" className="h-1 flex-1 accent-[#d9d9d9]" />
          <img src="/figma/zoom-large.svg" alt="" className="size-5" />
        </div>
        <div className="flex w-full items-center gap-3">
          <button type="button" onClick={onCancel} className="flex-1 py-3.5 text-sm font-medium text-muted">Cancel</button>
          <button type="button" onClick={save} className="h-12 flex-1 rounded-lg bg-primary font-medium text-white">Save Photo</button>
        </div>
      </div>
    </div>
  );
}
