# Dashboard (الرئيسية): bug reports

- **Environment:** demo, https://demo.sallamaat.com/home (API: https://api.demo.sallamaat.com)
- **Account:** demo test account (pro plan)
- **Date:** 2026-12-15
- **Found by:** the automated suite in `tests/specs/dashboard`. Each bug has a test that stays red until the bug is fixed.

| # | Title | Module | Layer | Severity |
|---|---|---|---|---|
| [BUG-01](BUG-01-abandoned-carts-count-returns-percentage.md) | `abandoned_carts_count` returns the percentage instead of the count | Conversion rate | Backend | Low |
| [BUG-02](BUG-02-abandoned-cart-duration-not-shown.md) | "مدة بقاء السلة" shows "-" although the API returns the duration | Top abandoned carts | Frontend | Medium |

## Questions for the team (not bugs yet)
- **Monthly goal above the maximum:** a goal above 999,999,999 is sent to the API, which rejects it with 422 "يجب ألا يتجاوز الهدف المالي 999999999.". The page shows only "فشل في تحديث الهدف الشهري" without the reason. Should the frontend block it or show the API message?
- **Messages in the header:** the header shows **15000 رسالة يدوية / 5000 رسالة تلقائية**, which are the plan limits (`message_limit`, `auto_message_limit`). The account already used 774 manual messages. Should the header show the remaining messages?
- **Daily limit:** `merchant/show` returns `daily_message_used = 429` with `daily_message_limit = 100`. Can the daily usage pass the limit?
- **Active abandoned carts:** the card **السلات المتروكة النشطة** shows 2, but **أعلى 5 سلال متروكة** lists only 1 cart. Is the second cart excluded on purpose?
