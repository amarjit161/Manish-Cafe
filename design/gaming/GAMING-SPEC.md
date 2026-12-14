# Gaming page redesign (Figma nodes 11:2 desktop, 11:45 mobile)

Visual targets: screens/13-gaming-desktop.png (1440px) and screens/14-gaming-mobile.png (390px).
Use the same tokens, fonts and components as /design/DESIGN-SPEC.md.

Section order (follow the MOBILE order; the desktop frame has "What's inside" misplaced below the footer by mistake):
1. Hero: "01 / GAMING FLOOR" (cyan mono), "Gaming" / "House" (House in lime), subtext, spec chips (RTX 3060 · 16GB RAM · ₹60/hr), a live pill "● N STATIONS FREE NOW", and the controller scene card on the right (Spline with the hero-controller fallback).
2. Booking panel "Pick your rig. Lock it in.": step indicator 01 STATION → 02 DATE & TIME → 03 CONFIRM, then 3 columns (stations | date, duration, times | sticky YOUR SLOT summary).
   - Station tiles: available = lime tint #202A18 with border #465F28; booked = grey with a "BOOKED" tag; selected = solid lime with a check icon. PS5 tiles get a gamepad icon and a cyan "PS5" tag.
   - Times: past or booked = struck through, with a "Past"/"Booked" sub-label in #5B6375; selected = bg #26341B, lime border. Footnote: "Times are local to the café (IST)."
   - Summary: station name (Unbounded), date · range · duration (mono), "₹60 × 2 hrs = ₹120", TOTAL in lime mono, "Pay at the counter", lime "Confirm Booking ↗" button. Empty state: "Select a station to start".
   - Mobile: the summary becomes a sticky bottom bar ("YOUR SLOT PC-04 · 2 hrs · ₹120" plus a lime "Confirm" button), and the date chips scroll sideways.
3. Rates "Simple pricing.": Hourly ₹60/hr (STANDARD, lime tint). Happy Hours and Party Pack are marked EDIT ME: hide them until the owner gives real values (put them behind a constant).
4. What's inside: bento with "Pro gear" (gaming-stations image), PS5 lounge, Fast internet, AC & comfy seats (cyan icons).
5. Floor rules 01–04.
6. Gaming FAQ (4 accordion items, the first one open).
7. Footer.
