"use client";
import Link from "next/link";
import { useState } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/700.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/600.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/urbanist/400.css";
import "@fontsource/urbanist/600.css";
import { SitePreview } from "./site-preview";

const colors = [["Purple", "#5b2dff"], ["Charcoal", "#000000"], ["Orange", "#ff5000"], ["Red", "#ea2b1f"]];
const fonts = [["Geist", "var(--font-geist-sans)"], ["Figtree", "Figtree"], ["DM Sans", "'DM Sans'"], ["Urbanist", "Urbanist"]];
const perks = [["🖼", "Post exclusive content for your subscribers"], ["▭", "Sell memberships & one-off unlocks"], ["🔗", "Replace every other bio link with this one"]];
const panel = "rounded-2xl border border-line bg-white shadow-[0_4px_16px_#0000000a]";

export function WebsitePreview() {
  const [color, setColor] = useState(colors[0][1]);
  const [font, setFont] = useState(fonts[0][1]);
  return (
    <main className="min-h-dvh bg-white px-4 py-9 font-[Inter] text-ink lg:px-12">
      <div className="mx-auto max-w-[1344px]">
        <header className="text-center">
          <h1 className="text-[31px] font-bold leading-10">Here&apos;s your website</h1>
          <p className="text-[15px] text-muted">Preview and customize the look — you can always change this later.</p>
        </header>
        <div className="mt-11 flex flex-col gap-6 xl:flex-row xl:items-start">
          <div className="min-w-0 overflow-x-auto xl:w-[793px]">
            <SitePreview color={color} font={font} />
          </div>
          <div className="flex flex-1 flex-col gap-3.5">
            <section className={`${panel} px-7 pt-7 pb-[75px]`}>
              <h2 className="text-xl font-bold">Make it yours</h2>
              <p className="mt-6 text-sm text-muted">Pick a look for your site. You can change this anytime.</p>
              <h3 className="mt-6 text-sm font-medium text-muted">Color</h3>
              <div className="mt-5 flex gap-4">
                {colors.map(([name, value]) => (
                  <button key={name} type="button" aria-pressed={color === value} onClick={() => setColor(value)} className="flex w-[48px] flex-col items-center gap-2 text-xs text-muted">
                    <span className={`flex size-12 items-center justify-center rounded-full border-2 ${color === value ? "border-primary" : "border-transparent"}`}><span className="size-9 rounded-full" style={{ background: value }} /></span>
                    {name}
                  </button>
                ))}
              </div>
              <h3 className="mt-5 text-sm font-medium text-muted">Font</h3>
              <div className="mt-5 flex flex-col gap-2.5">
                {fonts.map(([name, value]) => (
                  <button key={name} type="button" aria-pressed={font === value} onClick={() => setFont(value)} style={{ fontFamily: value }}
                    className={`flex h-11 items-center gap-3 rounded-[10px] border bg-base px-4 text-sm ${font === value ? "border-[1.5px] border-primary" : "border-line"}`}>
                    <span className="text-lg">Aa</span>{name}
                  </button>
                ))}
              </div>
            </section>
            <ul className={`${panel} flex flex-col gap-5 px-7 py-7`}>
              {perks.map(([icon, text]) => <li key={text} className="flex items-center gap-3 text-base text-muted"><span aria-hidden className="w-5 text-center grayscale">{icon}</span>{text}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-[17px] text-base">
          <Link href="/bookings/intro" className="flex h-16 items-center rounded-lg bg-[#5b2dff] px-[21px] font-medium text-white">Complete Building the Website</Link>
          <Link href="/bookings" className="flex h-16 w-[215px] items-center justify-center rounded-lg border border-line bg-soft">Skip to Dashboard</Link>
        </div>
      </div>
    </main>
  );
}
