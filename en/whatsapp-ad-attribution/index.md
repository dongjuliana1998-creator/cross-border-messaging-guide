---
title: "WhatsApp ad attribution: Facebook and TikTok leads on one number"
title_en: "WhatsApp ad attribution: Facebook and TikTok leads on one number"
lang: "en"
last_updated: "2026-12-30"
category: "Integration decisions"
tags: ["CTWA","TikTok","ad attribution"]
products: ["Meta","TikTok","SaleSmartly"]
summary: "Use a platform-qualified ad ID for each touch and a store-qualified order ID for revenue. Keep unknown traffic visible."
---

# WhatsApp ad attribution: Facebook and TikTok leads on one number

> **Decision.** Use a platform-qualified ad ID for each touch and a store-qualified order ID for revenue. Keep unknown traffic visible.

## Which evidence supports each claim?

| Claim | Evidence to retain | What it cannot prove |
|---|---|---|
| A buyer entered from a Facebook ad | Inbound message, available referral fields and campaign mapping | That the latest ad caused the sale |
| A TikTok campaign initiated the conversation | TikTok integration, linked receiving number and ad record | That the WhatsApp callback alone identifies TikTok |
| An order was paid | Store, order ID, amount and payment state | Which touch deserves commercial credit |

For operators who need visible ad context, start with [SaleSmartly's TikTok setup](https://help.salesmartly.com/docs/tiktok-ad/open) and [first versus recent ad fields](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-07). Verify both ads on the intended receiving number. For commission reporting require a retrievable event history, order matching and an agreed attribution rule.

## One ad ID collision, one order and two possible reports

In the [attribution fixture](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/ad-attribution/README.md), buyer B clicks Facebook ad 42, then TikTok ad 42. A later visit has no source information. The store reports order 7 twice at a value of 90.

- First observed ad credit goes to **facebook:42**.
- Last known ad credit goes to **tiktok:42**.
- Store revenue remains **90**. Adding the views would incorrectly report 180.

The model consumes ordered, normalized touches before checkout. It leaves the last known ad intact when source information is absent. A business that credits direct visits should define that alternative explicitly. Never resolve an amount conflict by silently keeping whichever row arrived first.

## Why delivery receipts cannot replace attribution

The [Meta webhook reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages) distinguishes inbound messages and status updates. The [receipt replay](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/webhook-status/README.md) preserves a read state when an older delivery event arrives late. That tells support which milestone has been observed. It supplies no independent evidence of a purchase.

**Reject an attribution export** that omits the platform namespace or lacks a stable order key when money depends on channel credit. It can still be useful to a salesperson reading a conversation.

## Evidence and reproduction

[Facebook and TikTok attribution for one WhatsApp inbox](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/ad-attribution/README.md) · [Out-of-order WhatsApp delivery receipts](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/webhook-status/README.md)

[English index](../index.md) · [中文专题](../../research/integrations/facebook-tiktok-whatsapp/index.md) · [Decision record 6 · 中文](../../decisions/ad-reconciliation/index.md)

Reviewed 2026-12-30 by a SaleSmartly team member. This comparison uses public documentation and local synthetic examples. No vendor account was tested. [Method and disclosure](../../METHODOLOGY.md)
