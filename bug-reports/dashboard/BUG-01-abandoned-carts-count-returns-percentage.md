# BUG-01: `abandoned_carts_count` returns the percentage instead of the count

| Field | Value |
|---|---|
| **Module** | Dashboard (الرئيسية) › Conversion rate (معدل التحويل) |
| **Layer** | **Backend** (API) |
| **Severity** | Low (the value is not shown on the page today) |
| **Priority** | Low |
| **Environment** | demo: https://demo.sallamaat.com/home (API: https://api.demo.sallamaat.com) |
| **Account** | Demo test account (pro plan) |
| **Found on** | 2026-12-15 · Chromium |
| **Automated test** | `tests/specs/dashboard/08-abandoned-carts-count.spec.ts` |

## Description
`GET /api/statistics/summary` returns `conversion_rate.abandoned_carts_count = 100` while the account has 2 carts and 0 converted orders. 100 is the abandoned percentage (`abandoned_carts_percentage = "100%"`), not a count. The count should be 2.

## Steps to reproduce
1. Log in with the demo account.
2. Open **الرئيسية** (`/home`).
3. Look at the response of `GET /api/statistics/summary` (browser DevTools › Network).

## Expected result
`abandoned_carts_count` = `cart_count` − `purchase_orders_count` = 2 − 0 = **2**.

## Actual result
```json
"conversion_rate": {
  "cart_count": 2,
  "purchase_orders_count": 0,
  "converted_carts_percentage": "0%",
  "abandoned_carts_percentage": "100%",
  "abandoned_carts_count": 100
}
```

## Notes
The page doesn't display this field today, so users don't see the wrong number. Any future screen, export or integration that reads it will show 100 abandoned carts instead of 2.
