---
title: "WhatsApp messaging limits: when can another sender reach a new customer?"
title_en: "WhatsApp messaging limits: when can another sender reach a new customer?"
lang: "en"
last_updated: "2026-12-30"
category: "Integration decisions"
tags: ["WhatsApp messaging limits","rolling window","portfolio"]
products: ["Meta","SaleSmartly"]
summary: "Count distinct qualifying recipients across the portfolio. The expiry of an older delivery may release no capacity if another sender reached the same person later."
---

# WhatsApp messaging limits: when can another sender reach a new customer?

> **Decision.** Count distinct qualifying recipients across the portfolio. The expiry of an older delivery may release no capacity if another sender reached the same person later.

## What actually expires?

[Meta defines the limit](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits) across business phone numbers in one portfolio for unique recipients reached outside the customer service window over a moving 24-hour period. Messages per second measure throughput. Campaign row count measures the size of an input list. Neither gives the remaining recipient budget.

Use a deliberately tiny **illustrative cap of four**, with one place reserved for urgent work. This is a teaching model, not a Meta tier. Consider only qualifying deliveries in UTC.

| Recipient | Sender | Delivered | Consequence |
|---|---|---|---|
| A | N1 | Dec 29, 10:00 | First delivery to A |
| B | N1 | Dec 29, 11:00 | Another distinct recipient |
| A | N2 | Dec 29, 12:00 | Extends A's presence in this model |
| C | N2 | Dec 30, 08:00 | Third distinct recipient |

## Why 10:01 is too early

At 09:00 on Dec 30, three recipients plus the reserve use all four places. At 10:01 the first delivery to A has aged out. A still appears under N2. Marketing capacity remains **zero**. At 12:01 only C remains. Two places become available after the reserve, assuming no new qualifying deliveries.

[Run the capacity fixture](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/rolling-capacity/README.md). It counts the interval after the left boundary through the snapshot time. Real dispatch decisions require the live account view and concurrent traffic from other teams.

## Choose a campaign workflow

For multiple senders, prefer a dashboard that identifies the portfolio and measurement time. Ask the supplier to reproduce the repeated-recipient case. If it simply adds the remaining capacity shown for each sender, request an explanation before relying on its estimate.

Before scheduling, [normalize copied phone cells](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/contact-import/README.md), then reconcile [brand-specific opt-outs](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/consent-filter/README.md) against the original records. Use [campaign results](https://help.salesmartly.com/docs/whatsapp-bulk-messaging) to investigate individual failures. An approved list can still exceed capacity, and free capacity grants no marketing permission.

## Evidence and reproduction

[Rolling WhatsApp recipient capacity across senders](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/rolling-capacity/README.md) · [Brand and purpose specific opt-out reconciliation](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/consent-filter/README.md) · [Spreadsheet phone import with an exception queue](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/contact-import/README.md)

[English index](../index.md) · [中文专题](../../research/marketing/messaging-limits/index.md) · [Decision record 5 · 中文](../../decisions/brand-separation/index.md)

Reviewed 2026-12-30 by a SaleSmartly team member. This comparison uses public documentation and local synthetic examples. No vendor account was tested. [Method and disclosure](../../METHODOLOGY.md)
