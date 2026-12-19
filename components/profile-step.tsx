"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/700.css";
import { CropDialog } from "./crop-dialog";
import { UploadFailed } from "./upload-failed";

const TAKEN = ["aanya"]; // sample data, no backend
const input =
  "h-14 w-full rounded-lg border border-line px-4 text-base focus:outline-none";

export function ProfileStep({ onDone }: { onDone: () => void }) {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [username, setUsername] = useState("");
  const [taken, setTaken] = useState(false);
  const [source, setSource] = useState<string | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [fileError, setFileError] = useState("");
  const [failed, setFailed] = useState<string | null>(null);
  const [retried, setRetried] = useState(false);

  // No backend: fails when offline, or once with ?upload=fail in the address.
  function upload(url: string, retry = false) {
    const demo =
      !retry &&
      !retried &&
      new URLSearchParams(window.location.search).get("upload") === "fail";
    setSource(null);
    if (retry) setRetried(true);
    if (!navigator.onLine || demo) setFailed(url);
    else {
      setAvatar(url);
      setFailed(null);
    }
  }
  const ready = first.trim() && last.trim() && username.trim();
  const base = first.trim().toLowerCase() || username;

  function changeUsername(value: string) {
    setUsername(value.toLowerCase().replace(/[^a-z0-9._]/g, ""));
    setTaken(false);
  }

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (TAKEN.includes(username)) setTaken(true);
          else onDone();
        }}
        className="relative flex w-full max-w-[440px] flex-col items-center gap-6 rounded-2xl border border-line bg-white px-6 py-12 font-[Inter] text-ink shadow-[0_4px_16px_#0000000f] sm:px-10"
      >
        <h1 className="text-[28px] font-bold leading-[34px]">
          Complete your profile
        </h1>
        <p className="text-sm text-muted">This is how fans will see you.</p>
        <label className="relative size-[90px] cursor-pointer">
          <span
            className={`flex size-full items-center justify-center overflow-hidden rounded-full bg-[#d9d9d9] ${fileError ? "border-[1.5px] border-[#e5484d]" : ""}`}
          >
            {avatar ? (
              <img
                src={avatar}
                alt="Your photo"
                className="size-full object-cover"
              />
            ) : (
              <img src="/figma/user.svg" alt="" className="size-[45px]" />
            )}
          </span>
          <span className="absolute bottom-0 right-0 flex size-[22px] items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
            +
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg"
            aria-label="Upload photo"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const badType = !/image\/(png|jpeg)/.test(file.type);
              const tooBig = file.size > 5 * 1024 * 1024;
              setFileError(
                tooBig
                  ? "This file is too large. Please use a PNG or JPG under 5MB."
                  : badType
                    ? "Please use a PNG or JPG under 5MB."
                    : "",
              );
              if (!badType && !tooBig) setSource(URL.createObjectURL(file));
              e.target.value = "";
            }}
          />
        </label>
        {fileError && (
          <p
            role="alert"
            className="flex items-center gap-1.5 text-xs text-[#a4262c]"
          >
            <img src="/figma/warning.svg" alt="" className="size-3.5" />
            {fileError}
          </p>
        )}
        <div className="flex w-full gap-3 text-[13px] font-medium text-muted">
          {(
            [
              ["First Name", first, setFirst],
              ["Last Name", last, setLast],
            ] as const
          ).map(([label, value, set]) => (
            <label key={label} className="flex min-w-0 flex-1 flex-col gap-1.5">
              {label}
              <input
                value={value}
                onChange={(e) => set(e.target.value)}
                className={`${input} font-normal text-ink focus:border-primary`}
              />
            </label>
          ))}
        </div>
        <div className="flex w-full flex-col gap-1.5">
          <label
            htmlFor="username"
            className="text-[13px] font-medium text-muted"
          >
            Username
          </label>
          <input
            id="username"
            value={username}
            onChange={(e) => changeUsername(e.target.value)}
            aria-invalid={taken}
            className={`${input} ${taken ? "!border-[1.5px] !border-danger" : "focus:border-primary"}`}
          />
          {taken && (
            <>
              <p
                role="alert"
                className="flex items-center gap-1.5 text-xs text-danger"
              >
                <img src="/figma/warning.svg" alt="" className="size-3.5" />
                This username is already taken.
              </p>
              <div className="flex flex-wrap items-start gap-2 text-xs">
                <span className="text-[#73737a]">Try:</span>
                {[
                  `${base}.${last.trim().toLowerCase() || "creator"}`,
                  `${base}_${last.trim().charAt(0).toLowerCase() || "c"}`,
                  `its${base}`,
                ].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => changeUsername(s)}
                    className="rounded-full bg-[#f2f2f5] px-2.5 py-1 text-[#17171c]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        <p className="text-xs text-faint">creators.app/{username}</p>
        <button
          type="submit"
          disabled={!ready || Boolean(fileError)}
          className={`h-12 w-full rounded-lg bg-[#592EFF] font-medium text-white ${fileError ? "disabled:bg-[#8a8a94]" : "disabled:bg-disabled disabled:text-disabled-ink"}`}
        >
          Continue
        </button>
      </form>
      {source && (
        <CropDialog
          src={source}
          onCancel={() => setSource(null)}
          onSave={(url) => upload(url)}
        />
      )}
      {failed && (
        <UploadFailed
          onCancel={() => setFailed(null)}
          onRetry={() => upload(failed, true)}
        />
      )}
    </>
  );
}
