"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

const social = "flex items-center justify-center gap-2.5 rounded-xl border border-line bg-soft px-6 py-2 font-semibold leading-6";

export function AuthCard({ initialEmail, onContinue, onSendCode, initialMode }: {
  initialEmail: string; initialMode: "email" | "phone";
  onContinue: (email: string) => void; onSendCode: (phone: string) => void;
}) {
  const [email, setEmail] = useState(initialEmail);
  const [mode, setMode] = useState(initialMode);
  const [phone, setPhone] = useState("");
  const isPhone = mode === "phone";
  const valid = isPhone ? /^(91)?\d{10}$/.test(phone.replace(/\D/g, "")) : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <div className="relative w-full max-w-[560px] overflow-hidden rounded-3xl border border-line bg-white text-ink shadow-[0_4px_12px_#00000014]">
      <form onSubmit={(e) => { e.preventDefault(); if (!valid) return; if (isPhone) onSendCode(phone); else onContinue(email); }} className="flex flex-col items-center gap-6 px-6 pb-8 pt-12 sm:px-12">
        <img src="/figma/brand.png" alt="Creators.app" width={72} height={72} className="size-[72px] rounded-full" />
        <div className="flex flex-col gap-1 text-center">
          <h1 className="text-xl font-semibold leading-7">Welcome to Creators.app</h1>
          <p className="leading-6 text-muted">Please sign in or sign up below.</p>
        </div>
        <div className="flex w-full items-center justify-between font-semibold leading-6">
          <label htmlFor="contact">{isPhone ? "Mobile number" : "Email"}</label>
          <button type="button" onClick={() => setMode(isPhone ? "email" : "phone")} className="flex items-center gap-1.5 text-muted">
            <img src={isPhone ? "/figma/envelope.svg" : "/figma/device.svg"} alt="" className="size-4" />
            {isPhone ? "Use Email" : "Use Mobile Number"}
          </button>
        </div>
        <input id="contact" type={isPhone ? "tel" : "email"} value={isPhone ? phone : email}
          onChange={(e) => (isPhone ? setPhone : setEmail)(e.target.value)} placeholder={isPhone ? "+91 00000 00000" : "you@email.com"}
          className="h-14 w-full rounded-lg border border-line px-4 placeholder:text-faint focus:border-primary focus:outline-none" />
        <button type="submit" disabled={!valid}
          className="h-12 w-full rounded-lg bg-primary font-semibold text-white disabled:bg-disabled disabled:text-disabled-ink">
          {isPhone ? "Send Code" : "Continue with Email"}
        </button>
      </form>
      <div className="h-px bg-subtle" />
      {!isPhone && <div className="flex flex-col gap-3 px-6 pb-12 pt-8 sm:px-12">
        <button type="button" className={social}>
          <img src="/figma/google.svg" alt="" className="size-5" />
          Sign in with Google
        </button>
        <button type="button" className={social}>
          <img src="/figma/apple.svg" alt="" className="size-5" />
          Sign in with Apple
        </button>
      </div>}
    </div>
  );
}
