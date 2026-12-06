# Plans and billing (Free, Plus, Pro)

## v9: Payme (Humo, Uzcard, Visa/Mastercard in Uzbekistan) — used first when set up

The student presses **Choose**, PhyLingo creates an order and sends them to Payme's page. Payme then
calls PhyLingo's Merchant API endpoint (`/api/payme`) to check the order, create the transaction and
perform it. On perform the plan is switched on for **30 days**; paying again adds 30 more days. Nothing
renews automatically. A payment cancelled after it was performed takes those days back.

Set these in Vercel → Project → Settings → Environment Variables (Production), then redeploy:

| Variable | Value |
|---|---|
| `PAYME_MERCHANT_ID` | the cashbox (kassa) id from business.payme.uz |
| `PAYME_KEY` | the cashbox key; the **test key** while testing, then the live key |
| `PAYME_PRICE_PLUS` | Orbit · Explorer price in so'm, e.g. `59000` |
| `PAYME_PRICE_PRO` | Pulsar · Scholar price in so'm, e.g. `99000` |
| `PAYME_TEST` | `1` while testing (checkout.test.paycom.uz); remove it to go live |

In the Payme business cabinet, for the cashbox:
- **Endpoint URL**: `https://phylingo.vercel.app/api/payme`
- **Account field**: `order_id`

Test in Payme's sandbox (test.paycom.uz) first: it runs Payme's own checks against the endpoint. The
admin Payments card (/admin → Overview) shows which settings are set, the prices and the endpoint.
When Payme is set up, the Plans page uses it and Stripe is not used.

## v8: Stripe (cards: Visa, Mastercard, UnionPay, Discover)

PhyLingo now has a built-in Stripe integration. The learner presses **Choose** on the Plans table,
and PhyLingo creates a Stripe Checkout session. The learner then enters the card number, expiry date
and CVC on **Stripe's own page**. PhyLingo's server never receives card details. A Stripe webhook
updates the learner's plan.

Set these in Vercel → Project → Settings → Environment Variables (never in the code):

| Variable | Value |
|---|---|
| `STRIPE_SECRET_KEY` | `sk_test_…` first (test mode), later `sk_live_…` |
| `STRIPE_PRICE_PLUS` | the `price_…` id of a monthly recurring price for Orbit · Explorer |
| `STRIPE_PRICE_PRO` | the `price_…` id of a monthly recurring price for Pulsar · Scholar |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` from a webhook endpoint `https://<your site>/api/stripe/webhook` listening to `customer.subscription.created`, `customer.subscription.updated` and `customer.subscription.deleted` |
| `PUBLIC_ORIGIN` (optional) | e.g. `https://phylingo.vercel.app`, used for the return links |

Once all four are set, the Plans page shows the prices from Stripe and the Choose buttons, and paid
perks (unlimited hearts, more streak freezes, lab studies, battle history) switch on for subscribers.
In Stripe → Settings → Payment methods, card payments cover Visa, Mastercard, UnionPay and Discover.
Test with Stripe's test card `4242 4242 4242 4242`, any future expiry and any CVC.


**Status: no payment provider is connected. Nobody can be charged.** Every learner is on Free,
the Plans page says "Pricing is being prepared", and `/api/checkout` answers *not configured*.

## Where things live

| What | File |
|---|---|
| Plan limits and the comparison table (edit here) | `lib/plans.json` |
| Entitlements, webhook, checkout (server) | `lib/plans.mjs` |
| AI allowance per plan (server) | `api/index.js` → `withAllowance` |
| Plan in the app (read-only, from the server) | `src/services/plans.ts` |
| Plans page | `src/pages/Plans.tsx` |

`lib/plans.json`:

- `aiRequestsPerDay`: Free 3, Plus 20, Pro 100. Counted per learner per Tashkent day, only for
  answers the AI actually gave. Failed or unconfigured requests cost nothing. Signed-in learners are
  counted by their pseudonymous player id; guests by a hash of their network address.
- `expandedLabs`, `battleStats`: which features each plan includes.
- `gateWhenBillingInactive` (default `false`): while billing is not configured, features that will
  belong to a paid plan stay open to everyone, so nothing a learner can use today disappears. Set it to
  `true` only once plans can actually be bought.

Plans never change XP or leaderboard scores. When a paid plan ends, learning progress, certificates
and achievements stay.

Note: laboratory experiments and battle statistics run in the learner's browser, so for those the app
enforces what the server's entitlement says, but a determined user could bypass it by modifying the
app. The AI allowance is enforced by the server and cannot be bypassed that way.

## Connecting a payment provider

1. Pick a provider (for Uzbekistan, e.g. Payme or Click; elsewhere, e.g. Stripe). Use its **test mode**
   first.
2. Write a small adapter (a separate Vercel function or a service) that receives the provider's
   webhooks, verifies them the provider's way, and forwards a neutral event to
   `POST /api/billing/webhook` with the header
   `x-phylingo-signature: sha256=<hex HMAC-SHA256 of the raw body, keyed with BILLING_WEBHOOK_SECRET>`:

   ```json
   {
     "id": "evt_123",
     "type": "subscription.activated",
     "created": 1763900000000,
     "data": { "player": "<32-hex player id>", "plan": "plus", "periodEnd": 1766500000000 }
   }
   ```

   Types: `subscription.activated`, `subscription.renewed`, `subscription.canceled` (access continues
   until `periodEnd`), `payment.failed` (access continues until `periodEnd`), `subscription.expired`.
   Retried deliveries (same `id`) are ignored; an event older than the last one applied is ignored.
3. In Vercel → Project → Settings → Environment Variables (mark secrets **Sensitive**):

   | Name | Value |
   |---|---|
   | `BILLING_PROVIDER` | e.g. `payme` |
   | `BILLING_WEBHOOK_SECRET` | a long random string shared with the adapter |
   | `BILLING_CHECKOUT_URL` | the provider's checkout page; `/api/checkout` adds `?player=<id>` |
   | `PLAN_PRICES` | e.g. `{"plus":{"monthly":"49 000 so'm","yearly":"490 000 so'm"},"pro":{"monthly":"99 000 so'm"}}` |

   The adapter must pass the `player` value back in its events so the subscription reaches the right
   learner.
4. Redeploy. The Plans page then shows the prices and a "Choose" button for signed-in learners.
5. Test in the provider's test mode: activate, renew, cancel, fail a payment, let it expire, and send
   the same event twice. `tests/leaderboard.test.ts` → "plans and billing" covers the server side.

Never put provider keys in `VITE_*` variables or in the repository.
