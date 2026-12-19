import type { Metadata } from "next";
import Link from "next/link";
import { Sidebar } from "@/components/bookings/sidebar";
import { Icon } from "@/components/bookings/icon";

export const metadata: Metadata = { title: "Get started · Creators.app" };

const badge = "flex size-7 items-center justify-center rounded-lg bg-[#f5f6f9] text-[13px] font-semibold";

export default function IntroPage() {
  return (
    <div className="flex min-h-dvh bg-white text-ink">
      <Sidebar />
      <main className="flex min-w-0 max-w-[1180px] flex-1 flex-col gap-5 px-5 pt-[42px] pb-8 lg:px-10">
        <header className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-semibold text-primary">Bookings</h1>
          <p className="text-sm text-muted">Get booked for 1:1 calls by fans and brands.</p>
        </header>

        <section className="relative min-h-[403px] overflow-hidden rounded-[20px] bg-primary px-6 py-12 text-white sm:px-14 sm:py-14">
          <div className="relative z-10 flex max-w-[520px] flex-col items-start">
            <p className="text-[11px] font-semibold tracking-[1.5px] text-[#a09fa8]">BOOKINGS · 1:1 CALLS</p>
            <h2 className="mt-4 text-3xl font-semibold leading-[46px] sm:text-[38px]">Get paid for your time,<br />and let brands come to you</h2>
            <p className="mt-4 text-sm leading-[22px] text-[#c8c7d0]">Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.</p>
            <Link href="/bookings/availability" className="mt-6 flex h-12 items-center gap-3 rounded-xl bg-white px-[22px] text-sm font-semibold text-primary">Set up bookings <span aria-hidden>↗</span></Link>
            <p className="mt-4 text-xs text-[#8a8a96]">Takes about 3 minutes. Nothing goes live until you share your link.</p>
          </div>

          {/* Decorative preview, wide screens only */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
            {[180, 300, 420].map((d) => (
              <span key={d} className="absolute rounded-full border border-white/10" style={{ width: d, height: d, left: 906 - d / 2, top: 194 - d / 2 }} />
            ))}
            <div className="absolute top-[124px] left-[712px] w-[262px] rotate-3 rounded-2xl bg-white p-4 text-primary shadow-[0_16px_32px_#00000066]">
              <div className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-[#f5f6f9] text-[10px] font-semibold">P</span>
                <div className="flex-1"><p className="text-[13px] font-semibold">Priya Sharma</p><p className="text-[10px] text-muted">Video · 30 min · Thu 4:00 PM</p></div>
                <p className="text-[13px] font-semibold">₹1,500</p>
              </div>
              <div className="mt-2.5 flex gap-1.5 text-center text-xs font-semibold">
                <span className="flex-1 rounded-[10px] border border-line py-2">Decline</span>
                <span className="flex-1 rounded-[10px] bg-primary py-2 text-white">Accept</span>
              </div>
            </div>
            <p className="absolute top-[261px] left-[826px] flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-primary"><Icon name="handshake" size={12} />Nike wants a collab call</p>
          </div>
        </section>

        <section className="rounded-2xl border border-line">
          <div className="flex items-center justify-between gap-3 border-b border-line px-7 py-[18px]">
            <h2 className="text-[11px] font-semibold tracking-[1px] text-muted">GET STARTED · 2 STEPS + 2 s OPTIONAL</h2>
            <p className="flex items-center gap-1 text-[11px] text-muted"><span className="h-1 w-7 rounded bg-line" /><span className="mr-2 h-1 w-7 rounded bg-line" />0 of 2 done</p>
          </div>
          <div className="grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="flex flex-col items-start gap-3 p-7">
              <span className={badge}>1</span>
              <h3 className="text-base font-semibold text-primary">Set your hours &amp; prices</h3>
              <p className="text-[13px] text-muted">Pick when people can book you and what each call costs — all on one page.</p>
              <Link href="/bookings/availability" className="mt-2 flex items-center gap-2 rounded-[10px] bg-primary px-3.5 py-2.5 text-[13px] font-semibold text-white">
                <span className="invert"><Icon name="calendar-action" size={13} /></span>Set hours &amp; prices
              </Link>
            </div>
            <div className="flex flex-col items-start gap-3 p-7">
              <span className={badge}>2</span>
              <h3 className="flex items-center gap-2.5 text-base font-semibold text-primary">Let AI take brand calls<span className="rounded-full bg-[#f5f6f9] px-2.5 py-1 text-[11px] font-medium">Optional</span></h3>
              <p className="text-[13px] leading-5 text-muted">Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
