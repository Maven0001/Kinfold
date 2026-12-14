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

Not built yet: 04 parent check-in (WhatsApp, not a web page), 06 emergency card, 07 helper link, 09–10 onboarding, 11 add expense, 12 activity, 13 empty state.

## Where things live

- `app/globals.css` — design tokens copied from the Figma variables and text styles (`bg-primary`, `text-muted`, `text-h1`, ...)
- `components/ui/` — Button, Badge, Avatar, Card (match the Figma components)
- `components/bottom-nav.tsx` — tab bar
- `lib/mock.ts` — mock data shaped like the planned database tables
- `lib/time.ts` — time zone helpers. Schedule times are always stored in the **parent's** time zone.

## Next

1. Build the remaining Figma screens on mock data.
2. Phase 2: Supabase schema + auth, then the reminder → reply → dashboard loop.
