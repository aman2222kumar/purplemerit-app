# Creators.app – Login and Booking Flows

PurpleMerit Full Stack Developer assignment (frontend), built from the provided Figma design.

- **Live app:** _add your deployed link_
- **Repository:** _add your GitHub link_

**Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS v4.
There is no backend: all data is sample data held in memory, so a page refresh resets it.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build: `npm run build && npm start`.

Images and icons are in `public/`. Best viewed on a desktop window 1440px wide.

## Demo credentials

| Use | Value |
|---|---|
| Existing account | `aanya@example.com` / `Password@123` |
| New account | any other valid email |
| New password rule | 8+ characters with a letter, a number and a symbol |
| Mobile number | any 10-digit number, e.g. `98765 43210` |
| OTP | `123456` |
| Taken username | `aanya` |

## Login flow (start at `/`)

| Check | Steps |
|---|---|
| Existing user | Enter the demo email and password, then **Log In**. Opens the bookings dashboard. |
| Wrong password | Use the demo email with any other password. |
| Password reset | **Forgot password?** → **Send Reset Link** (no email is sent). |
| New user | Enter a new email → create a password → complete profile → website preview. |
| Weak password | Type `weak123` and click outside the field. |
| Mobile and OTP | **Use Mobile Number** → **Send Code** → enter `123456`. Any other code shows the error. |
| Username taken | On the profile screen, enter `aanya` and **Continue**. |
| Photo crop | Upload a PNG or JPG, then drag and zoom. |
| File too large | Upload an image over 5MB. |
| Upload failed | Start at `/?upload=fail`, reach the profile screen, upload a photo and **Save Photo**. **Try Again** succeeds. |
| Website preview | `/website`: change the colour and font. |

## Booking flow

| Check | Where / steps |
|---|---|
| First-time intro | `/bookings/intro` |
| Dashboard | `/bookings` |
| Request details | **View details** on a request |
| Decline and undo | **Decline** → **Decline request** → **Undo** |
| Cancel all calls | **⋯** on an upcoming call → **Cancel all upcoming calls** |
| Join window open | `/bookings?call=window` |
| Call live | `/bookings?call=live` |
| 10-minute notification | `/bookings?call=soon` |
| Call started notification | `/bookings?call=started` |

## Availability (`/bookings/availability`)

| Check | Steps |
|---|---|
| Add hours | **+** beside a day |
| Copy hours | **Copy** beside Monday |
| Copy again | Copy Monday to the default days, then **Copy** beside Tuesday |
| Unavailable days | **Add unavailable days**, pick Oct 20 and Oct 22 |
| Save | Change anything → **Save availability** |
| Leave with unsaved changes | Change something → **← Bookings** |
| Switch tab with unsaved changes | Change something → **Pricing** |

The calendar treats 12 October 2026 as "today" to match the design's sample dates.

## Project structure

```
app/            routes: /, /website, /bookings, /bookings/intro, /bookings/availability
components/     login and profile steps
components/bookings/   dashboard, popups, availability
components/website/    website preview
public/         images and icons
```

## Known limitations

- The Pricing tab has no content: no Pricing frame was available.
- The invalid email error state is not built.
- Brands/Fans tabs and brand call scheduling are not built.
- Google/Apple sign-in, Past calls, upcoming call Details, Join/Open lobby and most sidebar items are visual only.
- Some spacing and colours were matched by eye from exported frames, and some small icons are stand-ins.
- Small screens have not been tested.
