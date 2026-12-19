import { Icon } from "./icon";

const groups = [
  ["OVERVIEW", [["house", "Home"], ["calendar", "Bookings"], ["chat", "Messages"], ["chart", "Analytics"]]],
  ["MAIN", [["handshake", "Brands & Work"], ["lightning", "DM Automation"], ["images", "Scheduling Posts"]]],
  ["MORE", [["wallet", "Wallet & Earnings"], ["book", "Learn & Earn"]]],
] as const;
const avatar = "flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2b2b2b] text-xs font-semibold text-white";

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-[266px] shrink-0 flex-col gap-5 overflow-y-auto border border-[#c0bebc] bg-[#f5f6f9] px-5 py-6 lg:flex">
      <div className="flex items-center gap-2 font-semibold"><span className="size-6 rounded-md bg-primary" />Creators.app</div>
      <div className="flex flex-col gap-2">
        <p className="pt-1 pb-1.5 text-xs leading-4 text-faint">YOUR WEBSITE</p>
        <div className="flex h-14 items-center gap-2.5 rounded-xl border border-line bg-white px-2.5 text-[13px] font-medium">
          <span className={avatar}>AK</span><span className="flex-1 truncate">creators.app/aanya</span><Icon name="caret-down" />
        </div>
      </div>
      {groups.map(([title, items]) => (
        <nav key={title} className="flex flex-col gap-0.5">
          <p className="px-2.5 pt-1 pb-1.5 text-xs leading-4 text-faint">{title}</p>
          {items.map(([icon, label]) => (
            <div key={label} className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-[9px] ${label === "Bookings" ? "border-line bg-white" : "border-transparent"}`}>
              <Icon name={icon} /><span className="flex-1">{label}</span>
              {label === "Brands & Work" && <span className="flex size-[18px] items-center justify-center rounded-full bg-[#e5484d] text-xs text-white">3</span>}
            </div>
          ))}
        </nav>
      ))}
      <div className="mt-auto flex h-[63px] shrink-0 items-center gap-2.5 rounded-xl border border-line bg-white px-2.5">
        <span className={avatar}>KD</span>
        <div className="min-w-0 flex-1"><p className="text-sm font-semibold">Karina Dang</p><p className="truncate text-[11px] text-faint">karinadang.design@gmail.com</p></div>
        <div><span className="block rotate-180"><Icon name="caret-down" /></span><Icon name="caret-down" /></div>
      </div>
    </aside>
  );
}
