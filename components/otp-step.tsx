"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";

const DEMO_CODE = "123456"; // no SMS backend

export function OtpStep({ phone, onBack, onVerified }: { phone: string; onBack: () => void; onVerified: () => void }) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [wrong, setWrong] = useState(false);
  const [seconds, setSeconds] = useState(30);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const code = digits.join("");

  useEffect(() => {
    if (seconds === 0) return;
    const id = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);

  // Handles typing, pasting and SMS autofill from any box.
  function fill(index: number, value: string) {
    const chars = value.replace(/\D/g, "").split("");
    const next = [...digits];
    if (!chars.length) next[index] = "";
    chars.slice(0, 6 - index).forEach((c, i) => (next[index + i] = c));
    setDigits(next);
    setWrong(false);
    if (chars.length) inputs.current[Math.min(index + chars.length, 5)]?.focus();
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (code === DEMO_CODE) onVerified(); else setWrong(true); }}
      className="relative flex w-full max-w-[560px] flex-col gap-6 rounded-3xl border border-line bg-white p-6 text-ink shadow-[0_4px_12px_#00000014] sm:p-12">
      <button type="button" onClick={onBack} aria-label="Back" className="w-fit">
        <img src="/figma/back.svg" alt="" className="size-4" />
      </button>
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-medium leading-7">Enter verification code</h1>
        <p className="leading-6 text-muted">We sent a 6-digit code to {phone}.</p>
      </div>
      <div className="flex justify-between gap-2">
        {digits.map((digit, i) => (
          <input key={i} ref={(el) => { inputs.current[i] = el; }} value={digit} inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"} aria-label={`Digit ${i + 1}`} autoFocus={i === 0}
            onFocus={(e) => e.target.select()} onChange={(e) => fill(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === "Backspace" && !digit && i > 0) inputs.current[i - 1]?.focus(); }}
            className={`aspect-square w-full min-w-0 max-w-14 rounded-lg text-center font-[Inter] text-xl font-medium focus:outline-none ${wrong ? "border-[1.5px] border-danger text-danger" : "border border-line focus:border-primary"}`} />
        ))}
      </div>
      {wrong && (
        <p role="alert" className="flex items-center gap-1.5 font-[Inter] text-xs text-danger">
          <img src="/figma/warning.svg" alt="" className="size-3.5" />
          That code didn&apos;t match. Try again.
        </p>
      )}
      <p className="flex justify-center gap-1 text-xs">
        <span className="text-muted">Didn&apos;t get a code?</span>
        {seconds > 0 ? (
          <span>Resend in 00:{String(seconds).padStart(2, "0")}</span>
        ) : (
          <button type="button" onClick={() => { setSeconds(30); setDigits(Array(6).fill("")); setWrong(false); }}>Resend code</button>
        )}
      </p>
      <button type="submit" disabled={code.length < 6}
        className="h-12 rounded-lg bg-primary font-semibold text-white disabled:bg-disabled disabled:text-disabled-ink">
        Verify
      </button>
    </form>
  );
}
