"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthCard } from "./auth-card";
import { PasswordStep } from "./password-step";
import { ResetStep } from "./reset-step";
import { OtpStep } from "./otp-step";
import { ProfileStep } from "./profile-step";

// Sample data standing in for a backend "does this account exist?" check.
const EXISTING_EMAILS = ["aanya@example.com"];

export function AuthFlow() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState<"email" | "password" | "reset" | "sent" | "otp" | "profile">("email");

  return (
    <main className="relative flex min-h-dvh items-center justify-center bg-white p-4">
      <img src="/figma/bg.png" alt="" className="absolute inset-0 size-full object-cover" />
      <div className={`absolute inset-0 ${step === "email" ? "bg-white/80 backdrop-blur-[2px]" : "bg-white/50 backdrop-blur-[9.3px]"}`} />
      {step === "email" ? (
        <AuthCard initialEmail={email} initialMode={phone ? "phone" : "email"}
          onSendCode={(value) => { setPhone(value); setStep("otp"); }} onContinue={(value) => { setPhone(""); setEmail(value); setStep("password"); }} />
      ) : step === "profile" ? (
        <ProfileStep onDone={() => router.push("/website")} />
      ) : step === "otp" ? (
        <OtpStep phone={phone} onBack={() => setStep("email")} onVerified={() => setStep("profile")} />
      ) : step === "password" ? (
        <PasswordStep email={email} isExisting={EXISTING_EMAILS.includes(email.toLowerCase())} onBack={() => setStep("email")} onForgot={() => setStep("reset")} onLogin={() => router.push("/bookings")} onCreate={() => setStep("profile")} />
      ) : (
        <ResetStep email={email} sent={step === "sent"} onEdit={() => setStep("email")}
          onBack={() => setStep(step === "sent" ? "reset" : "password")}
          onPrimary={() => setStep(step === "sent" ? "password" : "sent")} onResend={() => setStep("reset")} />
      )}
    </main>
  );
}
