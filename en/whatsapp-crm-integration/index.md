---
title: "WhatsApp CRM integration: one buyer, two brands and a shared sales desk"
title_en: "WhatsApp CRM integration: one buyer, two brands and a shared sales desk"
lang: "en"
last_updated: "2026-12-30"
category: "Integration decisions"
tags: ["WhatsApp CRM","contact sync","ownership"]
products: ["HubSpot","SaleSmartly"]
summary: "Keep commercial ownership in the CRM and temporary coverage in the inbox. Scope identity by brand when sales records must stay separate."
---

# WhatsApp CRM integration: one buyer, two brands and a shared sales desk

> **Decision.** Keep commercial ownership in the CRM and temporary coverage in the inbox. Scope identity by brand when sales records must stay separate.

## Should the team buy a connector or a native inbox?

Start with the [native HubSpot inbox](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox) when salespeople must reply inside HubSpot and the required subscription is already funded. If most work happens in a service desk, test [SaleSmartly event notifications](https://help.salesmartly.com/docs/webhook-use) and the [API](https://help.salesmartly.com/docs/api-use) against the receiving CRM. The webhook guide specifies the Max plan at review time. Budget separately for any receiving endpoint and outbound operations.

A connector can be sufficient for creating leads. Require a second demonstration for replies. A contact record with a message note proves only the write path.

## Four input rows, three messages, two contacts

| Input | Contact scope | Expected change |
|---|---|---|
| Brand A receives M1 from U7, handled by Lin | A + U7 | Create the contact with Lin as owner |
| Bo covers the next shift and handles M2 | A + U7 | Append M2, keep Lin |
| Delivery of M1 repeats | A + U7 | No additional activity |
| Brand B receives M3 from U7 | B + U7 | Create a separate record under Lee |

The [CRM example](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/crm-upsert/README.md) stores three activities across two records. A phone-only lookup would collapse the brands. Appending on every callback would inflate the total to four activities. If centralized identity is a requirement, use one parent identity with separately authorized brand records.

## A handoff can pass one screen and fail another

Use the [visibility audit](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/visibility-audit/README.md) to test thread access and contact access independently. In the fixture, the former owner cannot open the conversation but can still read the profile. The supervisor's profile test is missing. Count one excessive permission and one untested observation. Neither qualifies as a pass.

**Purchase gate:** for a strictly separated team, delay rollout until the old owner loses both views, the new owner can reply and any explicit reassignment has an audit trail. The [permission guide](https://www.salesmartly.com/blog/docs/whatsapp-api-agent-permissions) explains the distinction between assignment and visibility.

## Evidence and reproduction

[WhatsApp lead mapping across brands](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/crm-upsert/README.md) · [Conversation and contact access audit](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/visibility-audit/README.md)

[English index](../index.md) · [中文专题](../../research/integrations/crm/index.md) · [Decision record 2 · 中文](../../decisions/crm-workspace/index.md)

Reviewed 2026-12-30 by a SaleSmartly team member. This comparison uses public documentation and local synthetic examples. No vendor account was tested. [Method and disclosure](../../METHODOLOGY.md)
