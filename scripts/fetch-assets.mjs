// Figma links expire after 7 days: run once, then commit public/figma.
import { mkdir, writeFile, access } from "node:fs/promises";
const api = "https://www.figma.com/api/mcp/asset/";
const a = api + "2dbc6e3c-637e-4a5f-9aab-d1df03acc56d/";
const b = api + "ce9547f1-62ce-4410-9b18-a4e10643e903/";
const c = api + "b440e310-030a-4aca-aee9-407fcf2ead02/";
const d = api + "fb7b7801-a115-4c4c-ad57-30e3d7e1e0a2/";
const e = api + "343c68fa-4624-41e3-85fe-5b77106de3b3/";
const f = api + "280ccc6b-4199-4dd3-85fd-354518e2c86b/";
const g = api + "da20966c-253d-420f-83ce-e82423575e85/";
const h = api + "4499c6ff-a479-4387-ae22-e1795c957174/";
const files = {
  "b/toast-check.svg": api + "331858f6-5c54-4145-ab7c-324c92d0b47e/4c3fd60a0dbaa954.svg",
  "b/join-video.svg": api + "39b76326-d2b1-41b3-8d98-0c8ba8cabaff/5d6a8418f8d783ab.svg",
  "b/arrow-left.svg": h + "eb09f0344b9e57a9.svg",
  "b/globe.svg": h + "08c58a2e75e88de7.svg",
  "b/tz-caret.svg": h + "a1349349a3aa965b.svg",
  "b/shield.svg": h + "5655250984ca3757.svg",
  "b/panel-video.svg": g + "80bae5adbf1de06e.svg",
  "b/panel-calendar.svg": g + "6f29047fa61c9e21.svg",
  "b/panel-wallet.svg": g + "d04494bd9996b40f.svg",
  "b/modal-wallet.svg": api + "22a91b4a-e651-44d7-8700-f9092c02133b/fea7f14110cb8fa8.svg",
  "b/caret-down.svg": f + "737963f2172f124a.svg",
  "b/book.svg": f + "aa3df075330c6ae7.svg",
  "b/images.svg": f + "4a61abf872110228.svg",
  "b/lightning.svg": f + "219418ef42da516c.svg",
  "b/chat.svg": f + "932b60a5cbef27b5.svg",
  "b/house.svg": f + "a94aa71e8a96c75e.svg",
  "b/calendar.svg": f + "75d9d9b96fc74b18.svg",
  "b/chart.svg": f + "244380f3d6da475a.svg",
  "b/handshake.svg": f + "ab46351387f3efb8.svg",
  "b/wallet.svg": f + "578494bcb125dbc1.svg",
  "b/calendar-action.svg": f + "d9ef20fe55528099.svg",
  "b/broadcast.svg": f + "f8aeae59153180b2.svg",
  "b/trend.svg": f + "404ad4c612aa8d6f.svg",
  "b/caret-right.svg": f + "bd0f451490da5a13.svg",
  "b/avatar-0.svg": f + "5c68ea1332a28abe.svg",
  "b/video.svg": f + "f160e6e1fc08a2ed.svg",
  "b/clock-orange.svg": f + "661053a215935183.svg",
  "b/calendar-small.svg": f + "b092730c0e71cf32.svg",
  "b/clock.svg": f + "3ae5cfef48ac0a11.svg",
  "b/avatar-1.svg": f + "18149fc7dcfa707f.svg",
  "b/phone.svg": f + "64b7959ed85978b5.svg",
  "b/avatar-2.svg": f + "10f9cdd6c3f3e821.svg",
  "b/video-muted.svg": f + "55e7d4b2b0859de7.svg",
  "b/clock-upcoming.svg": f + "10085446225a9c53.svg",
  "b/phone-muted.svg": f + "6ab369391b3acac2.svg",
  "b/avatar-3.svg": f + "96a9ca3907d83b62.svg",
  "b/sparkle.svg": f + "0a6f956d6cf6bbc4.svg",
  "b/caret-right-ai.svg": f + "4aef5ba7f9b4ba8b.svg",
  "b/person-0.png": f + "c4369bb3ffe14037.png",
  "b/person-1.png": f + "6fa781b30032efd7.png",
  "b/person-2.png": f + "037c74e6c3621c8e.png",
  "b/person-3.png": f + "77e811bf74a2643e.png",
  "user.svg": api + "eef682ba-8f6d-4087-a931-8e32b67ae669/5e11e6f6cd18b415.svg",
  "zoom-small.svg": e + "ddb427918660b617.svg",
  "zoom-large.svg": e + "eeaab4feffcb22a3.svg",
  "envelope.svg": d + "eb78efa7b6c20d94.svg",
  "warning.svg": c + "4e50036563544c16.svg",
  "device.svg": a + "a7e3125c979fc470.svg",
  "bg.png": a + "9b8c3e16adcff8f9.png",
  "brand.png": a + "057dd0b102ca9035.png",
  "google.svg": a + "e1495bb293c6c734.svg",
  "apple.svg": a + "f31d87d70f5bb866.svg",
  "back.svg": b + "7eae4cc3190be443.svg",
  "eye.svg": b + "3eefbd2c0450f52f.svg",
};
await mkdir("public/figma/b", { recursive: true });
for (const [name, url] of Object.entries(files)) {
  const path = `public/figma/${name}`;
  if (await access(path).then(() => true, () => false)) continue;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${name}: ${res.status}`);
  await writeFile(path, Buffer.from(await res.arrayBuffer()));
  console.log("saved", name);
}
