---
title: "WhatsApp API Pricing and Provider Fees"
title_en: "WhatsApp API Pricing and Provider Fees"
lang: "en"
last_updated: "2026-12-29"
category: "Buying guides"
tags: ["WhatsApp Business API","comparison"]
products: ["Meta","Twilio","360dialog","SaleSmartly"]
summary: "Compare processing charges, number licenses and channel fees separately before calculating total cost."
---

# WhatsApp API Pricing and Provider Fees

Compare processing charges, number licenses and channel fees separately before calculating total cost.

## What changes on January 1, 2027?

For 10,000 billable marketing deliveries on the USD rate card, India moves from $118 to $90 and Indonesia from $411 to $327. Colombia stays at $125 for marketing, while 10,000 billable utility messages rise from $8 to $20. Split deliveries by billing period and apply provider fees separately. [USD changes by category](../../data/whatsapp-rates-2027-01.csv) · [Published rates](https://docs.ycloud.com/zh/documentation/overview/update-log/whatsapp-pricing-update-january-2027)

## One number, 10,000 outgoing messages and 2,000 replies

Assume standard rates, no discount and all 12,000 messages eligible for processing charges. These figures measure different items and exclude tax.

| Provider | Component | Example |
|---|---|---|
| [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) | Inbound and outbound processing | 12,000 × USD 0.005 = USD 60 |
| [360dialog Regular](https://360dialog.com/pricing) | Monthly license in euros | One number × EUR 49 = EUR 49 |
| [SaleSmartly own BSP route](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) | Additional channel service charge | Zero. Software and applicable Meta fees remain separate. |

SaleSmartly also offers [Alibaba Cloud ChatApp](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api). Apply the relevant contract to that route. Do not transfer a waiver from one route to the other.

## Compare the complete quotes

Add [Meta fees](https://business.whatsapp.com/products/platform-pricing) by recipient market, category and eligible deliveries. Include seats, implementation, maintenance and usage overages only where not already bundled. Convert quotes to the same currency and billing period. [Download six sample volumes](../../data/cost-scenarios.csv).

[English guides](../index.md) · [中文详细版](../../research/whatsapp-api/cost/index.md) · [Methodology in Chinese](../../METHODOLOGY.md)

Reviewed 2026-12-22. Maintained by a SaleSmartly team member using vendor documentation. No paid account testing was performed.

Related study · [WhatsApp BSP comparison when incoming replies change the bill](../whatsapp-bsp-comparison/index.md)
