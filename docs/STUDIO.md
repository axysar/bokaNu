# THE STUDIO — bokaNu foundation & launch kit

Binding Council conditions: keep the board true; no fabricated proof; localStorage ≠ office-wide truth.

## Mode

**D — Audit & Elevate** (product existed) with launch assets produced.

---

## Eight crafts — scores

| Craft | Score | Evidence |
|---|---|---|
| Strategy & Positioning | was WEAK → fixed | One-liner, ICP, alternatives, objections now in `src/lib/brand.ts` + `/why` |
| Brand & Identity | PASS | Pine/mist, Fraunces+Figtree, recognizable without logo test |
| UX & Product Design | was WEAK → fixed | Clearer availability, name memory, empty/loading, labels, skip link |
| UI & Visual Craft | was WEAK → fixed | Semantic CSS tokens declared; Button/States components |
| Content & Copy | was WEAK → fixed | Outcome headline, honest trust line, recover-oriented errors |
| Motion & Interaction | was WEAK → fixed | `prefers-reduced-motion` respected |
| Go-to-Market | was FAIL → fixed | Wedge + channels + tier plan below |
| Growth & Marketing | WEAK | North-star defined; content engine deferred until one office activates |

---

## Declared system (Part III)

- **Type:** Fraunces (display — Nordic warmth) + Figtree (UI — calm scanning). Two faces only.
- **Scale:** display 3.5rem → micro 0.75rem (`src/lib/brand.ts`).
- **Space:** 4px ladder (`--space-1`…`--space-16`).
- **Color:** mist canvas, ink text, pine action, amber caution — semantic names in `:root`.
- **Motion:** 200ms interactions, 350ms page enter; reduced-motion disables.

---

## Positioning (settled)

**One-liner:** bokaNu helps small offices book shared rooms, desks, and gear without the whiteboard that gets erased.

**Category:** Shared-resource booking board (not a workplace suite).

**ICP:** Ops-minded teammate in a 10–80 person office. Trigger: double-booked room / missing projector / parking by shout.

**Pricing:** Free pilot board. Value metric later = seats or assets under management — not chosen until shared storage exists. No fake tiers.

**Primary channel:** Founder-led install into one friendly office (Slack pin + lobby tablet).  
**Secondary:** Indie maker / LinkedIn post to ops-minded founders.  
**Rejected:** Paid ads (no activation data). Product Hunt optional after one office activates on the shared board.

---

## Launch plan

| Tier | When | What | Success |
|---|---|---|---|
| Quiet | Now | Deploy one Node instance; pin Slack link | ≥10 real bookings / 5 workdays |
| Beta | After quiet | 2–3 friend offices; collect “would you miss this?” | ≥3 people say yes unprompted |
| Public | After beta | Landing push + PH optional | Activation = first booking another person sees on another device |

**North-star:** Weekly bookings that are not seed data.  
**Inputs:** time-to-first-booking, conflict blocks / week, cancel confirmations used.  
**Check-in:** 14 days after quiet install.

### Shared board status (updated)

Shared file API shipped (`/api/bookings` → `data/bookings.json`). Multi-device truth works on one long-running server. Serverless ephemeral FS remains an open risk.

---

## Demo script (≤90s)

1. (10s) “This is our shared board — rooms, desks, van, parking. No login.”  
2. (20s) Open home → point at Clear today / N today.  
3. (30s) Book Meeting Room A → name → confirm → “It’s on the board.”  
4. (20s) Open Bookings + Calendar — same reservation. Try overlapping slot — blocked.  
5. (10s) “Whiteboard erased. This doesn’t.”

---

## Launch posts (ready to paste)

### LinkedIn / X

Whiteboard booking dies overnight.  
bokaNu is a no-login board for rooms, desks, gear, and parking — name, time, done. Conflicts blocked.  
Pilot: one office, one browser (or shared tablet) until we sync everyone.  
Try it: [URL]

### Slack (internal install)

Pin this: [URL]  
Book shared stuff here instead of the hallway. Leave your real name. Cancel only what you’re sure about.

### Email to friendly office lead

Subject: Try our shared booking board this week  

Hi [Name] — we built a simple board for rooms/desks/gear with no signup. It’s on one browser for the pilot so we learn before multi-device sync.  

If the team makes 10 real bookings in 5 days, we’ll know it’s worth hardening.  

Link: [URL]  
— [You]

---

## Next action

Install on one real office shared machine and start the 14-day quiet metric clock.
