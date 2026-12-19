"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Link from "next/link";
import { DeclineModal, DetailsPanel, type Request } from "./request-overlays";
import { Icon } from "./icon";
import { CallNotification } from "./call-notification";
import { useCall } from "./use-call";

const initialRequests: Request[] = [
  { name: "Priya Sharma", avatar: 0, inset: "5% 0 0 0", icon: "video", type: "Video · 30 min", handle: "@priya.wellness · First-time booking", price: "₹1,500", left: "22h", when: "Thu, Oct 8 · 4:00 – 4:30 PM", conflict: true, since: "Fan since Aug 2026", message: "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit." },
  { name: "Rohan Mehta", avatar: 1, inset: "3.5% 5% 0 5%", icon: "phone", type: "Voice · 15 min", handle: "@rohan.lifts · Booked 2 calls before", price: "₹800", left: "40h", when: "Fri, Oct 9 · 11:00 – 11:15 AM", conflict: false },
];
const upcoming = [
  { day: "TODAY", date: 5, name: "Kabir Singh", avatar: 2, inset: "0 7% 0 13%", icon: "video-muted", info: "4:00 – 4:30 PM · Video · 30 min · ₹1,500" },
  { day: "WED", date: 7, name: "Ananya Rao", avatar: 1, inset: "0 9%", icon: "phone-muted", info: "6:00 – 6:15 PM · Voice · 15 min · ₹800" },
  { day: "SAT", date: 10, name: "Meera Iyer", avatar: 3, inset: "10.5% 4% 0 1%", icon: "video-muted", info: "12:00 – 12:30 PM · Video · 30 min · ₹1,500" },
];
const card = "rounded-[14px] border border-line";
const outline = "rounded-[10px] border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-primary";
const chip = "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium";

function Avatar({ name }: { name: string }) {
  return <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-[11px] font-semibold">{name[0]}</span>;
}

function Heading({ title, count }: { title: string; count: number }) {
  return (
    <h2 className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.6px] text-muted">
      {title}<span className="rounded-full bg-[#f5f6f9] px-[7px] py-0.5 tracking-normal text-primary">{count}</span>
    </h2>
  );
}

export function Dashboard() {
  const [requests, setRequests] = useState(initialRequests);
  const [viewing, setViewing] = useState<Request | null>(null);
  const [declining, setDeclining] = useState<Request | null>(null);
  const [declined, setDeclined] = useState<Request | null>(null);
  const [menu, setMenu] = useState<string | null>(null);
  const [calls, setCalls] = useState(upcoming);
  const call = useCall();
  const live = call === "live";
  const joinable = live || call === "window";
  const resolve = (name: string) => {
    setRequests((list) => list.filter((r) => r.name !== name));
    setViewing(null);
    setDeclining(null);
  };

  return (
    <main className="flex min-w-0 max-w-[1180px] flex-1 flex-col gap-8 px-5 pt-8 pb-12 lg:px-10">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-semibold text-primary">Bookings</h1>
          <p className="text-sm text-muted">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <Link href="/bookings/availability" className="flex items-center gap-2 rounded-[10px] border border-line px-[18px] py-[11px] text-sm font-semibold text-primary">
          <Icon name="calendar-action" />Manage availability &amp; Pricing
        </Link>
      </header>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(224px,1fr))] gap-6 border-b border-line pb-6">
        {["Total live streams", "Total video calls", "Total audio calls", "Total bookings"].map((label) => (
          <div key={label} className="flex h-[134px] flex-col gap-5 rounded-[7px] border border-[#ededed] p-2.5">
            <div className="flex h-16 items-start gap-[5px] rounded bg-[#f5f5f5] p-1.5">
              <span className="rounded bg-[#e5deeb] p-0.5"><Icon name="broadcast" size={15} /></span>
              <div className="leading-[1.4]"><p className="text-[15px] text-[#757575]">{label}</p><p className="text-lg font-semibold text-black">1,000</p></div>
            </div>
            <p className="flex items-center gap-1.5 text-[#339933]"><Icon name="trend" size={17} /><b className="font-medium">+12</b><span className="text-[#929292]">from last week</span></p>
          </div>
        ))}
      </section>

      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <p className="flex items-center gap-1 self-end text-sm font-medium">Past calls<Icon name="caret-right" size={12} /></p>

          <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Heading title="NEEDS YOUR RESPONSE" count={requests.length} />
              <p className="text-xs text-[#8a8a96]">Unanswered requests expire after 48h, or 2h before the call</p>
            </div>
            {requests.map((r) => (
              <article key={r.name} className={`${card} flex flex-col gap-3.5 p-5 ${viewing?.name === r.name ? "!border-2 !border-primary" : ""}`}>
                <div className="flex items-start gap-2">
                  <Avatar name={r.name} />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2"><h3 className="text-[15px] font-semibold text-primary">{r.name}</h3><span className={chip}><Icon name={r.icon} size={12} />{r.type}</span></div>
                    <p className="text-[13px] text-muted">{r.handle}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <p className="text-[15px] font-semibold text-primary">{r.price}</p>
                    <span className={`${chip} bg-[#fff4e5] text-[#b06810]`}><Icon name="clock-orange" size={11} />Respond in {r.left}</span>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-2">
                  <p className="flex items-center gap-1.5 text-[13px] font-medium"><Icon name="calendar-small" size={14} />{r.when}</p>
                  {declined && r.name === "Rohan Mehta" && <p className="text-[13px] text-muted">&quot;Quick fitness Q&amp;A, following up on your last reel.&quot;</p>}
                  {r.conflict && <p className="flex items-center gap-1.5 rounded-md bg-[#f5f6f9] px-2 py-1 text-[11px] font-medium"><Icon name="clock" size={11} />1 other request for this time · the first one you accept gets the slot</p>}
                </div>
                <div className="flex items-center gap-2.5">
                  <button type="button" onClick={() => setViewing(r)} className="mr-auto flex items-center gap-1 text-[13px] font-medium">View details<Icon name="caret-right" size={12} /></button>
                  <button type="button" onClick={() => setDeclining(r)} className={outline}>Decline</button>
                  <button type="button" onClick={() => resolve(r.name)} className="rounded-[10px] bg-primary px-3.5 py-2 text-[13px] font-semibold text-white">{declined ? "✓ Accept" : "Accept"}</button>
                </div>
              </article>
            ))}
          </section>

          <section className="flex flex-col gap-3">
            <Heading title="UPCOMING" count={calls.length} />
            <div className={`${card} divide-y divide-line`}>
              {calls.map((u, i) => (
                <div key={u.name} className="flex items-center gap-4 px-5 py-4">
                  <div className={`flex w-[54px] shrink-0 flex-col items-center gap-0.5 rounded-[10px] py-2 font-semibold ${i ? "bg-[#f5f6f9]" : "bg-primary"}`}>
                    <span className={`text-[10px] tracking-[0.5px] ${i ? "text-[#8a8a96]" : "text-[#c8c7d0]"}`}>{u.day}</span>
                    <span className={`text-lg ${i ? "text-primary" : "text-white"}`}>{u.date}</span>
                  </div>
                  <Avatar name={u.name} />
                  <div className="-ml-2 flex min-w-0 flex-1 flex-col gap-1 self-start pt-1">
                    <p className="text-sm font-semibold text-primary">{u.name}</p>
                    <p className="flex items-center gap-2 text-[13px] text-muted"><Icon name={u.icon} size={13} /><span className="truncate">{u.info}</span></p>
                  </div>
                  {i ? <button type="button" className={outline}>Details</button> : joinable ? (
                    <>
                      <span className={`${chip} ${live ? "bg-[#fdecec] text-[#be2828]" : "bg-[#e9f9ef] text-[#1a9e58]"}`}>{live ? "● Live" : "◷ Starts in 8 min"}</span>
                      <button type="button" className={`flex items-center gap-2 rounded-[10px] px-3.5 py-2 text-[13px] font-semibold text-white ${live ? "bg-[#d94848]" : "bg-primary"}`}><Icon name="join-video" size={13} />{live ? "Join now" : "Join"}</button>
                    </>
                  ) : <span className="flex items-center gap-1.5 text-xs font-medium"><Icon name="clock-upcoming" size={12} />Starts in 2h 15m</span>}
                  <div className="relative shrink-0">
                    <button type="button" aria-label="More" aria-expanded={menu === u.name} onClick={() => setMenu(menu === u.name ? null : u.name)} className="size-[34px] font-bold">⋯</button>
                  </div>
                </div>
              ))}
            </div>
            {menu && (
              <button type="button" onClick={() => { setCalls([]); setMenu(null); }} className="mt-8 h-12 self-center rounded-[10px] bg-[#e5484d] px-[22px] text-[13px] font-medium text-white">Cancel all upcoming calls</button>
            )}
          </section>
        </div>

        <aside className="flex w-full flex-col gap-4 xl:w-[340px] xl:shrink-0">
          {declined && (
            <>
              <div className="grid grid-cols-2 gap-4">
                {[["Needs your response", "03", "2 from fans · 2 from brands"], ["Upcoming this week", "05", "Next: Today, 4:00 PM"]].map(([title, value, note]) => (
                  <div key={title} className={`${card} flex flex-col gap-3 p-3.5`}>
                    <p className="text-[13px] font-medium text-muted">{title}</p>
                    <p className="text-2xl font-semibold">{value}</p>
                    <p className="text-xs text-[#8a8a96]">{note}</p>
                  </div>
                ))}
              </div>
              <div className={`${card} flex flex-col gap-2.5 px-5 py-6`}>
                <p className="text-[13px] font-medium text-muted">Earned from calls · Oct</p>
                <p className="text-[26px] font-semibold">₹24,300</p>
                <p className="text-xs text-[#8a8a96]">+18% vs September</p>
              </div>
            </>
          )}
          <div className="flex flex-col gap-3.5 rounded-[14px] bg-primary p-5 text-[#c8c7d0]">
            <div className="flex items-center justify-between text-xs font-medium"><span className="rounded-full bg-[#2e2d34] px-2.5 py-1 text-[11px]">{live ? "Live now" : "Next call"}</span>{live ? "Started 2 min ago" : call === "window" ? "in 8 min" : "in 2h 15m"}</div>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-[#2e2d34] text-[15px] font-semibold text-white">K</span>
              <div className="flex flex-col gap-[3px]"><p className="text-[15px] font-semibold text-white">Kabir Singh</p><p className="text-xs">Today · 4:00 PM · Video · 30 min</p></div>
            </div>
            {joinable ? (
              <button type="button" className={`h-[30px] rounded-[10px] text-[13px] font-semibold ${live ? "bg-[#d94848] text-white" : "bg-white text-primary"}`}>{live ? "Join now" : "Join call"}</button>
            ) : <p className="rounded-[10px] bg-[#2e2d34] px-3.5 py-2 text-center text-[13px] font-semibold">Opens at 3:50 PM</p>}
            <p className="text-[11px] text-[#8a8a96]">{live ? "Kabir is waiting for you." : call === "window" ? "Check your camera and mic in the lobby before Kabir joins." : "You can join 10 minutes before the call."}</p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-[13px] font-medium text-primary">
            <Icon name="sparkle" /><p className="flex-1">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
            <span className="flex items-center gap-1 font-semibold">View all<Icon name="caret-right-ai" size={12} /></span>
          </div>
        </aside>
      </div>
      {viewing && <DetailsPanel request={viewing} onClose={() => setViewing(null)} onAccept={() => resolve(viewing.name)} onDecline={() => { setDeclining(viewing); setViewing(null); }} />}
      {declining && <DeclineModal request={declining} onClose={() => setDeclining(null)} onConfirm={() => { setDeclined(declining); resolve(declining.name); }} />}
      {declined && (
        <div role="status" className="fixed bottom-6 left-1/2 z-40 flex w-max max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-xl bg-[#1a9e58] px-4 py-3 text-[13px] font-medium text-white shadow-[0_8px_24px_#00000040]">
          <Icon name="toast-check" />
          Request declined · {declined.name.split(" ")[0]} is refunded {declined.price}
          <button type="button" className="font-bold underline" onClick={() => {
            setRequests(initialRequests.filter((r) => r.name === declined.name || requests.some((x) => x.name === r.name)));
            setDeclined(null);
          }}>Undo</button>
        </div>
      )}
      <CallNotification />
    </main>
  );
}
