# Business case — bokaNu

Investor / founder tier. **Do not invent numbers.** Rows marked `todo` need human input.

## 1. Business model and pricing logic

**Settled (`docs/STUDIO.md`):** Free pilot board. No fake tiers on a pricing page.  
**Value metric (open):** seats **or** assets under management — not chosen while durable shared storage story was incomplete. Shared file API now ships on Node; durable DB for serverless remains open (`INDEX.md` decision #3).  
**Who pays (draft/open):** likely the company / ops budget if paid later — unconfirmed.

What may appear on a future pricing page: only capabilities from `capability-matrix.md`.

## 2. Unit economics

| Item | Status | Notes |
|---|---|---|
| Cost to serve one Booking | todo | Mostly storage + tiny compute; human support unknown |
| Gross margin at 1 office | todo | |
| Gross margin at 20 offices | todo | |
| Support burden of no-login cancel wars | todo | Product risk, not just COGS |

## 3. Market map and sizing

| Segment | Lead? | Size | Status |
|---|---|---|---|
| 10–80 person offices, ops-minded champion | **yes (ICP)** | todo | Qualitative only |
| Coworking / flex operators | no | todo | |
| Schools / clinics shared gear | no | todo | |

Lead with ICP from `messaging.icp`. Do not print TAM/SAM/SOM without a cited method.

## 4. Competitive landscape and defensibility

**Alternatives (shipped messaging):** whiteboard/stickies, Slack thread, Outlook/Google room finder (rooms only), verbal claim.  
**Not a thin wrapper claim we can prove yet:** defensibility today is **workflow fit + honesty** (multi-asset board, no login, conflict refusal), not a proprietary model.  
**What could compound:** office-specific catalog + habit on the lobby tablet + booking history — **draft**, needs evidence after quiet install.

## 5. Milestone roadmap

From `docs/STUDIO.md`:

| Tier | When | What | Success |
|---|---|---|---|
| Quiet | Now | Deploy one Node instance; Slack pin | ≥10 real bookings / 5 workdays |
| Beta | After quiet | 2–3 friend offices | ≥3 people say they’d miss it unprompted |
| Public | After beta | Landing push; PH optional | Activation = booking another person sees on another device |

**Next action (studio):** install on one real office shared machine; start 14-day quiet metric clock.

## 6. Team and hiring plan

| Role | Status |
|---|---|
| Current team | todo — not in repo |
| Next hire | todo |
| Review cadence for brand pack | draft: refresh INDEX on each substantive product change |

## Governance

- Canon drafts (enemy, never-list, who-pays) require founder tick before “canon lock.”  
- Marketing claims require a capability-matrix cell.  
- Pack version bumps in `CHANGELOG.md`.
