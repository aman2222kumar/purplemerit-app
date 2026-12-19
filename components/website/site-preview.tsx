const card = "rounded-[10px] bg-base";

function Tile({ className = "" }: { className?: string }) {
  return <span className={`flex items-center justify-center bg-[#d0cfcc] text-xs ${className}`}>▧</span>;
}

export function SitePreview({ color, font }: { color: string; font: string }) {
  const accent = { background: color };
  return (
    <div aria-label="Website preview" className="h-[756px] w-[793px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_#00000012]">
      <div className="flex h-[43px] items-center gap-2 bg-base px-4">
        {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-[#d0cfcc]" />)}
        <span className="ml-1 rounded-full bg-white px-3 py-1 text-[13px] text-muted">creators.app/aanya</span>
      </div>
      <div style={{ fontFamily: font }}>
        <div className="flex h-10 items-center gap-[18px] border-b border-line px-[22px] text-[9px] font-semibold">
          <span className="border-b border-primary py-1">Home</span><span className="text-muted">Exclusive</span>
          <span className="ml-auto">Log In</span>
          <span style={accent} className="rounded-md px-3.5 py-2 text-white">Join</span>
          <span className="text-muted">➤</span>
        </div>
        <div className="grid grid-cols-[209px_300px_164px] gap-[13px] px-[43px] pt-7">
          <div className="flex flex-col gap-3.5">
            <div className={`${card} overflow-hidden text-center`}>
              {/* Drop your exported photos in public/ as site-cover.jpg and site-avatar.jpg */}
              <div className="h-[218px] rounded-[10px] bg-cover bg-center" style={{ backgroundImage: "url(/site-cover.jpg), linear-gradient(#66708c, #d99b9b 65%, #221d24)" }} />
              <div className="relative mx-auto -mt-7 size-[58px] rounded-full border-2 bg-[#c9908c] bg-cover" style={{ borderColor: color, backgroundImage: "url(/site-avatar.jpg)" }} />
              <p className="mt-1.5 text-xs font-bold">Maya Chen ✓</p>
              <p className="mx-3 mt-2 text-[8px] leading-[10px] text-muted">Yoga teacher &amp; wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time <b style={{ color }}>see more</b></p>
              <div className="flex gap-1.5 px-3 pt-2 text-[9px] font-semibold">
                <span style={accent} className="flex-1 rounded-md py-2 text-white">Send Enquiry</span><span className="flex-1 rounded-md border border-line bg-white py-2">Connect ⌄</span>
              </div>
            </div>
            <div className={`${card} overflow-hidden p-1.5`}>
              <p className="text-[10px] font-bold">Highlights</p>
              <div className="mt-3 flex gap-[7px] text-center text-[7px]">
                {["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"].map((x) => <span key={x} className="flex w-[30px] shrink-0 flex-col gap-2"><span className="h-8 rounded bg-white" />{x}</span>)}
              </div>
            </div>
          </div>
          <div className="text-[9px]">
            <div className="flex gap-1.5 font-semibold">
              <span className="rounded-lg bg-ink px-2.5 py-1.5 text-white">All</span>
              <span className="rounded-lg border border-line px-2.5 py-1.5">Members Only</span><span className="rounded-lg border border-line px-2.5 py-1.5">Public</span>
            </div>
            <p className="mt-2 font-bold">Recent</p>
            <p className="my-2 text-[8px] text-muted"><b>📌 Pinned</b> 1h ago</p>
            <div className="grid h-[185px] grid-cols-[174px_1fr_1fr] grid-rows-2 gap-px overflow-hidden rounded-lg">
              <Tile className="row-span-2" /><Tile /><Tile /><Tile /><span className="flex items-center justify-center bg-[#545350] text-xs font-bold text-white">+3</span>
            </div>
            <p className="border-b border-line py-2.5">Sunday market haul + what’s in my studio bag this week</p>
            <p className="mt-2 text-[8px] text-muted">2h ago</p>
            <p className="mt-1.5 border-b border-line pb-3 leading-[11px]">Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward, and the...<b className="mt-1 block">see more</b></p>
            <p className="my-2 text-[8px] text-muted">5h ago</p>
            <div className="grid h-[185px] grid-cols-[174px_1fr] grid-rows-2 gap-px overflow-hidden rounded-lg"><Tile className="row-span-2" /><Tile /><Tile /></div>
          </div>
          <div className="text-[9px]">
            <div className="flex h-[152px] flex-col items-start rounded-xl p-2.5 text-white" style={{ background: `linear-gradient(135deg, ${color}, #1f1830 70%)` }}>
              <span className="rounded bg-white/15 px-1.5 py-1 text-[7px] font-bold">● UPCOMING EVENT</span>
              <p className="mt-auto text-[11px] font-bold leading-[14px]">Live Q&amp;A: Building a Slow Morning Routine</p>
              <span className="mt-3 rounded-md bg-white px-2.5 py-1.5 font-semibold text-primary">Set Reminder</span>
            </div>
            <p className="mt-5 flex items-center justify-between text-[10px] font-bold">Subscriptions<span className="text-[8px]">View all ›</span></p>
            {[["Community", "₹199", "Community posts & Lives"], ["Inner Circle", "₹599", "Everything + 1:1 access"]].map(([name, price, note]) => (
              <div key={name} className={`${card} mt-2 p-2.5`}>
                <p className="font-bold">{name}</p>
                <p className="text-xs font-bold">{price}<span className="text-[8px] font-normal text-muted"> /mo</span></p>
                <p className="my-1.5 text-[8px] text-muted">{note}</p>
                <span style={accent} className="block rounded-md py-2 text-center font-semibold text-white">Subscribe</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
