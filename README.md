# Kinfold

Family care hub: medication reminders, parent check-ins and shared costs for families caring for a parent from afar.

Designs: Figma file "Kinfold – Family Care Hub (MVP screens)".

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

## Phase 1 (this branch): front end on mock data

| Route | Figma screen | Status |
|---|---|---|
| `/` | 01 · Welcome | Built |
| `/today` | 02 · Today | Built |
| `/meds` | 03 · Medications | Built |
| `/money` | 05 · Money | Built (balances computed in `lib/money.ts`) |
| `/family` | 08 · Family | Built |

| `/onboarding/parent` | 09 · Add parent | Built (form) |
| `/onboarding/reminders` | 10 · Reminder channel | Built (form) |
| `/today/new` | 13 · Today, new family | Built |
| `/activity` | 12 · Activity feed | Built (filters, mark read) |
| `/expenses/new` | 11 · Add expense | Built (live split preview) |
| `/card/[slug]` | 06 · Emergency card | Built (public link, share, print) — try `/card/mama-adebayo-7k2f9q` |
| `/h/[token]` | 07 · Helper link | Built (no login) — try `/h/demo-bisi-12dec` |
| `/sign-in` | 14 · Sign in | Built (magic link, mock) |
| `/sign-in/check-email` | 14b · Check your email | Built (resend cooldown) |
| `/join/[token]` | 15 · Join a family | Built — try `/join/join-adebayo-7k2f` |
| `/family/invite` | 16 · Invite family | Built (WhatsApp share, copy, roles) |
| `/meds/new` | 17 · Add medicine | Built (times, food, pill count) |
| `/family/helper` | 18 · Helper tasks | Built (share / turn off link) |
| `/alerts/[id]` | 19 · Missed check-in alert | Built — try `/alerts/a1` |
| `/money/settle` | 20 · Settle up | Built (computed from balances) |
| `/family/parent` | 21 · Mama’s details | Built (allergies, contacts, public card) |
| `/settings` | 22 · Settings | Built (notification switches) |

Screen 04 (parent check-in) is a WhatsApp/SMS conversation, not a web page; it arrives with the messaging work in Phase 2.
Forms don't save anywhere yet: they navigate onward or show a confirmation.

## Where things live

- `app/globals.css` — design tokens copied from the Figma variables and text styles (`bg-primary`, `text-muted`, `text-h1`, ...)
- `components/ui/` — Button, Badge, Avatar, Card (match the Figma components)
- `components/bottom-nav.tsx` — tab bar
- `lib/mock.ts` — mock data shaped like the planned database tables
- `lib/time.ts` — time zone helpers. Schedule times are always stored in the **parent's** time zone.

## Next

1. Build the remaining Figma screens on mock data.
2. Phase 2: Supabase schema + auth, then the reminder → reply → dashboard loop.

## License

[MIT](LICENSE) © 2026 Ibrahim Ayinde
