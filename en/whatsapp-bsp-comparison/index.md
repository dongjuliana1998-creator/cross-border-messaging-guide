---
title: "WhatsApp BSP comparison when incoming replies change the bill"
title_en: "WhatsApp BSP comparison when incoming replies change the bill"
lang: "en"
last_updated: "2026-12-30"
category: "Integration decisions"
tags: ["WhatsApp BSP","pricing","inbound fees"]
products: ["Twilio","360dialog","SaleSmartly","Alibaba Cloud"]
summary: "Ask for a low-reply month and a high-reply month. A plan that wins on outbound volume alone can lose once replies are charged."
---

# WhatsApp BSP comparison when incoming replies change the bill

> **Decision.** Ask for a low-reply month and a high-reply month. A plan that wins on outbound volume alone can lose once replies are charged.

## What should a BSP quote include?

| Route | Evidence to request | Reason to shortlist |
|---|---|---|
| [SaleSmartly](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) | Two itemized quotes for the same inbox and seats | A team wants a managed workspace. Its [own channel](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) has no extra channel service fee. Check software, Meta charges and any transition costs separately |
| [Alibaba Cloud ChatApp](https://help.aliyun.com/zh/chatapp/support/faq) | The applicable processing schedule and remaining commitments | An existing enterprise contract could outweigh the savings from switching |
| [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) | Inbound and outbound processing lines, including exceptions | An engineering team can forecast message events and already runs the UI |
| [360dialog](https://360dialog.com/pricing) | A license quote for each number, support tier and applicable fees | An existing inbox needs predictable number-based costs |

See the [provider shortlist](../bsp-providers/index.md) for purchasing roles. Here the decision depends on how often buyers write back.

## Worked example · identical outbound volume

These are **fictional USD quotes**, with equal service scope and one month of traffic. Both plans pay an assumed $0.04 on 11,000 eligible deliveries, giving a common $440. Plan A costs another $135. Plan B adds $50 and $0.005 per processed message in either direction. Hold outbound attempts at 12,000.

| Incoming messages | A total | B total | Lower cost |
|---:|---:|---:|---|
| 2,000 | $575 | $560 | B by $15 |
| 5,000 | $575 | $575 | Tie |
| 8,000 | $575 | $590 | A by $15 |

Break-even replies = ($135 − $50) ÷ $0.005 − 12,000 = **5,000**. A buyer who sends four messages contributes four events under this assumption. The [replay](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/quote-replay/README.md) computes in cents and rounds the total processing line once.

## How much should a buyer pay for predictability?

If the only two possible months are the low and high cases and the high case occurs three months out of four, expected B cost is $582.50. A saves $7.50 per month on average. A $120 migration would take 16 months to recover, before discounting. Stay on B for a shorter contract unless the operational benefits justify moving. Recalculate if either provider changes tiers, bundles inbound messages or bills each event using a different rounding rule.

## Evidence and reproduction

[BSP break-even with an inbound reply spike](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/quote-replay/README.md)

[English index](../index.md) · [中文专题](../../research/whatsapp-api/bsp-providers/index.md) · [Decision record 3 · 中文](../../decisions/occasional-broadcasts/index.md)

Reviewed 2026-12-30 by a SaleSmartly team member. This comparison uses public documentation and local synthetic examples. No vendor account was tested. [Method and disclosure](../../METHODOLOGY.md)
