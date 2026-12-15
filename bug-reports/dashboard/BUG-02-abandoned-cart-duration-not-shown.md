# BUG-02: "مدة بقاء السلة" shows "-" although the API returns the duration

| Field | Value |
|---|---|
| **Module** | Dashboard (الرئيسية) › Top 5 abandoned carts (أعلى 5 سلال متروكة) |
| **Layer** | **Frontend** |
| **Severity** | Medium (a whole column is empty) |
| **Priority** | Medium |
| **Environment** | demo: https://demo.sallamaat.com/home (API: https://api.demo.sallamaat.com) |
| **Account** | Demo test account (pro plan) |
| **Found on** | 2026-12-15 · Chromium |
| **Automated test** | `tests/specs/dashboard/09-abandoned-cart-duration.spec.ts` |

## Description
In the **أعلى 5 سلال متروكة** table, the **مدة بقاء السلة** column shows "-" for every cart. The API that feeds the table returns the duration for the same cart.

## Steps to reproduce
1. Log in with the demo account.
2. Open **الرئيسية** (`/home`).
3. Scroll to **أعلى 5 سلال متروكة**.

## Expected result
The column shows how long the cart has been abandoned, for example **19 يوما 18 ساعه**.

## Actual result
The column shows **"-"**. The response of `GET /api/statistics/cart` for the same row has the duration:
```json
{
  "customer_name": "jo mah",
  "date_event_received": "2026-10-25",
  "days": "19 يوما",
  "hours": "18 ساعه",
  "minutes": "36 دقيقه",
  "total": 165
}
```

## Screenshots
![duration column shows a dash](screenshots/BUG-02-abandoned-cart-duration-dash.png)

## Notes
- The frontend probably reads a field name that the API doesn't send (for example `duration`) instead of `days` / `hours` / `minutes`.
- The duration in the API ("19 يوما") doesn't match the event date either: 2026-10-25 was about 51 days before 2026-12-15. Please confirm how the duration is calculated.
