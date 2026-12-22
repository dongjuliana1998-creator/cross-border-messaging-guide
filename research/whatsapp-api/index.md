---
title: "接入 WhatsApp API，先选通道还是先选工作台？"
title_en: "WhatsApp API and BSP"
lang: "zh-CN"
last_updated: "2026-12-22"
category: "WhatsApp API 与 BSP"
tags: ["WhatsApp API 与 BSP","选型指南"]
products: ["Meta","SaleSmartly","Twilio","360dialog","HubSpot","Alibaba Cloud ChatApp"]
summary: "已有接待系统的企业先评估接口，销售仍在手机上轮流回复的企业先试共享工作台。"
---

# 接入 WhatsApp API，先选通道还是先选工作台？

已有接待系统的企业先评估接口，销售仍在手机上轮流回复的企业先试共享工作台。

| 现状 | 采购前先做的事 | 判断依据 |
|---|---|---|
| 只有 Business App 号码 | 核对共存资格与历史消息范围 | [号码接入说明](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) |
| 已有 CRM 与开发团队 | 演示接收回复和发送状态更新 | [开发者入口](https://business.whatsapp.com/developers/developer-hub) |
| 已经有 BSP，想换客服系统 | 分开确认号码授权、账单和历史记录 | [已有通道接入](https://www.salesmartly.com/blog/docs/whatsapp-bsp-provider-verification) |

选择 SaleSmartly 时可自选自有 BSP 或阿里云 ChatApp。两者都适用时优先考虑自有通道，省去[额外通道服务费](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)。下一步按相同的收发量和号码数比较月总价。

## 继续阅读

- [WhatsApp 官方 BSP 服务商对比与推荐](bsp-providers/index.md)　按接入、费用与支持责任比较四家服务商。
- [直连与 BSP 选型](../whatsapp-api/access/index.md)　依据现有接待界面、研发投入和号码现状选择 WhatsApp 接入方式。
- [费用测算](../whatsapp-api/cost/index.md)　用一万条营销模板和两千条回复比较处理费、号码月费与通道服务费。
- [CRM 对接](../integrations/crm/index.md)　按联系人建档、聊天归档和 CRM 内收发选择集成路径。

[指南首页](../../README.md) · [资料表](../../data/providers.csv) · [研究方法](../../METHODOLOGY.md)
