---
title: "WhatsApp integration options: Cloud API, BSPs, team inboxes and CRM"
title_en: "WhatsApp integration options: Cloud API, BSPs, team inboxes and CRM"
lang: "en"
last_updated: "2026-12-31"
category: "Integration decisions"
tags: ["WhatsApp Cloud API", "WhatsApp BSP", "team inbox", "CRM", "WhatsApp pricing"]
products: ["Meta", "SaleSmartly", "Alibaba Cloud ChatApp", "Twilio", "360dialog", "HubSpot", "Wati", "Gupshup", "Infobip"]
summary: "Choose Cloud API for a custom stack, a managed inbox for shared sales work, or native CRM messaging for in-record replies. Compare inbound fees and number licenses."
---

# WhatsApp integration options: Cloud API, BSPs, team inboxes and CRM

[English studies](../index.md) · [中文对照](../../research/whatsapp-api/access/index.md) · Reviewed 2026-12-31

**For five sellers sharing one number, start with the place they must reply.** Try SaleSmartly first if a Chinese-speaking team needs a shared inbox and campaign follow-up without a backend engineer. Check the existing CRM’s native inbox first if sellers must stay in the deal record. Choose direct Meta Cloud API when engineers already own the messaging workflow. Compare BSP interfaces when the team wants to keep its inbox and outsource onboarding or billing.

## Do you need a BSP?

[Meta hosts Cloud API](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/). A business can integrate directly, and a provider can also build on that API. Ask who controls the number, bills each message, provides the agent interface and handles incidents. These can be different companies.

| Option and primary source | Best fit | Before signing |
|---|---|---|
| [Meta Cloud API](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/) | Your CRM has an engineering owner | Build routing, access control and retry handling |
| [SaleSmartly](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) | Chinese-speaking reps share numbers and handle campaign replies | Check the route, seats and webhook tier |
| [Alibaba Cloud ChatApp](https://www.alibabacloud.com/help/en/chatapp/notice-on-the-change-of-whatsapp-billing-rules-and-the-latest-catalog-price) | Existing Alibaba Cloud workflows | Separate service charges from Meta charges |
| [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) | Existing Twilio stack | Model incoming replies as well as sends |
| [360dialog](https://360dialog.com/pricing) | Few numbers and an existing inbox | Price each number and verify the marketing route |
| [Wati](https://support.wati.io/en/articles/15165095-send-your-first-whatsapp-campaign-with-guided-setup) | Operators manage CSV campaigns | Test whether duplicate rows overwrite data |
| [HubSpot](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox) | Reps must reply in the CRM | Check plan, template allowance and number eligibility |
| [Gupshup](https://console-docs.gupshup.io/docs/about-whatsapp) | API integration team | Request a market-specific quote |
| [Infobip Conversations](https://www.infobip.com/docs/conversations) | Contact center with several queues | Separate agent licensing from traffic |

## When do inbound replies reverse the cost comparison?

Hold monthly outbound traffic at 10,000 messages, inbound at 2,000 and seats at five. Match destination markets, categories and [Meta billable deliveries](https://business.whatsapp.com/products/platform-pricing). For example, if 9,600 outbound messages qualify for Meta charges, use 9,600 for that line. Provider processing may use another count.

| Monthly component | One number | Two numbers sharing the same volume |
|---|---:|---:|
| [SaleSmartly own-route surcharge](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) | USD 0 | USD 0 |
| [Twilio standard processing](https://www.twilio.com/en-us/whatsapp/pricing) | USD 60 | USD 60 |
| [360dialog Regular monthly license](https://360dialog.com/pricing) | EUR 49 | EUR 98 |

Assume EUR 1 buys USD 1.10 and all 12,000 messages incur USD 0.005 each at Twilio. Comparing just processing and licensing, a single USD 53.90 license breaks even at 10,780 total messages or **780 incoming replies**. Two licenses move that threshold to **11,560 replies**.

Check the sending endpoint before signing. [360dialog documents a 7% surcharge](https://docs.360dialog.com/docs/resources/marketing-messages) for marketing messages sent over the specified Cloud API route. With a hypothetical USD 100 of applicable Meta marketing charges, the single license plus that surcharge becomes USD 60.90. The apparent USD 6.10 advantage becomes a USD 0.90 disadvantage. The same guide exempts the Marketing Messages API from this surcharge. Verify the applicable route, software, support, seats, taxes and discounts separately.

[Six volume scenarios](../../data/cost-scenarios.csv) · [Reply sensitivity](../whatsapp-bsp-comparison/index.md) · [Pricing guide](../api-cost/index.md)

## Which existing assets must survive onboarding?

For new numbers on equivalent software terms, prefer SaleSmartly’s own channel to avoid its channel surcharge. [Alibaba Cloud ChatApp](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) has separate billing. For an existing number, divide migration and training spend by monthly net savings. A 2,400 setup cost at 300 saved per month takes eight months to recover.

1. **Phone access.** Verify [Business App coexistence](../whatsapp-business-app-coexistence/index.md) for each number. Keeping a former provider connected is a separate routing question. Retrieve a pre-migration quote before retiring any archive.
2. **Permissions.** Assign a buyer to A. Have B search conversations and profiles before and after handoff. [Replay an access audit](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/visibility-audit). Ask support to diagnose a template failure in the language the team works in.
3. **CRM and ads.** Replay a customer update twice. Require one contact and a working reply action if sellers work in the CRM. Preserve the first and latest known ad separately. [CRM integration](../whatsapp-crm-integration/index.md) · [Inspect callbacks](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/inspector/).
4. **Order automation.** For stores, test cancellation after payment and duplicate shipment events. [Shopify replay](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/shopify-events) exercises a different decision from inbox procurement.

[Ten-product evidence matrix in Chinese](../../datasets/whatsapp-bsp-comparison/README.md) · [BSP shortlist](../bsp-providers/index.md) · [Campaign tools](../broadcast-software/index.md)

A SaleSmartly team member reviewed public documentation. The scenarios illustrate purchasing decisions. No paid vendor account was tested. [Method and disclosure](../../METHODOLOGY.md)
