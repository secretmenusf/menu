# SF Secret Menu - LLM Context

> Chef-crafted meals delivered weekly to your door. San Francisco Bay Area.

**Live Site**: https://secretmenusf.com (alias: https://sfsecretmenu.com)
**Hosting**: 100% Native Hanzo Cloud Sites Plane (`s3://hanzo-sites/secretmenusf/menu` via Hanzo Edge)

## Tech Stack (100% Native Hanzo Backend & Hosting)

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS + shadcn/ui (Radix) |
| State | React Context + TanStack Query + Zustand |
| Backend / DB / Auth / Storage / Realtime | **Hanzo Base** (`https://secretmenusf.hanzo.app/v1/base/*`) + **Hanzo IAM OAuth2** |
| AI Chat | **Hanzo API** (`https://api.hanzo.ai/v1/chat/completions`) |
| Analytics | **Hanzo Analytics / Hanzo Insights** (zero third-party ad trackers) |
| Support Tickets | **Hanzo Base** (`sm_support_tickets` collection) |
| Payments | Stripe (subscriptions) + Square + Crypto (wagmi/viem) |
| 3D | Three.js + React Three Fiber |
| Hosting & Deploy | **Hanzo Sites Plane** (`hanzo.yml` + `hanzoai/ci/v2/bin/site`) |

## Hanzo Base Collections (`sm_*`)

| Collection | Purpose |
|------------|---------|
| `sm_profiles` | User account, dietary preferences |
| `sm_organizations` | B2B customer accounts |
| `sm_organization_members` | Team roles (owner/admin/member) |
| `sm_organization_credits` | Organization meal credit balances |
| `sm_organization_invoices` | B2B invoices |
| `sm_addresses` | Delivery addresses |
| `sm_subscriptions` | Active subscription state |
| `sm_orders` | Order records with status & live tracking |
| `sm_menu_weeks` | Weekly menu definitions |
| `sm_menu_items` | Meals with nutrition |
| `sm_referrals` | Referral tracking |
| `sm_testimonial_submissions` | Member reviews & media uploads (Hanzo Base S3) |
| `sm_support_tickets` | Customer support & AI chat escalations |
| `sm_user_roles` | Admin/special roles |

## Environment Variables

```env
VITE_HANZO_BASE_URL=https://secretmenusf.hanzo.app
VITE_SITE_VARIANT=menu
VITE_STRIPE_PUBLISHABLE_KEY=
VITE_HANZO_INSIGHTS_URL=
```

## Key Files Reference

- `src/integrations/hanzo-base/client.ts` — Native Hanzo Base client (auth, CRUD, realtime SSE, S3 files)
- `src/integrations/hanzo-base/types.ts` — Strongly typed collection schemas
- `src/services/hanzoGateway.ts` — Hanzo API (`https://api.hanzo.ai`) chat completions
- `src/services/emailService.ts` — Native Hanzo Base support ticket submission
- `src/components/Analytics.tsx` — First-party Hanzo Analytics bridge
- `hanzo.yml` — Native Hanzo Sites Plane deployment manifest

## Commands

```bash
bun install        # Install dependencies
bun run dev        # Start dev server (port 5173)
bun run lint       # Lint TypeScript/React
bun run build      # Build for production
```
