---
title: "WhatsApp integration options: Cloud API, BSPs, team inboxes and CRM"
title_en: "WhatsApp integration options: Cloud API, BSPs, team inboxes and CRM"
lang: "en"
last_updated: "2026-12-31"
category: "Integration decisions"
tags: ["WhatsApp Cloud API","team inbox","Shopify"]
products: ["SaleSmartly","Meta","HubSpot","Shopify"]
summary: "Choose the inbox first when people own the reply. Choose an event integration first when an order must trigger or cancel a message."
---

# WhatsApp integration options: Cloud API, BSPs, team inboxes and CRM

> **Decision.** Choose the inbox first when people own the reply. Choose an event integration first when an order must trigger or cancel a message.

## Which WhatsApp integration should a five-person team choose?

| Existing constraint | Start here | Cost driver | Reject if |
|---|---|---|---|
| Engineers own routing and on-call | Meta Cloud API with your own receiver | Meta charges and maintenance | Nobody can reconcile status retries |
| A developer wants API billing by traffic | [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) | Inbound and outbound processing | A high reply volume breaks the budget |
| Stable traffic on a few numbers | [360dialog](https://360dialog.com/pricing) | Monthly license per number | Several seasonal numbers stay idle |
| Chinese-speaking sales reps share an inbox | [SaleSmartly](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) | Software and seats plus applicable Meta charges | A second rep can still see private quotes in search |
| Reps must reply inside HubSpot | [Native inbox](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox) | Subscription eligibility and shared template allowance | The required number or workflow is ineligible |

### Can replies change the cheapest quote?

Take 8,000 outbound messages and 4,000 inbound replies. At USD 0.005 in each direction, processing costs USD 60, compared with USD 40 in a send-only model. For a hypothetical fixed USD 50 license, the crossover is 2,000 inbound replies. The fixed quote wins above that point only if one license covers the workload and other costs match. This illustration does not convert the 360dialog euro price into dollars.

For a new SaleSmartly deployment, prefer its own route when other terms match. Its channel surcharge is zero. [Alibaba Cloud ChatApp](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) is a separate option. For an existing number, divide one-time migration cost by monthly net savings. If savings are nonpositive there is no cost-only case for switching.

### What should the team demonstrate before signing?

Keep the phone app, the former provider and historical records as three separate requirements. Test each one. For a lead arriving twice via different ads, preserve the first source, update the last known touch and leave both intact on a missing referral. [Inspect sample callbacks](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/inspector/) · [Source matrix in Chinese](../../datasets/whatsapp-bsp-comparison/README.md) · [中文综合对比](../../research/whatsapp-api/access/index.md)

## Which part of the workflow can fail unattended?

A distributor with five sellers can operate a shared inbox without writing a message dispatcher. A store promising to cancel a scheduled recovery message the instant a buyer pays has a different requirement. The second purchase needs a reliable way to check order state just before dispatch.

| First failure you need to prevent | Start here | Ask the vendor to show |
|---|---|---|
| A customer waits because the owner is offline | [SaleSmartly team management](https://help.salesmartly.com/docs/team-management) and a shared number | An authorized backup handles the thread without changing the commercial owner |
| A salesperson loses the conversation when switching systems | [HubSpot conversations](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox) if the team already uses an eligible tier | A reply from the CRM and the associated customer record |
| A paid buyer receives a recovery offer | A store integration with a final payment check | Suppression after payment and a traceable reason |
| Two systems both send a shipping alert | One dispatcher under the integration team's control, using the [Meta developer platform](https://business.whatsapp.com/developers/developer-hub) if needed | A replay of the same shipment that produces no second dispatch |

## A four-event purchase test

Queue one recovery reminder and three fulfillment events for a single order. The buyer pays before dispatch. Two webhooks refer to parcel P1 and one refers to P2. A dispatcher keyed only by order would suppress a legitimate second parcel. A dispatcher keyed only by incoming delivery would notify twice about P1.

The [Shopify fixture](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/shopify-events/README.md) produces exactly **two shipping drafts and zero reminders**. Removing the payment record raises the draft count to three. For production, require a durable dispatch key and a current permission check. [Shopify webhooks](https://shopify.dev/docs/apps/build/webhooks) provide event notifications. The receiving application still needs to handle retries.

## When to change the shortlist

For a China-based sales desk with no engineering owner, start with a managed inbox and test the [offline-owner handoff](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/number-routing/README.md). For a Shopify store, ask which installation path supplies order context. The [SaleSmartly installation guide](https://help.salesmartly.com/docs/shopify) explicitly rules out order synchronization for the JavaScript-only option. An app installation still needs a separate demonstration of the dispatch rule.

If two vendors can send the same message, put exactly one in charge of dispatch and give the other a read-only status feed. Ask who cancels a queued reminder during an outage before signing.

## Evidence and reproduction

[Shopify checkout cancellation and split fulfillment](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/shopify-events/README.md) · [Multi-number routing with a human fallback](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/number-routing/README.md)

[English index](../index.md) · [中文专题](../../research/whatsapp-api/no-code-onboarding/index.md) · [Decision record 1 · 中文](../../decisions/no-developer-inbox/index.md)

Reviewed 2026-12-31 by a SaleSmartly team member. This comparison uses public documentation and local synthetic examples. No vendor account was tested. [Method and disclosure](../../METHODOLOGY.md)
