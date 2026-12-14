# Manish Cafe: UI Redesign Spec (exported from Figma)

Source: Figma file `uebNpA7MORAEeIYdGLnS92`. Use `screens/*.png` as the visual target (1:1 at 1440px desktop and 390px mobile). The values below came from Figma's design context.

## Files
| Screen | Desktop | Mobile | Figma node (desktop / mobile) |
|---|---|---|---|
| Landing | screens/01 | screens/02 | 2:2 / 2:13 |
| Login | screens/03 | screens/04 | 4:7 / 4:10 |
| Sign up | screens/05 | screens/06 | 4:13 / 4:16 |
| OTP verify | screens/07 | screens/08 | 4:19 / 4:22 |
| Forgot password | screens/09 | screens/10 | 4:25 / 4:28 |
| Support | screens/11 | screens/12 | 4:31 / 4:36 |

Assets: `assets/hero-controller.png` (hero and auth panels, 697×568) and `assets/gaming-stations.png` (Gaming House bento tile, 550×478). Convert both to WebP in /public. Use lucide-react for icons (gamepad, id-card, code, printer, monitor, arrow-up-right, map-pin, phone, clock, eye, alert-circle, search, message-square, check, lock, smartphone, plus, minus, chevron-down, arrow-left). The design's icons are simple line icons at a 1.5–2px stroke.

## Tokens
Colors
- ink `#0B0D12` (page bg) · footer bg `#0D1016` · panel `#141821` · panel-2 `#1C2230` · line `#2A3142` · strong line `#465366`
- text `#F3F4EA` · text-2 `#ABB2C0` · muted `#8B93A7`
- lime `#C6FF3D` (text on lime: `#0B0D12`) · lime tint bg `#202A18`, border `#465F28`; selected chip bg `#26341B`
- saffron `#FF8A1F` · Seva section bg `#141211` · seva card bg `#201916`, border `#433127` · seva tile bg `#241B17`, border `#493427` · checklist card `#2A1D15` / `#583B27` · seva body text `#C7B5A8` / `#ECD6C3`
- cyan `#3DE0FF` (gaming only) · danger `#FF5A5A` (border), `#FF7878` (helper text) · whatsapp `#25D366` (text on it `#0B2416`)

Fonts (next/font/google): Unbounded 700 (headings, tight tracking ≈ -0.04em), DM Sans 400/700 (body), JetBrains Mono 500 (labels, prices, seat/time chips), Tiro Devanagari Hindi 400 ("सेवा").

Type scale (desktop → mobile)
- Hero headline 95px / line-height 86px → ~56px
- Section H2 46–50px / lh 1.1 → ~30px
- Card titles 28–35px; course titles 25–26px; prices JetBrains 31px
- Body 15–18px (min 15 desktop, 16 mobile) · labels 12px mono uppercase in muted

Shape and effects
- Cards: radius 20px, 1px `line` border. Inputs: h 52px, radius 11px, bg panel-2. Chips and buttons: pill (radius 99px), buttons h 44–52px.
- Navbar: floating pill, h 65px, radius 40px, bg `#141821D6` with backdrop-blur 10px, inset 80px from the page edges, 26px from the top.
- Grain: a subtle noise overlay at ~0.39 opacity across the page (CSS SVG feTurbulence or a tiny noise PNG).
- Layout: max content width 1280px, page gutter 80px on desktop and 20px on mobile.

## Landing sections (in order)
1. Navbar: brand mark (lime 38px square with radius 10 and a ✦), "MANISH CAFE" + "CYBER ZONE" (lime mono), links Gaming/Seva/Courses/Contact, "Login", lime "Book a Seat ↗". Mobile: brand + round menu button.
2. Hero: "● OPEN TODAY · 9AM–10PM" pill (bg `#192117`, border `#344226`). Headline "Play." (lime) / "Print." / "Upskill.", subtext, buttons "Book Gaming Slot ↗" (lime) and "Get Seva Help" (saffron outline), a divider, then 3 stats in JetBrains 23px. Right: a 697×568 card holding the 3D scene (Spline; hero-controller.png as the fallback), the chips "◉ 3D SPLINE SCENE" and "↻ Drag to look around", and "01 / INTERACTIVE STAGE".
3. Ticker: lime band h 66px, rotated 2°, repeating "GAMING ✦ AADHAAR UPDATE ✦ PAN CARD ✦ TALLY PRIME ✦ PS5 ✦ PYTHON ✦ PRINT & SCAN ✦" in Unbounded 23px.
4. Bento ("01 / THE NEIGHBOURHOOD HUB", "Everything you need, one stop."): Gaming House 550×478 (photo plus a bottom gradient, cyan label), Online Seva 338×478 (saffron tint, big faded "सेवा" watermark), Skill Courses 360×261, Cyber Café 360×201. Each card has a round arrow button at the bottom right. Mobile: one column.
5. Booking preview ("02 / GAMING SLOT BOOKING", "Pick your rig. Lock it in."): date chips, a seat grid of 74×63 tiles (available = lime tint, booked = grey, selected = solid lime), a legend, time chips, and a summary card on the right with a "Confirm Booking ↗" button. Reuse the existing gaming-booking-widget logic and only restyle it.
6. Seva ("03 / ONLINE SEVA", "Sarkari kaam, bina tension."): 2 rows of 4 service tiles (219×91), a "BEFORE YOU VISIT" checklist card, and the note "Not sure what you need? Ask at the counter." Section bg `#141211` with a "सेवा" watermark at the top right.
7. Courses ("04 / COMPUTER SKILL SCHOOL", "Learn a skill. Get hired."): 3 cards at staggered heights. The 3rd card is highlighted (lime border, bg `#1C241B`, "✦ Most Popular" tag, lime Enroll button). Each card has a "◈ Certificate" chip and an "Enroll Now ↗" button. Use the real data from site-data.ts.
8. Why us: one panel holding 4 columns "01–04" (lime mono 32px) with 18px bold labels.
9. Visit ("05 / VISIT US", "Drop by. We're nearby."): address/phone/hours rows with 33px icon boxes, a WhatsApp pill, and a map card 680×390 on the right (dark map, lime pin, "MANISH CAFE" label).
10. Footer: links, social icons (36px circles), "Admin Login ↗", "© 2026 Manish Cafe & Cyber Zone", a solid `#1C2230` "MANISH CAFE" wordmark (~150px Unbounded) and "GAMING / SEVA / SKILLS".

## Auth pages
- Header: brand at the left, "← Back to home" at the right ("← Home" on mobile).
- Login and Sign up: a 650×698 image panel on the left (hero-controller.png, dark gradient, chip "MANISH CAFE · CYBER ZONE", headline "Welcome back, player." or "Make it your zone.", the line "◆ THE NEIGHBOURHOOD HUB" in lime), and a 512px form card on the right (panel bg, padding 34px). On mobile the image becomes a short banner above the form.
- OTP and Forgot password: one centered card (~540px) over faint lime orbit rings, with a 48px icon box (lime tint), a label "03 / MOBILE VERIFICATION" or "04 / ACCOUNT RECOVERY", six 69×64 OTP boxes (the active box has a lime border, the error box a red border and tint), and a "← Back to login" link.
- Error state: red border on the input, plus an alert icon and helper text in `#FF7878`.
- IMPORTANT: the backend uses email login. Where the design shows "Mobile Number", keep the real fields (email etc.) and use the design's styling for them.

## Support page
Navbar + footer from the landing page. Then: "How can we help?" (64px) with a search bar (h 64px, lime Search button), category chips (Seva Status uses saffron), a "Real people. Local help." desk card; a Seva tracker card (request ID input, saffron "Track request" button, timeline Submitted → Processing (saffron) → Ready for pickup); an FAQ section (title on the left, accordion on the right, the open item has a lime minus button); and a "Talk to us" card (WhatsApp + Call buttons, a form with Name / Mobile / Topic / Message and a lime "Send message ↗" button).
