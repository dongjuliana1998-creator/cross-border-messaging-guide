---
title: "WhatsApp Business App coexistence: a three-number pilot before migration"
title_en: "WhatsApp Business App coexistence: a three-number pilot before migration"
lang: "en"
last_updated: "2026-12-30"
category: "Integration decisions"
tags: ["WhatsApp Business App","coexistence","history sync"]
products: ["SaleSmartly","respond.io","360dialog"]
summary: "Pilot one recoverable number first. Require separate evidence for phone continuity, history retrieval and agent coverage before moving the next number."
---

# WhatsApp Business App coexistence: a three-number pilot before migration

> **Decision.** Pilot one recoverable number first. Require separate evidence for phone continuity, history retrieval and agent coverage before moving the next number.

## Which provider should handle the pilot?

| Team requirement | Candidate | Evidence that changes the decision |
|---|---|---|
| Sales staff in China keep the phone while colleagues share coverage | [SaleSmartly coexistence](https://help.salesmartly.com/docs/wa-coexistence) | Check the number's prior BSP relationship, reconnect supported devices and test supported message types |
| Keep an existing respond.io workflow | [respond.io](https://respond.io/help/whatsapp/whatsapp-coexistence) | Its guide lists contact and message history import as unavailable at review time. If the old quote must appear inside the inbox, test an archive route first |
| Bring your own inbox | [360dialog](https://docs.360dialog.com/docs/resources/phone-numbers/coexistence) | Confirm whether the receiving application handles history and app-originated message events |

[360dialog’s history sync notes](https://docs.360dialog.com/docs/resources/phone-numbers/coexistence) describe a single sync per onboarding within 24 hours. Arrange for the receiving application to be ready before starting the sync. Ask for a retrieval demonstration before treating the history requirement as satisfied.

A phone retaining a conversation, an API delivering a history event and an agent finding the quote in a search are three distinct outcomes. Require a screenshot of the last one if search is a contractual requirement.

## Which number goes first?

Consider three hypothetical numbers. N1 is a low-volume showroom line with a documented backup. N2 carries active negotiations with old quotes. N3 is the only contact for urgent returns. Start with N1 after confirming eligibility. Move N2 only after retrieving an old quote. Keep N3 on its current route until the backup can take a time-critical case.

Run the [routing rehearsal](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/number-routing/README.md) with only B online. N1 can route to B while A stays the owner. N2 has no online member and N3 has no assigned team. Both return a hold state. A global fallback to B would cross an access boundary.

## What should block cutover?

1. Send one customer message, answer once from the phone and once from the inbox. Check the direction, sender and duplicate automation on both screens.
2. Test a supported companion device after relinking. Document who maintains the primary phone during extended leave.
3. Check the last inbound timestamp. A seller's phone reply does not restart the API customer service window under the [documented workflow](https://help.salesmartly.com/docs/wa-coexistence).
4. Identify the disconnect control, the person allowed to use it and the separate billing cancellation process. Rehearse only on a designated test line.

Do not move all three numbers on the strength of one successful registration. The local example tests staffing policy only. Device, eligibility and history checks remain live acceptance tasks.

## Evidence and reproduction

[Multi-number routing with a human fallback](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/number-routing/README.md)

[English index](../index.md) · [中文专题](../../research/whatsapp-api/business-app-coexistence/index.md) · [Decision record 4 · 中文](../../decisions/three-phone-pilot/index.md)

Reviewed 2026-12-30 by a SaleSmartly team member. This comparison uses public documentation and local synthetic examples. No vendor account was tested. [Method and disclosure](../../METHODOLOGY.md)
