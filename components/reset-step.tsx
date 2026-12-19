/* eslint-disable @next/next/no-img-element */
import "@fontsource/inter/400.css";

type Props = { email: string; sent: boolean; onBack: () => void; onEdit: () => void; onPrimary: () => void; onResend: () => void };

export function ResetStep({ email, sent, onBack, onEdit, onPrimary, onResend }: Props) {
  return (
    <div className="relative flex w-full max-w-[560px] flex-col gap-6 rounded-3xl border border-line bg-white p-6 text-ink shadow-[0_4px_12px_#00000014] sm:p-12">
      <button type="button" onClick={onBack} aria-label="Back" className="w-fit">
        <img src="/figma/back.svg" alt="" className="size-4" />
      </button>
      <div className="flex h-14 items-center justify-between gap-3 rounded-lg bg-base px-4">
        <span className="truncate">{email}</span>
        <button type="button" onClick={onEdit} className="font-semibold text-primary">Edit</button>
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-medium leading-7">{sent ? "Check your inbox" : "Reset your password"}</h1>
        <p className="break-words leading-6 text-muted">
          {sent ? `We've sent a password reset link to ${email}.` : "We'll send a reset link to the email above."}
        </p>
      </div>
      <button type="button" onClick={onPrimary} className="h-12 rounded-lg bg-primary font-semibold text-white">
        {sent ? "Back to Log In" : "Send Reset Link"}
      </button>
      {sent && (
        <button type="button" onClick={onResend} className="w-fit font-[Inter] text-[13px] text-faint">
          Didn&apos;t get it? Resend link
        </button>
      )}
    </div>
  );
}
