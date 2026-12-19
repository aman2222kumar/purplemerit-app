"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import "@fontsource/inter/400.css";

// Sample password for the existing demo account (no backend).
const DEMO_PASSWORD = "Password@123";

type Props = { email: string; isExisting: boolean; onBack: () => void; onForgot: () => void; onCreate: () => void; onLogin: () => void };

export function PasswordStep({ email, isExisting, onBack, onForgot, onCreate, onLogin }: Props) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [touched, setTouched] = useState(false);
  const valid = isExisting
    ? password.length > 0
    : password.length >= 8 && /[a-z]/i.test(password) && /\d/.test(password) && /[^a-z0-9]/i.test(password);
  const weak = !isExisting && touched && password.length > 0 && !valid;
  const error = wrong ? "Incorrect password. Try again or reset it." : weak ? "Password must be 8+ characters and include a letter, a number, and a symbol." : "";
  const label = isExisting ? "Enter your password" : "Create a password";

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (isExisting) { if (password === DEMO_PASSWORD) onLogin(); else setWrong(true); } else if (valid) onCreate(); }}
      className="relative flex w-full max-w-[560px] flex-col gap-6 rounded-3xl border border-line bg-white p-6 text-ink shadow-[0_4px_12px_#00000014] sm:p-12">
      <button type="button" onClick={onBack} aria-label="Back" className="w-fit">
        <img src="/figma/back.svg" alt="" className="size-4" />
      </button>
      <div className="flex h-14 items-center justify-between gap-3 rounded-lg bg-base px-4">
        <span className="truncate">{email}</span>
        <button type="button" onClick={onBack} className="font-semibold text-primary">Edit</button>
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-medium leading-7">{label}</h1>
        <p className="leading-6 text-muted">
          {isExisting ? "Welcome back! Enter your password to continue." : "You're creating a new Creators.app account."}
        </p>
      </div>
      <div className={`flex flex-col ${isExisting ? "gap-2" : "gap-3"}`}>
        <div className="relative">
          <input type={show ? "text" : "password"} value={password} onChange={(e) => { setPassword(e.target.value); setWrong(false); setTouched(false); }}
            onBlur={() => setTouched(true)} aria-invalid={Boolean(error)}
            aria-label={label} placeholder={label} autoComplete={isExisting ? "current-password" : "new-password"}
            className={`h-14 w-full rounded-lg pl-4 pr-12 placeholder:text-faint focus:outline-none ${wrong ? "border-[1.5px] border-danger" : weak ? "border border-danger" : "border border-line focus:border-primary"}`} />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-4 top-[18px]">
            <img src="/figma/eye.svg" alt="" className="size-5" />
          </button>
        </div>
        {error && (
          <p role="alert" className="flex items-center gap-1.5 font-[Inter] text-xs text-danger">
            <img src="/figma/warning.svg" alt="" className="size-3.5" />
            {error}
          </p>
        )}
        {isExisting ? (
          <button type="button" onClick={onForgot} className="self-end font-semibold leading-6 text-primary">Forgot password?</button>
        ) : !error && (
          <p className="font-[Inter] text-xs text-faint">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
        )}
      </div>
      <button type="submit" disabled={!valid}
        className="h-12 rounded-lg bg-primary font-semibold text-white disabled:bg-disabled disabled:text-disabled-ink">
        {isExisting ? "Log In" : "Create Account"}
      </button>
    </form>
  );
}
