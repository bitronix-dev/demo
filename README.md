# BITRONIX — KYC + Trade Platform

A Next.js 14 (App Router) full-stack prototype covering two onboarding journeys for a digital-asset trading platform:

- **Journey 1 — LINE OA / LIFF**: bot link → email + password in a LIFF mini app → email OTP → Sumsub KYC in LIFF → webhook updates → Flex Message confirmation → trade flow.
- **Journey 2 — Website**: register → email OTP → login → dashboard with KYC badge → Sumsub WebSDK embedded in-page → webhook updates → unlock trade.

Tech stack: **Next.js 14 + TypeScript + Tailwind CSS**, with an in-memory mock backend, mock Sumsub WebSDK, mock LIFF profile, and a TH/EN language toggle.

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

To run a production build:

```bash
npm run build
npm run start
```

Type-check only:

```bash
npm run typecheck
```

## Routes

### Website
| Path | Description |
| --- | --- |
| `/` | Landing page |
| `/register` | Email + password sign-up |
| `/verify-email?email=…` | Enter 6-digit code (mock: `000000`) |
| `/login` | Sign-in |
| `/dashboard` | Wallet, KYC badge, recent orders |
| `/kyc` | Embedded Sumsub WebSDK (mock) |
| `/trade` | Buy/sell BTC or ETH with OTP step |

### LIFF (mini app)
| Path | Description |
| --- | --- |
| `/liff` | LIFF entry / menu |
| `/liff/register` | Mini register form, captures `lineUserId` |
| `/liff/verify-email?email=…` | Code entry |
| `/liff/kyc` | Sumsub WebSDK inside LIFF |

### Admin console
| Path | Description |
| --- | --- |
| `/admin/login` | Admin sign-in |
| `/admin` | Overview — totals, KYC breakdown, live audit feed |
| `/admin/users` | Users list with search + KYC filter |
| `/admin/users/[id]` | User detail — wallet, KYC actions (approve / reject / reset / sync / deep-link to Sumsub), freeze, orders |
| `/admin/kyc` | KYC queue tabbed by status, bulk approve/reject + deep-link |
| `/admin/orders` | Order log with filters and 24h volume |
| `/admin/pricing` | Per-asset buy/sell markup with live preview |

**Seed admin** (auto-created on first server start): `admin@bitronix.local` / `admin1234`

You can simulate a LIFF profile by adding query params:

```
/liff/register?userId=U1234567890&name=สมชาย
```

### API
| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Create user, issue email code |
| POST | `/api/auth/verify-email` | Verify code, issues session cookie |
| PUT  | `/api/auth/verify-email` | Resend email code |
| POST | `/api/auth/login` | Email + password |
| POST | `/api/auth/logout` | Destroy session |
| GET  | `/api/auth/me` | Current user |
| POST | `/api/kyc/start` | Generate Sumsub access token (mock) |
| GET  | `/api/kyc/status` | Current KYC status |
| POST | `/api/kyc/webhook` | Sumsub callback — updates user status |
| GET  | `/api/wallet/balance` | THB/BTC/ETH balances |
| GET  | `/api/trade/price?asset=BTC\|ETH` | Mock realtime price |
| POST | `/api/trade/order` | Place an order (requires KYC + OTP) |
| GET  | `/api/trade/order` | Order history |
| POST | `/api/otp/send` | Issue OTP for purpose (mock: `123456`) |
| GET  | `/api/line/flex?name=register_link` | Returns Flex JSON for testing |

### Admin API
| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/admin/auth/login` | Admin sign-in |
| POST | `/api/admin/auth/logout` | |
| GET  | `/api/admin/auth/me` | Current admin |
| GET  | `/api/admin/stats` | Dashboard totals |
| GET  | `/api/admin/users?q=&status=` | List users |
| GET  | `/api/admin/users/[id]` | User detail incl. Sumsub deep link |
| POST | `/api/admin/users/[id]/kyc` | `{ action: approve\|reject\|reset\|sync, reason? }` |
| POST | `/api/admin/users/[id]/freeze` | Freeze account |
| DELETE | `/api/admin/users/[id]/freeze` | Unfreeze |
| GET  | `/api/admin/orders?side=&asset=&userId=` | All orders |
| GET  | `/api/admin/pricing` | All markup configs |
| PUT  | `/api/admin/pricing` | `{ asset, buyMarkupPct, sellMarkupPct }` |
| GET  | `/api/admin/audit?limit=` | Live audit log |

Markup is applied in `/api/trade/price?asset=BTC&side=buy`. The response includes `basePrice`, `buyPrice`, `sellPrice`, plus the matching `markup` so clients can show the spread.

## Mock secrets

| Code | Value |
| --- | --- |
| Email verification code | `000000` |
| Trade OTP | `123456` |
| Starting wallet balance | ฿100,000 |

## Architecture notes

### Sumsub integration

The file `src/components/SumsubMockSdk.tsx` renders a placeholder for the real WebSDK. To go live:

```tsx
import snsWebSdk from "@sumsub/websdk";

const sdk = snsWebSdk
  .init(accessToken, () =>
    fetch("/api/kyc/start", { method: "POST" })
      .then((r) => r.json())
      .then((r) => r.accessToken),
  )
  .withConf({ lang: "th" })
  .on("idCheck.onApplicantStatusChanged", (e) => {
    // optionally refetch /api/kyc/status
  })
  .build();

sdk.launch("#sumsub-container");
```

The server-side `/api/kyc/start` already returns `{ accessToken, applicantId, levelName }` in the right shape — replace the body of `src/lib/sumsub-mock.ts` with a real `generateAccessToken` call to Sumsub's REST API.

### Webhook

`/api/kyc/webhook` accepts either the real Sumsub payload (`type: applicantReviewed`, `reviewResult.reviewAnswer: GREEN|RED`) or the simplified `{ applicantId, result: "approved"|"rejected"|"review" }` used by the mock SDK. **Verify the `x-payload-digest` signature header in production.** Inside this handler is also where you would push a Flex message back to the user via the LINE Messaging API.

### LIFF integration

`src/lib/liff-mock.ts` fakes `liff.init()` and `liff.getProfile()`. To go live:

```ts
import liff from "@line/liff";
await liff.init({ liffId: process.env.NEXT_PUBLIC_LIFF_ID! });
const profile = await liff.getProfile();
```

### LINE Flex Messages

Two equivalent sources:

- `src/lib/flex-templates.ts` — parameterised JS factories used by the live `/api/line/flex` endpoint.
- `flex-templates/*.json` — static JSON suitable for pasting into the [Flex Message Simulator](https://developers.line.biz/flex-simulator/).

Available templates: `register-link`, `kyc-approved`, `kyc-rejected`, `trade-confirm`, `otp-prompt`, `order-summary`.

### Storage

All data lives in an in-memory `Map` exposed via `globalThis.__store__` (see `src/lib/store.ts`). State is **not** persisted across server restarts. Swap to Prisma / Postgres for production.

### Auth

- Session cookie: `cg_session`, HttpOnly, 7 days.
- Passwords hashed with `scrypt` (Node `crypto`).
- For real deployment, set `secure: true` on the cookie and add CSRF protection on state-changing routes.

## End-to-end demo flow

1. Open `http://localhost:3000`.
2. Click **Get started** → register `a@a.com` / `password1`.
3. Enter `000000` on the verify page → you land on `/kyc`.
4. Click **Start KYC** → click **Submit: Approve** in the Sumsub mock.
5. Status flips to *Approved*. Click **Trade** → buy `0.005 BTC`.
6. Review → OTP screen → enter `123456` → order placed.
7. Back to **Dashboard** to see balances and history.

For the LIFF journey, do the same starting from `http://localhost:3000/liff`.

## Project structure

```
src/
  app/
    layout.tsx                 root layout, LangProvider
    page.tsx                   landing
    register/, login/, verify-email/, dashboard/, kyc/, trade/
    liff/
      page.tsx, register/, verify-email/, kyc/
    api/
      auth/{register,verify-email,login,logout,me}/route.ts
      kyc/{start,status,webhook}/route.ts
      wallet/balance/route.ts
      trade/{price,order}/route.ts
      otp/send/route.ts
      line/flex/route.ts
  components/
    WebShell.tsx, LiffShell.tsx
    LangToggle.tsx, StatusBadge.tsx, SumsubMockSdk.tsx
  contexts/
    LangContext.tsx
  lib/
    store.ts                   in-memory DB + password hashing
    auth.ts                    cookie helpers
    i18n.ts                    TH/EN dictionary
    types.ts
    sumsub-mock.ts
    liff-mock.ts
    flex-templates.ts
flex-templates/                static JSON for the Flex Simulator
```

## What to add next for production

- Real persistence (Prisma + Postgres / DynamoDB).
- Real Sumsub credentials (`SUMSUB_APP_TOKEN`, `SUMSUB_SECRET_KEY`) — server only.
- LINE Messaging API client (`@line/bot-sdk`) for outbound Flex messages from `/api/kyc/webhook`.
- Real email sender (Resend, SES) for email verification codes.
- Rate limiting on `/api/auth/*` and `/api/otp/send`.
- Audit log on every trade and KYC state change.
- CSRF tokens on POST routes (e.g. `next-csrf`).
